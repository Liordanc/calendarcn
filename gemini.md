# Project Settings & Rules

## 1. Project Overview
CalendarCN is a beautifully crafted, open-source calendar component for React, inspired by Notion Calendar. It provides advanced calendaring features including day/week/month views, event inspection, and a cohesive design system.

## 2. Tech Stack
- **Framework:** Next.js 16.1.1 (App Router)
- **Library:** React 19.2.3
- **Styling:** Tailwind CSS v4, custom vanilla CSS properties.
- **UI Components:** shadcn/ui, Radix UI Primitives.
- **Date Utilities:** `date-fns`
- **Icons:** `lucide-react`
- **Analytics:** `@vercel/analytics`

## 3. Folder Structure
- `src/app/`: Next.js core application routes and layout components.
- `src/components/`: Core UI blocks. Contains isolated UI parts like `week-view-grid`, `sidebar-left`, `event-detail-panel`, etc.
- `src/lib/`: Utilities, date configuration, and mock data (`mock-events.ts`).
- `docs/`: Project documentation and architecture specs.
- `public/`: Static assets.

## 4. Key Conventions
- **Naming:** Files use `kebab-case.tsx` or `.ts`. Components are `PascalCase`.
- **Patterns:** Extensive use of Context API (e.g., `calendar-popover-context`, `rtl-provider`) to avoid prop-drilling.
- **Styling:** Tailwind utility classes predominantly, relying on custom variables for color themes.

## 5. Data & Integrations
- **Database/API:** None currently defined natively <!-- TODO: verify this -->. The app operates largely on client-side mock events.
- **State:** React State/Context handles selection, calendar views, and theming.

## 6. UI/UX Rules
- **Design System:** Clean, crisp UI. Glassmorphism hints and border layouts. 
- **Theming:** Full native support for Light/Dark mode via `next-themes`.
- **RTL:** Includes `RTLProvider` for right-to-left typography and layout adherence.
- **Accessibility:** Uses Radix raw primitives ensuring ARIA standards.

## 7. Testing Setup
- **Framework:** No dedicated framework (Jest/Cypress/Playwright) is currently found in configurations. <!-- TODO: verify this -->
- **Type Checking:** Strict TypeScript config (`typecheck` command).
- **Linting:** Standard ESLint config for Next.js.

## 8. Deployment & CI/CD
- **Deployment:** Targets Vercel via standard Next.js build (`next build`).
- **Commands:** `pnpm run dev`, `pnpm run build`.
