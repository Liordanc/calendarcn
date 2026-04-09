# Architecture Layout

## High-Level Architecture Diagram
```mermaid
graph TD
    A[Next.js App Router root layout] --> B[Theme & RTL Providers]
    B --> C[Dashboard Page]
    C --> D[Left Sidebar / Navigator]
    C --> E[Calendar Center Grid]
    C --> F[Right Sidebar / Inspector]
    
    E --> G[Toolbar / View Controls]
    E --> H[Grid Rendering Engine]
    H --> I[Event Components]
    
    J[(Data Layer - mock / future API)] -.-> E
    J -.-> F
```

## Main Modules & Responsibilities
- **Root Layout (`src/app/layout.tsx`)**: Injects metadata, Vercel tracking, font declarations, and wraps children with overarching providers (`ThemeProvider`, `RTLProvider`).
- **Calendar Subcomponents (`week-view.tsx`, `week-view-grid.tsx`)**: Processes continuous arrays of time slots, resolves positional math for event overlaps, and maps data to visual absolute coordinates.
- **Sidebar Modules (`sidebar-left.tsx`, `sidebar-right.tsx`)**: Handles navigation control, calendar toggling (state filtering), and focused entity CRUD interfaces.

## Data Flow
1. **Read**: Local or fetched data (currently populated via `src/lib/mock-events.ts`) is propagated down towards the main grid.
2. **Context**: Global contexts process selection. Selecting an event in the `week-view-grid` dispatches the active event ID.
3. **Render**: The `event-detail-panel` listens to the active selection and hydrates its inputs with the event details.

## External Integrations
- No live external Database implementations currently defined (e.g. no Prisma or Supabase client identified). <!-- TODO: verify this -->
- Currently heavily relies on `@vercel/analytics` for live deployment metrics.
