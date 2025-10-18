# InspirAI Dashboard

## Overview

InspirAI is a React-based dashboard application that transforms raw business ideas into refined, actionable insights. The application focuses on AI-powered idea refinement, displaying enhanced problem statements, trend analysis, competitor research, and niche opportunities. Built for young entrepreneurs (targeting 20-year-old AI builders), it emphasizes rapid iteration and clean data visualization.

The application operates primarily as a read-only dashboard that fetches and displays refined idea data, with a fallback to sample data when external services are unavailable.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Core Framework**: React 18 with TypeScript, using Vite as the build tool and bundler. The application follows a component-based architecture with clear separation between UI components, pages, and utilities.

**Routing**: Wouter (lightweight alternative to React Router) handles client-side routing. The main route is `/results?email=<user@email.com>` which displays the dashboard for a specific user's idea. Root path redirects to a sample email for demonstration purposes.

**State Management**: React Query (@tanstack/react-query) manages server state and data fetching. Local component state uses React hooks (useState, useEffect). No global state management library is used, keeping the architecture simple and focused.

**UI Component Library**: Shadcn/ui components built on top of Radix UI primitives. Components are styled with Tailwind CSS and use a consistent design system defined in the theme configuration. The component library follows a "New York" style variant.

**Styling System**: Tailwind CSS with a custom design system featuring CSS variables for theming. Design tokens are defined for colors, spacing, typography, and elevation. The application uses a light-mode-first approach with semantic color naming (primary, secondary, accent, destructive, muted).

**Data Fetching Strategy**: Client-side data fetching with graceful degradation. The application attempts to fetch from Supabase first, then falls back to hardcoded sample data if Supabase is unavailable or not configured. This ensures the app remains functional for testing and development without external dependencies.

### Backend Architecture

**Server Framework**: Express.js server with minimal backend logic. The server primarily handles static file serving and Vite middleware in development mode.

**API Layer**: Currently minimal - the repository includes route placeholders but the application primarily relies on client-side Supabase queries. The storage interface (MemStorage) is defined but not actively used, suggesting future expansion potential.

**Development Server**: Vite dev server with HMR (Hot Module Replacement) is proxied through Express in development. Production builds serve static files from the dist directory.

### Data Schema

**TypeScript Schemas**: Zod schemas define the data structure for ideas, ensuring type safety and runtime validation:
- `Idea`: Main entity containing user submission and AI-refined outputs
- `GroqOutput`: AI-refined problem statement and solution from Groq
- `PerplexityTrendOutput`: Market trends, competitor analysis, and niche identification from Perplexity
- `CompetitorAnalysis`: Structured pros/cons/opportunities for each competitor

**Data Flow**: URL query parameter (email) → Supabase query → Zod validation → React component rendering. If Supabase fails, the flow uses sample data directly.

### Component Architecture

**Layout Pattern**: Container-based layout with max-width constraints (max-w-6xl) and responsive padding. Components are organized into logical sections: Header, IdeaCard, TrendsSection, CompetitorsSection, NichesSection, Footer.

**Composition Strategy**: Atomic design principles with reusable UI primitives (Button, Card, Badge) composed into feature components (CompetitorCard, IdeaCard). Each section is self-contained and receives data as props.

**Interaction Patterns**: Progressive disclosure through expandable CompetitorCard components. Hover states and elevation classes provide visual feedback. The application is largely read-only with minimal user interaction.

### Design System

**Typography**: Inter font family with a clear hierarchy (title: 2.5rem, subtitle: 1.5rem, section headers: 1.875rem, body: 1rem). Design guidelines specify exact pixel values for consistency.

**Color Semantics**: 
- Primary blue (#3B82F6) for actions and emphasis
- Confidence scoring uses traffic light colors (green ≥7, yellow 4-6, red <4)
- Section-specific backgrounds (red-50 for problems, blue-50 for refined ideas, green for pros, red for cons)

**Spacing System**: Tailwind's spacing scale (2, 4, 8, 12, 16) ensures consistent gaps and padding throughout the application.

**Responsive Behavior**: Mobile-first approach with responsive grid layouts (grid-cols-1 md:grid-cols-2 lg:grid-cols-3). Components adapt from single-column on mobile to multi-column on larger screens.

## External Dependencies

### Third-Party Services

**Supabase**: Primary data source for user-submitted ideas and AI-refined outputs. Configuration through environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY). The application gracefully handles missing configuration by falling back to sample data.

**AI Services** (Referenced but not directly integrated in frontend):
- Groq: Generates refined problem statements and solutions
- Perplexity: Provides trend analysis and competitor research
- These services are assumed to populate the Supabase database prior to dashboard access

### UI Libraries

**Radix UI**: Comprehensive set of unstyled, accessible component primitives (@radix-ui/react-*). Provides foundation for all interactive components (dialogs, dropdowns, tooltips, etc.).

**Shadcn/ui**: Pre-styled component implementations built on Radix primitives. Components follow a consistent design language and are customizable through Tailwind classes.

**Lucide React**: Icon library providing consistent, lightweight SVG icons used throughout the interface (Sparkles, TrendingUp, Target, Lightbulb, etc.).

### Development Tools

**TypeScript**: Strict type checking with path aliases (@/, @shared/, @assets/) configured for clean imports.

**Drizzle ORM**: Database toolkit with PostgreSQL dialect. Configuration present (drizzle.config.ts) but not actively used in the current implementation, suggesting future database migration plans.

**Vite Plugins**: Development experience enhanced with runtime error overlay, cartographer (Replit-specific), and dev banner plugins.

### Build and Deployment

**Build Process**: Two-stage build - Vite bundles the frontend (React/TypeScript) to dist/public, esbuild bundles the server (Express) to dist/index.js. Both use ESM module format.

**Environment Configuration**: Environment variables for Supabase connection. No secrets are required for the application to run (graceful fallback to sample data).

**Database**: PostgreSQL expected (based on Drizzle config and @neondatabase/serverless dependency), though not currently utilized. Future architecture may migrate from Supabase client-side queries to server-side API with Drizzle ORM.