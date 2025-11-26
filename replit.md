# SayurFresh - Fresh Produce E-Commerce Platform

## Overview

SayurFresh is a mobile-first e-commerce platform for fresh produce (vegetables and fruits) that integrates with WhatsApp for checkout. The application allows customers to browse products by category, search for items, add them to a shopping cart, and complete purchases through WhatsApp messaging. The design is inspired by Indonesian fresh produce platforms like Sayurbox and Tanihub, emphasizing product freshness, clean design, and fast conversion paths.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized production builds
- **Routing**: Wouter (lightweight client-side routing)
- **UI Components**: Radix UI primitives with shadcn/ui styling system
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: TanStack Query (React Query) for server state
- **Form Handling**: React Hook Form with Zod validation

**Design System:**
- Mobile-first responsive design targeting Indonesian market
- Custom color scheme with HSL-based theming
- Typography using Poppins font family
- Consistent spacing using Tailwind's utility classes
- Component library follows shadcn/ui "new-york" style variant

**Key Frontend Patterns:**
- Component-based architecture with reusable UI elements
- Custom hooks for mobile detection and toast notifications
- Asset management through Vite's module system with local image imports
- Client-side product filtering and search

### Backend Architecture

**Technology Stack:**
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Session Management**: express-session with connect-pg-simple

**API Design:**
- RESTful API endpoints under `/api` namespace
- Product listing with cumulative category and search filtering (both filters apply together)
- Individual product retrieval by ID
- JSON response format for all endpoints

**Data Storage Strategy:**
- In-memory storage implementation (MemStorage) for development
- Seeded product data on application startup
- Database schema defined for production migration
- Products include: id, name, category, price, unit, description, image, stock

**Development vs Production:**
- Development mode uses Vite middleware for HMR
- Production mode serves static built assets
- Separate entry points (index-dev.ts vs index-prod.ts)
- Custom error overlays and dev tools in development only

### External Dependencies

**Third-Party UI Libraries:**
- Radix UI component primitives (accordion, dialog, dropdown, popover, etc.)
- Embla Carousel for image carousels
- Lucide React for iconography
- React Icons (specifically Simple Icons for WhatsApp, Facebook, Instagram)
- CMDK for command palette functionality

**Database & ORM:**
- @neondatabase/serverless - Neon's serverless PostgreSQL driver
- Drizzle ORM with Drizzle Kit for migrations
- drizzle-zod for schema validation integration

**State Management & Data Fetching:**
- TanStack Query for server state caching and synchronization
- React Hook Form for form state management
- Zod for runtime type validation

**Styling & Utilities:**
- Tailwind CSS with PostCSS
- class-variance-authority for component variant management
- clsx and tailwind-merge for className utilities
- date-fns for date formatting

**Build Tools:**
- Vite plugins for React, error overlays, and Replit integrations
- esbuild for server-side bundling in production
- TypeScript compiler for type checking

**WhatsApp Integration:**
- Client-side WhatsApp Web URL generation
- Cart data formatted as WhatsApp message
- Direct link to WhatsApp chat with pre-filled order details

**Image Assets:**
- Product images stored in `attached_assets/generated_images/`
- Image imports handled through Vite's asset pipeline
- Static asset serving in production build

**Database Configuration:**
- PostgreSQL connection via DATABASE_URL environment variable
- Migration files generated to `./migrations` directory
- Schema centralized in `shared/schema.ts`