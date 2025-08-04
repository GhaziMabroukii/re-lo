# replit.md

## Overview

Ekrili is a modern property rental platform specifically designed for the Tunisian market, focusing on students and families. The application features intelligent search capabilities with geolocation, real-time messaging, secure contract management, and flexible pricing models. Built as a full-stack web application using React frontend with Express.js backend, it provides comprehensive property management, user authentication, and integrated communication tools.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in SPA (Single Page Application) architecture
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design system featuring glassmorphism effects and Tunisian-inspired color palette
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **Architecture Pattern**: RESTful API with modular route organization
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Development Setup**: Hot module replacement with Vite integration for seamless full-stack development

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Schema Management**: Centralized schema definitions in `/shared` directory
- **Validation**: Zod integration for runtime type validation
- **Migration System**: Drizzle Kit for database schema migrations

### Authentication & Authorization
- **Client-side**: localStorage-based session management
- **User Types**: Role-based system supporting tenants and property owners
- **Profile Management**: Comprehensive user profiles with verification badges

### UI/UX Design System
- **Design Philosophy**: Neo-brutalism with glassmorphism elements
- **Color Scheme**: HSL-based system with Tunisian cultural influences (warm orange-red primary, Mediterranean blue secondary)
- **Typography**: Modern sans-serif with gradient text effects
- **Components**: Consistent design language across form inputs, buttons, cards, and navigation elements

### Key Features Architecture
- **Property Management**: CRUD operations with image upload, amenities tracking, and availability management
- **Search System**: Advanced filtering with geolocation, price ranges, and category-based search
- **Messaging**: Real-time chat interface with message history and file sharing capabilities
- **Contract Management**: Digital contract creation, electronic signatures, and document generation
- **Notification System**: User preference-based notification settings with multiple delivery channels

## External Dependencies

### Core Framework Dependencies
- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **State Management**: TanStack React Query for server state caching and synchronization
- **Form Handling**: React Hook Form with Hookform Resolvers for validation

### UI Component Libraries
- **Radix UI**: Complete set of unstyled, accessible components including dialogs, dropdowns, tooltips, and form elements
- **Styling**: Tailwind CSS, PostCSS, Autoprefixer
- **Icons**: Lucide React for consistent iconography
- **Utilities**: clsx and tailwind-merge for conditional CSS classes, class-variance-authority for component variants

### Database & Backend
- **Database**: PostgreSQL with Neon Database serverless driver
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Validation**: Zod for schema validation and Drizzle-Zod integration
- **Session Management**: connect-pg-simple for PostgreSQL session storage

### Development Tools
- **Build System**: Vite with React plugin and runtime error overlay
- **TypeScript**: Full TypeScript support across frontend and backend
- **Development Experience**: Replit-specific plugins for enhanced development workflow
- **Date Handling**: date-fns for date manipulation and formatting

### Specialized Features
- **Carousel**: Embla Carousel React for image galleries
- **Command Interface**: cmdk for search and command functionality
- **Digital Signatures**: React Signature Canvas for contract signing
- **Utility Libraries**: nanoid for unique ID generation, various utility functions for common operations