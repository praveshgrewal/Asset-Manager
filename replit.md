# HSV Group - HR & Payroll Services Website

## Overview

This is a modern, enterprise-grade marketing website for HSV Group, a company providing HR and payroll services. The application is built as a full-stack TypeScript project with a React frontend and Express backend, designed to showcase HR/payroll services and capture lead inquiries through contact forms.

The website follows a SaaS-style design pattern with smooth animations, professional typography, and a trust-driven, conversion-focused user experience. Key features include service showcases, client testimonials, animated statistics counters, and inquiry submission forms.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming (teal/blue brand colors)
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Animations**: Framer Motion for smooth page transitions and scroll-triggered animations
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **State Management**: TanStack React Query for server state management
- **Path Aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend Architecture
- **Runtime**: Node.js with Express 5
- **Language**: TypeScript compiled with tsx for development, esbuild for production
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response handling
- **Database**: PostgreSQL with Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains all database table definitions

### Shared Code Pattern
The `shared/` directory contains code used by both frontend and backend:
- `schema.ts`: Drizzle table definitions and Zod insert schemas
- `routes.ts`: API route definitions with input/output type schemas

This pattern enables end-to-end type safety and validation sharing between client and server.

### Build System
- Development: Vite dev server with HMR proxied through Express
- Production: Vite builds static assets to `dist/public`, esbuild bundles server to `dist/index.cjs`
- Key dependencies are bundled into the server build to reduce cold start times

## External Dependencies

### Database
- **PostgreSQL**: Primary data store, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries with schema defined in `shared/schema.ts`
- **drizzle-kit**: Database migrations stored in `./migrations`

### UI Libraries
- **Radix UI**: Accessible component primitives (dialog, dropdown, toast, etc.)
- **Lucide React**: Icon library
- **Embla Carousel**: Carousel/slider functionality
- **react-day-picker**: Calendar/date picker component
- **react-intersection-observer**: Scroll-triggered animations and lazy loading

### Form & Validation
- **Zod**: Schema validation for API requests and form data
- **drizzle-zod**: Auto-generates Zod schemas from Drizzle table definitions

### Session Management
- **connect-pg-simple**: PostgreSQL session store (available but may not be actively used)
- **express-session**: Server-side session handling

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Replit-specific development tooling