# Mini Apps Platform

## Overview

Platform generik untuk Mini Apps yang dapat diterapkan untuk **5 Domain x 50 Industri/Profesi**. SMAP dan PANCEK adalah sample implementasi untuk industri Manajemen ISO.

**Penting:** SMAP dan PANCEK BUKAN produk dominan - keduanya hanya **sample/contoh** pembuatan mini apps pada salah satu industri (Manajemen ISO). Mini apps yang akan dikembangkan bersifat **mandiri** untuk pemecahan masalah spesifik pada masing-masing profesi, usaha, dan industrinya.

### Arsitektur Matriks

```
                        DOMAIN (5 Kolom)
           ┌──────────┬──────────┬────────────┬────────┬─────────────┐
           │Legalitas │Perijinan │Sertifikasi │ Tender │ Operasional │
───────────┼──────────┼──────────┼────────────┼────────┼─────────────┤
ManajemenISO│    -     │    -     │   SMAP     │   -    │   PANCEK    │
Konstruksi │  (soon)  │  (soon)  │  (soon)    │ (soon) │   (soon)    │
Kesehatan  │  (soon)  │  (soon)  │  (soon)    │ (soon) │   (soon)    │
... (50 Industri berdasarkan Kementerian)
```

### 5 Domain Utama
1. **Legalitas** - Dokumen legal dan badan usaha
2. **Perijinan** - Izin operasional dan usaha
3. **Sertifikasi** - Sertifikasi sistem dan kompetensi
4. **Tender** - Pengadaan dan lelang
5. **Operasional** - Operasional dan produksi harian

### Sample Industri (~50 target, 20 terdaftar)
- Manajemen ISO, Konstruksi, Ketenagalistrikan, Migas, Pertambangan
- Kesehatan, UMKM, Perbankan, Pendidikan, Pariwisata
- Pertanian, Perikanan, Perhubungan, Telekomunikasi, Manufaktur
- Lingkungan, Ketenagakerjaan, Hukum, Keuangan, Perdagangan

### Orientasi Mini Apps
Mini Apps berorientasi pada **pemecahan masalah** di setiap lini bisnis, khususnya pada:
- **Fase Teknis** - Tools untuk pelaksanaan teknis pekerjaan
- **Fase Operasional** - Aplikasi untuk kelancaran operasi harian
- **Fase Produksi** - Mini apps untuk efisiensi proses produksi
- **Fase Manajerial** - Tools untuk pengambilan keputusan dan kontrol
- **Fase Marketing** - Aplikasi untuk percepatan pemasaran

Tujuan Mini Apps:
- Menyelesaikan problem spesifik
- Akselerasi proses kerja
- Memudahkan pekerjaan kompleks
- Mempercepat hasil
- Meningkatkan efisiensi
- Meningkatkan produktivitas

### Mini App Templates (7 jenis)
1. **Risk Register** - Identifikasi dan kelola risiko dengan matriks
2. **Checklist & Readiness** - Tracking kesiapan dengan checklist terstruktur
3. **Document Tracker** - Kelola dokumen dengan tracking versi dan expiry
4. **Assessment & Scoring** - Penilaian dengan scoring multidimensi
5. **Declaration & Approval** - Deklarasi dengan workflow approval
6. **Evidence Vault** - Penyimpanan bukti terstruktur per kategori
7. **Simulator & Training** - Simulasi skenario untuk pelatihan

### Mini Apps Aktif - Industri Manajemen ISO (14 apps)

**Sertifikasi - SMAP:**
- Risk Register SMAP, COI Declaration, Gratifikasi Log
- Third Party Due Diligence, Evidence Vault
- Siap Dokumen, Siap Internal Audit, Siap Eksternal, Siap Surveillance

**Operasional - PANCEK:**
- Pre-Decision Checklist, RACI Tracker, Ethical Simulator
- Policy Acknowledgement, PANCEK Scorecard

The system serves Indonesian companies across all industries, with all user-facing content in Bahasa Indonesia.

## Recent Changes (February 2026)

### Authentication & Monetization (Latest)
- **Replit Auth Integration**: User authentication via Google, GitHub, X, Apple, email/password
- **Payment System**: Mayar.id payment gateway + conventional bank transfer support
  - Routes: `/api/payments/mayar`, `/api/payments/transfer`, `/api/payments/orders`
  - Webhook: `/api/webhooks/mayar` for payment status updates
  - All payment routes protected with authentication and ownership verification
- **Dual Chatbot System**:
  - Platform Assistant (bottom-right): OpenAI-powered chatbot for app features help
  - Knowledge Base (bottom-left): Embedded iframe to chat.dokumentender.com
- **Landing Page Updates**: Auth buttons, user avatar, logout functionality

### Environment Variables Required
- `MAYAR_API_KEY`: Mayar.id API key for payment processing
- `MAYAR_WEBHOOK_SECRET`: (Optional) Webhook signature verification
- `AI_INTEGRATIONS_OPENAI_API_KEY`: Auto-configured via Replit AI Integrations
- `AI_INTEGRATIONS_OPENAI_BASE_URL`: Auto-configured via Replit AI Integrations
- `SESSION_SECRET`: Auto-configured for session management

### Previous Changes
- Expanded to full Product Ecosystem with 6 product categories
- Added 200+ Builder products across 12 clusters (Mega Blueprint)
- Product Categories: Mini Apps, Builders, E-Courses, Chatbots, Analyzers, E-Books
- 12 Builder Clusters: Content, Document, Learning, Construction, Certification, Compliance, HR, Analytics, Chatbot, Tools, Marketing, Business
- Platform now supports 5 domains × 50 industries × 6 product types = 1,500+ potential products
- Added 4 new Siap Audit SMAP modules for audit readiness tracking
- Siap Dokumen SMAP: Document management with ISO 37001 clause reference
- Siap Internal Audit SMAP: Internal audit planning, findings, and corrective action tracking
- Siap Eksternal Audit/Sertifikasi SMAP: External certification audit preparation with checklist
- Siap Surveillance/Perpanjang Sertifikat SMAP: Surveillance audit and certificate extension timeline
- All forms use react-hook-form with zodResolver validation
- Complete data-testid coverage for testing

## Previous Changes (January 2026)
- Built complete frontend with professional blue/slate design theme
- Implemented landing page with hero, features, pricing sections
- Created dashboard with sidebar navigation for all 14 mini apps
- Backend APIs with in-memory storage (MemStorage) for Risk Register, COI, Gratifikasi, Third Party, Evidence, Pre-Decision, RACI, Ethical Simulator, Policy Acknowledgement, and PANCEK Scorecard
- Dashboard, Risk Register, and COI integrated with backend using React Query
- Other mini apps have working UI with local state (data doesn't persist across sessions)

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **State Management**: TanStack React Query for server state
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom theme configuration supporting light/dark modes
- **Build Tool**: Vite with React plugin

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript compiled with tsx
- **API Pattern**: RESTful API with JSON payloads
- **Validation**: Zod schemas for request/response validation

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Shared schema definitions in `/shared/schema.ts` using Zod for validation
- **Migrations**: Drizzle Kit for database migrations (`/migrations` directory)
- **Storage Interface**: Abstracted storage layer in `/server/storage.ts` allowing for different implementations

### Project Structure
```
├── client/           # React frontend application
│   ├── src/
│   │   ├── components/  # UI components (shadcn/ui)
│   │   ├── pages/       # Route pages
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and query client
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Data storage interface
│   └── vite.ts       # Vite dev server integration
├── shared/           # Shared code between client/server
│   └── schema.ts     # Zod schemas and TypeScript types
└── migrations/       # Database migrations
```

### Development vs Production
- **Development**: Vite dev server with HMR, proxied through Express
- **Production**: Static file serving from `dist/public`, bundled server in `dist/index.cjs`

### Key Design Patterns
- Shared type definitions between frontend and backend via `/shared` directory
- Path aliases (`@/` for client, `@shared/` for shared code)
- Form validation using Zod schemas with react-hook-form
- Optimistic UI updates with React Query mutations

## External Dependencies

### Database
- **PostgreSQL**: Primary database (connection via `DATABASE_URL` environment variable)
- **Drizzle ORM**: Database toolkit for TypeScript
- **connect-pg-simple**: PostgreSQL session store for Express sessions

### UI Framework
- **Radix UI**: Headless UI primitives (dialogs, dropdowns, forms, etc.)
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **class-variance-authority**: Component variant management

### Build & Development
- **Vite**: Frontend build tool and dev server
- **esbuild**: Server-side bundling
- **tsx**: TypeScript execution for Node.js

### Additional Libraries
- **date-fns**: Date manipulation
- **embla-carousel-react**: Carousel component
- **recharts**: Charting library (via shadcn/ui chart component)
- **react-day-picker**: Date picker component
- **vaul**: Drawer component