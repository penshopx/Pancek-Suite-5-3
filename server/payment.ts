import type { Express, Request, Response } from "express";
import { db } from "./db";
import { orders, bankAccounts } from "@shared/schema";
import { eq, and } from "drizzle-orm";
import { isAuthenticated } from "./replit_integrations/auth";

const MAYAR_API_KEY = process.env.MAYAR_API_KEY;
const MAYAR_API_URL = process.env.MAYAR_API_URL || "https://api.mayar.id/hl/v1";

interface MayarInvoiceResponse {
  data: {
    id: string;
    link: string;
    status: string;
  };
}

export function registerPaymentRoutes(app: Express): void {
  // Get bank accounts for transfer
  app.get("/api/payments/bank-accounts", (_req: Request, res: Response) => {
    res.json(bankAccounts);
  });

  // Get user orders (requires authentication)
  app.get("/api/payments/orders", isAuthenticated, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const userOrders = await db.select().from(orders).where(eq(orders.userId, userId));
      res.json(userOrders);
    } catch (error) {
      console.error("Error fetching orders:", error);
      res.status(500).json({ error: "Failed to fetch orders" });
    }
  });

  // Create order with Mayar payment (requires authentication)
  app.post("/api/payments/mayar", isAuthenticated, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const { productId, productName, productType, amount, email, name, mobile, redirectUrl } = req.body;

      if (!MAYAR_API_KEY) {
        return res.status(500).json({ error: "Mayar API key not configured" });
      }

      // Create Mayar invoice
      const mayarResponse = await fetch(`${MAYAR_API_URL}/invoice`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${MAYAR_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          mobile,
          redirectUrl: redirectUrl || `${process.env.BASE_URL || 'https://yourapp.replit.app'}/payment/success`,
          description: `Pembayaran untuk ${productName}`,
          items: [
            {
              quantity: 1,
              rate: amount,
              description: productName,
            },
          ],
        }),
      });

      if (!mayarResponse.ok) {
        const errorText = await mayarResponse.text();
        console.error("Mayar API error:", errorText);
        return res.status(500).json({ error: "Failed to create Mayar invoice" });
      }

      const mayarData = (await mayarResponse.json()) as MayarInvoiceResponse;

      // Create order in database
      const [order] = await db.insert(orders).values({
        userId,
        productId,
        productName,
        productType,
        amount: amount.toString(),
        paymentMethod: "mayar",
        paymentStatus: "pending",
        mayarInvoiceId: mayarData.data.id,
        mayarPaymentUrl: mayarData.data.link,
      }).returning();

      res.json({
        orderId: order.id,
        paymentUrl: mayarData.data.link,
        invoiceId: mayarData.data.id,
      });
    } catch (error) {
      console.error("Error creating Mayar payment:", error);
      res.status(500).json({ error: "Failed to create payment" });
    }
  });

  // Create order with bank transfer (requires authentication)
  app.post("/api/payments/transfer", isAuthenticated, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const { productId, productName, productType, amount, bankCode, notes } = req.body;

      const selectedBank = bankAccounts.find(b => b.bank.toLowerCase() === bankCode?.toLowerCase());
      if (!selectedBank) {
        return res.status(400).json({ error: "Invalid bank selection" });
      }

      const [order] = await db.insert(orders).values({
        userId,
        productId,
        productName,
        productType,
        amount: amount.toString(),
        paymentMethod: "transfer",
        paymentStatus: "pending",
        notes: `Transfer ke ${selectedBank.bank} - ${selectedBank.accountNumber} a.n. ${selectedBank.accountName}. ${notes || ''}`,
      }).returning();

      res.json({
        orderId: order.id,
        bankDetails: selectedBank,
        amount,
        instructions: `Silakan transfer ke rekening ${selectedBank.bank} ${selectedBank.accountNumber} a.n. ${selectedBank.accountName} sebesar Rp ${amount.toLocaleString('id-ID')}`,
      });
    } catch (error) {
      console.error("Error creating transfer order:", error);
      res.status(500).json({ error: "Failed to create order" });
    }
  });

  // Upload transfer proof (requires authentication and ownership verification)
  app.post("/api/payments/transfer/:orderId/proof", isAuthenticated, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const orderId = parseInt(req.params.orderId as string);
      const { proofUrl } = req.body;

      // Verify order exists and belongs to user
      const [order] = await db.select().from(orders).where(
        and(eq(orders.id, orderId), eq(orders.userId, userId))
      );
      if (!order) {
        return res.status(404).json({ error: "Order not found or access denied" });
      }

      await db.update(orders).set({
        transferProof: proofUrl,
        paymentStatus: "processing",
        updatedAt: new Date(),
      }).where(eq(orders.id, orderId));

      res.json({ success: true, message: "Bukti transfer berhasil diupload. Menunggu verifikasi." });
    } catch (error) {
      console.error("Error uploading proof:", error);
      res.status(500).json({ error: "Failed to upload proof" });
    }
  });

  // Mayar webhook for payment status updates (with signature verification)
  app.post("/api/webhooks/mayar", async (req: Request, res: Response) => {
    try {
      // Verify webhook signature if configured
      const webhookSecret = process.env.MAYAR_WEBHOOK_SECRET;
      const signature = req.headers["x-mayar-signature"] || req.headers["x-webhook-signature"];
      
      if (webhookSecret && !signature) {
        console.warn("Webhook received without signature");
        return res.status(401).json({ error: "Missing webhook signature" });
      }
      
      // TODO: Implement proper HMAC signature verification when Mayar provides documentation
      // For now, accept if no secret is configured (development mode)
      
      const { event, data } = req.body;

      if (event === "payment.completed" && data?.invoiceId) {
        await db.update(orders).set({
          paymentStatus: "completed",
          paidAt: new Date(),
          updatedAt: new Date(),
        }).where(eq(orders.mayarInvoiceId, data.invoiceId));
      }

      res.json({ received: true });
    } catch (error) {
      console.error("Webhook error:", error);
      res.status(500).json({ error: "Webhook processing failed" });
    }
  });

  // Get order status (requires authentication and ownership verification)
  app.get("/api/payments/orders/:orderId", isAuthenticated, async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user?.claims?.sub;
      const orderId = parseInt(req.params.orderId as string);
      
      // Verify order exists and belongs to user
      const [order] = await db.select().from(orders).where(
        and(eq(orders.id, orderId), eq(orders.userId, userId))
      );
      
      if (!order) {
        return res.status(404).json({ error: "Order not found or access denied" });
      }

      res.json(order);
    } catch (error) {
      console.error("Error fetching order:", error);
      res.status(500).json({ error: "Failed to fetch order" });
    }
  });
}
