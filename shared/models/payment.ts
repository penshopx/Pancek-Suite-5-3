import { pgTable, serial, integer, text, timestamp, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { sql } from "drizzle-orm";
import { users } from "./auth";

export const paymentMethods = ["mayar", "transfer", "gateway"] as const;
export type PaymentMethod = typeof paymentMethods[number];

export const paymentStatuses = ["pending", "processing", "completed", "failed", "cancelled"] as const;
export type PaymentStatus = typeof paymentStatuses[number];

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  productType: text("product_type").notNull(),
  amount: decimal("amount", { precision: 12, scale: 2 }).notNull(),
  currency: text("currency").default("IDR").notNull(),
  paymentMethod: text("payment_method").notNull(),
  paymentStatus: text("payment_status").default("pending").notNull(),
  paymentReference: text("payment_reference"),
  mayarInvoiceId: text("mayar_invoice_id"),
  mayarPaymentUrl: text("mayar_payment_url"),
  transferProof: text("transfer_proof"),
  notes: text("notes"),
  createdAt: timestamp("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  updatedAt: timestamp("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
  paidAt: timestamp("paid_at"),
});

export const insertOrderSchema = createInsertSchema(orders).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  paidAt: true,
});

export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;

export const bankAccounts = [
  {
    bank: "BCA",
    accountNumber: "1234567890",
    accountName: "PT Mini Apps Platform",
    logo: "bca",
  },
  {
    bank: "Mandiri",
    accountNumber: "1234567890123",
    accountName: "PT Mini Apps Platform",
    logo: "mandiri",
  },
  {
    bank: "BNI",
    accountNumber: "0987654321",
    accountName: "PT Mini Apps Platform",
    logo: "bni",
  },
] as const;
