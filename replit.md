# PlantDoctor AI - Plant Disease Detection System

## Overview

PlantDoctor AI is an AI-powered plant disease detection web application that allows users to upload images of plants to receive instant diagnosis, treatment recommendations, and prevention tips. The application features a clean, botanically-themed interface that combines scientific credibility with natural aesthetics.

The system uses a React-based frontend with shadcn/ui components and an Express backend that processes plant images and provides sophisticated mock disease analysis. The application is designed as a complete full-stack solution with image upload capabilities, diagnosis history tracking, and responsive design optimized for both desktop and mobile devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- TanStack Query (React Query) for server state management and caching
- Framer Motion for animations and transitions

**UI Framework:**
- shadcn/ui component library with Radix UI primitives
- Tailwind CSS for utility-first styling with custom botanical theme
- CSS variables for theme customization (green/emerald color palette)
- Custom fonts: Inter (UI), Playfair Display (headings)

**State Management Approach:**
- Local component state via React hooks (useState, useRef)
- Server state managed through React Query with automatic caching
- Query invalidation pattern for data consistency after mutations
- No global state management library (Redux/Zustand) - relying on React Query cache

**Design System:**
- "New York" shadcn/ui variant with custom configuration
- Botanical color scheme emphasizing green tones (hsl-based)
- Responsive breakpoints following Tailwind defaults (mobile-first)
- Consistent spacing scale and component variants

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript for API routes
- Middleware-based request/response logging
- JSON body parsing with raw buffer access for webhooks

**File Upload Handling:**
- Multer middleware for multipart/form-data processing
- Memory storage strategy (files stored as buffers, not disk)
- 10MB file size limit with image MIME type validation
- Base64 encoding for image storage and display

**Mock AI Analysis System:**
- Sophisticated disease database with predefined conditions
- Random selection logic simulating AI variability
- Structured diagnosis data including symptoms, treatment, prevention
- Confidence scoring and severity levels (Mild/Moderate/Severe)
- Support for both healthy and diseased plant detection

**API Design:**
- RESTful endpoints: GET /api/diagnoses, POST /api/diagnoses/analyze
- File upload via multipart form data
- JSON response format matching PlantDiagnosis schema
- Error handling with appropriate HTTP status codes

### Data Storage Solutions

**Current Implementation:**
- In-memory storage using Map data structures
- Volatile storage (data lost on server restart)
- Generic IStorage interface for future database migration

**Schema Design (Drizzle ORM):**
- PostgreSQL dialect configured via drizzle-kit
- Two primary tables: users (authentication) and plant_diagnoses
- Zod validation schemas generated from Drizzle tables
- UUID primary keys with auto-generation
- Timestamp tracking for diagnosis creation

**PlantDiagnosis Entity Fields:**
- Plant type identification
- Disease classification (name, severity, isHealthy boolean)
- Confidence percentage (0-100)
- Clinical information (description, symptoms array)
- Treatment recommendations (array)
- Prevention tips (array)
- Image URL (base64 data URI)
- Timestamp (analyzedAt)

**Migration Path:**
- Database schema defined and ready for Postgres integration
- Neon serverless Postgres configured as target database
- Storage interface allows swapping MemStorage for database implementation
- Environment variable required: DATABASE_URL

### Authentication and Authorization

**Current State:**
- User schema defined but authentication not implemented
- No login/registration endpoints active
- No session management or JWT tokens
- Application currently operates without user-specific data

**Prepared Infrastructure:**
- User table with username/password fields
- connect-pg-simple available for session storage
- Storage interface includes user CRUD methods
- Ready for future authentication layer

### External Dependencies

**Third-Party UI Libraries:**
- @radix-ui/* - Headless accessible component primitives (20+ components)
- lucide-react - Icon library for consistent visual language
- framer-motion - Animation and transition effects
- react-day-picker - Calendar/date selection functionality
- embla-carousel-react - Carousel component support
- vaul - Drawer component implementation
- cmdk - Command palette interface

**State Management & Data Fetching:**
- @tanstack/react-query - Server state management with caching
- react-hook-form - Form state and validation
- @hookform/resolvers - Form validation resolver for Zod schemas
- zod - Runtime type validation and schema definition

**Database & ORM:**
- drizzle-orm - TypeScript ORM for SQL databases
- drizzle-zod - Zod schema generation from Drizzle schemas
- @neondatabase/serverless - Neon Postgres serverless driver
- drizzle-kit - Migration tool and schema management

**File Processing:**
- multer - Multipart form data handling for file uploads
- @types/multer - TypeScript definitions

**Styling:**
- tailwindcss - Utility-first CSS framework
- tailwind-merge - Intelligent Tailwind class merging
- clsx - Conditional className construction
- class-variance-authority - Component variant management
- autoprefixer - CSS vendor prefix automation

**Development Tools:**
- tsx - TypeScript execution for development
- esbuild - Production bundling for server code
- @vitejs/plugin-react - React Fast Refresh support
- Replit-specific plugins (cartographer, dev-banner, runtime-error-modal)

**Build & Runtime:**
- Node.js with ES Modules (type: "module")
- Vite for frontend bundling and dev server
- Express for production API server
- Environment-based configuration (NODE_ENV, DATABASE_URL, REPL_ID)