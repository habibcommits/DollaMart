# One Dollar Store E-Commerce Platform

## Overview

This is a full-stack e-commerce platform for "One Dollar Store Islamabad" - a Pakistani online store where everything costs Rs. 100. The application is built with a modern React frontend and Express backend, featuring a vibrant, mobile-first design inspired by Daraz Pakistan's UX combined with Dollar Tree's value-focused approach.

The platform enables customers to browse products by category, add items to cart, place orders, and track order status. An admin dashboard allows for product and order management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Wouter for client-side routing (lightweight alternative to React Router)
- TanStack Query (React Query) for server state management and caching

**UI Component System:**
- Shadcn UI component library (Radix UI primitives)
- Tailwind CSS for utility-first styling with custom design tokens
- Custom color palette: Primary Orange (#E67E22), Success Green (#27AE60), Golden Yellow (#F39C12), Vibrant Red (#E74C3C)
- Typography: Poppins for headings/CTAs, Open Sans for body text
- Mobile-first responsive grid system (2/3/4 columns)

**State Management:**
- React Context API for cart state (`CartProvider`)
- Local storage persistence for cart items
- Query client with disabled automatic refetching for stable data

**Form Handling:**
- React Hook Form for form state management
- Zod for schema validation
- `@hookform/resolvers` for integrating Zod with React Hook Form

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- Separate entry points for development (`index-dev.ts`) and production (`index-prod.ts`)
- Custom logging middleware with timestamp formatting

**Development vs Production:**
- Development: Vite middleware integration for HMR and SSR
- Production: Static file serving from pre-built dist directory
- Conditional Replit plugins for development environment

**API Design:**
- RESTful API endpoints under `/api` prefix
- Routes for products (`/api/products`), orders (`/api/orders`)
- CRUD operations with proper HTTP methods (GET, POST, PATCH, DELETE)
- Zod schema validation for request bodies

**Data Storage:**
- In-memory storage implementation (`MemStorage` class)
- Database-ready architecture with defined schema for future PostgreSQL migration
- Sample product data initialization for development

### Data Models

**Products:**
- Fields: id, name, description, category, imageUrl, inStock, featured
- Categories: Kitchen, Home, Toys, Beauty, Electronics, Stationery, Health
- All products priced at Rs. 100

**Orders:**
- Fields: id, orderNumber (auto-generated ODS-XXXXXX format), customer info, address, status, items (JSON string)
- Order statuses: pending, confirmed, processing, shipped, delivered, cancelled
- Delivery fee: Rs. 50 (waived for orders ≥ Rs. 500)

**Cart:**
- Client-side cart state with localStorage persistence
- Cart items linked to products with quantity tracking
- Session-based cart support in schema for future backend implementation

### External Dependencies

**Database (Schema Defined, Not Yet Implemented):**
- Drizzle ORM configured for PostgreSQL
- Schema defined in `shared/schema.ts` with product, cart, and order tables
- Migration setup via `drizzle-kit`
- Uses `@neondatabase/serverless` for Neon PostgreSQL support
- Database URL expected via `DATABASE_URL` environment variable

**UI Libraries:**
- Radix UI primitives for accessible components (Dialog, Dropdown, Select, Toast, etc.)
- Embla Carousel for image carousels
- cmdk for command palette functionality
- Lucide React for icons

**Utilities:**
- date-fns for date formatting and manipulation
- class-variance-authority for variant-based component styling
- clsx and tailwind-merge for conditional className management
- nanoid for generating unique IDs

**Font Integration:**
- Google Fonts: Poppins (weights 100-900) and Open Sans (weights 300-800)
- Preconnected to fonts.googleapis.com for performance

**Build & Development Tools:**
- esbuild for production server bundling
- tsx for TypeScript execution in development
- PostCSS with Tailwind CSS and Autoprefixer
- Custom Replit plugins for cartographer and dev banner

**Session Management (Configured):**
- connect-pg-simple for PostgreSQL session store (ready for future implementation)