# SMAP & PANCEK Suite

## Overview

This is an Indonesian Anti-Bribery Management System (Sistem Manajemen Anti Penyuapan) built for ISO 37001 compliance. The application provides 14 integrated mini-apps:

### SMAP Apps (5):
1. **Risk Register** - Identifikasi dan kelola risiko penyuapan dengan kalkulasi otomatis
2. **COI Declaration** - Deklarasi benturan kepentingan digital dengan workflow approval
3. **Gratifikasi Log** - Pencatatan penerimaan/pemberian hadiah
4. **Third Party Due Diligence** - Screening vendor dan mitra bisnis dengan scoring
5. **Evidence Vault** - Penyimpanan bukti per klausul ISO 37001

### PANCEK Framework Apps (5):
1. **Pre-Decision Checklist** - 5 pertanyaan kunci sebelum keputusan berisiko
2. **RACI Tracker** - Pemetaan tanggung jawab dengan matriks RACI
3. **Ethical Simulator** - Simulasi skenario dilema etika dengan feedback
4. **Policy Acknowledgement** - Tanda tangan digital untuk kebijakan
5. **PANCEK Scorecard** - Assessment maturity level 6 dimensi PANCEK

### Siap Audit SMAP Apps (4):
1. **Siap Dokumen SMAP** - Checklist dan tracking kelengkapan dokumen ISO 37001 per klausul
2. **Siap Internal Audit SMAP** - Persiapan dan tracking audit internal dengan temuan dan tindakan korektif
3. **Siap Eksternal Audit/Sertifikasi SMAP** - Persiapan audit sertifikasi Stage 1 & Stage 2 dengan checklist lengkap
4. **Siap Surveillance/Perpanjang Sertifikat SMAP** - Tracking surveillance audit dan timeline perpanjangan sertifikat

The system serves Indonesian companies implementing anti-bribery compliance frameworks, with all user-facing content in Bahasa Indonesia.

## Recent Changes (February 2026)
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