# Orbit

Orbit is the admin control center for a fictional SaaS subscription product. It ships with a
dashboard overview, full user management (CRUD, filters, bulk actions, CSV export), extended
revenue analytics, and account settings — all with a light/dark theme and responsive layouts.

## Tech stack

- **Next.js 15 (App Router) + React 19 + TypeScript**
- **Tailwind CSS** with a small CSS-variable design-token layer and class-strategy dark mode
- **Recharts** for the revenue area chart, plan donut, and growth charts
- **React Hook Form + Zod** for validated user and settings forms
- **Lucide React** icons
- **Zustand** for client state (users, toasts, theme, sidebar)
- **Next.js route handlers** for the mock `/api/users` API backed by in-memory data

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The root route redirects to `/dashboard`.

Other scripts:

```bash
npm run build      # production build
npm start          # serve the production build
npm run typecheck  # TypeScript, no emit
```

> The user store is in memory. Edits, additions, and deletions persist for the lifetime of the
> dev server process and reset when the server restarts.

## Features

### Dashboard (`/dashboard`)

- Greeting header with the admin's name and a date-range picker (7D / 30D / 90D / 12M)
- Stat cards for MRR, Active Users, New Signups, and Churn Rate, each with an icon, value,
  trend arrow, and % change vs. the previous period (green positive, red negative)
- Revenue area chart with a 7D / 30D / 12M toggle, custom tooltip, responsive container, and
  loading / error / empty states
- Revenue-by-plan donut (Free / Pro / Enterprise) with legend and share percentages
- Recent activity feed with event-type icons and relative timestamps

### Users (`/users`)

- Table columns: checkbox, avatar + name/email, role, plan, status badge, joined date, actions
- Sortable columns, 10 rows per page, numbered pagination
- Bulk selection with bulk delete and a selection bar
- Debounced search by name or email, with status / plan / role filters that combine and a
  "Clear filters" action
- Export the current filtered result set to CSV
- Add/edit via one reusable React Hook Form + Zod modal with inline validation errors
- Delete confirmation dialog; toast notifications for success and failure
- Table collapses into stacked cards below the `md` breakpoint
- Loading skeletons, empty state, error state with retry

### Analytics (`/analytics`)

- Extended KPIs, revenue bar chart for 7D / 30D / 12M, plan donut, and a monthly
  signups-vs-churn comparison chart

### Settings (`/settings`)

- **Profile** — name, email, avatar URL with live preview, bio with character count
- **Security** — change password with Zod validation and a confirmation check
- **Notifications** — toggle switches for five notification categories
- **Appearance** — light / dark / system theme selection

### Shell

- Collapsible desktop sidebar that remembers its state in `localStorage`
- Slide-in mobile navigation drawer with overlay, Esc-to-close, and focus trapping
- Topbar with page title, global user search, notification menu, theme toggle, and account menu
- Toast notifications, skip link, visible focus outlines, ARIA labels, and keyboard-closable
  dialogs

## Mock API

`/api/users` (route handler in `src/app/api/users/route.ts`) exposes:

| Method | URL | Purpose |
| --- | --- | --- |
| `GET` | `/api/users` | List all users |
| `POST` | `/api/users` | Create a user (Zod-validated, unique email) |
| `PUT` | `/api/users?id=usr_001` | Update a user |
| `DELETE` | `/api/users?id=usr_001` (or `?ids=a,b`) | Delete one or many users |

Errors return `{ error, issues? }` with `400`, `404`, `409`, or `422` status codes.

## Folder structure

```
src/
├── app/
│   ├── (dashboard)/
│   │   ├── layout.tsx          # App shell wrapper
│   │   ├── dashboard/page.tsx  # Overview
│   │   ├── users/page.tsx      # User management
│   │   ├── analytics/page.tsx  # Extended charts
│   │   └── settings/page.tsx   # Profile & settings tabs
│   ├── api/users/route.ts      # Mock CRUD API
│   ├── globals.css             # Design tokens + base styles
│   ├── layout.tsx              # Root layout, Inter, no-flash theme script
│   └── page.tsx                # Redirect to /dashboard
├── components/
│   ├── layout/                 # AppShell, Sidebar, MobileNav, Topbar, search, theme toggle
│   ├── ui/                     # Button, Input, Select, Textarea, Modal, Badge, Card,
│   │                           # Toast, Skeleton, Tabs, Switch, Avatar, Checkbox, Dropdown
│   ├── dashboard/              # StatCard, RevenueChart, PlanDonut, RecentActivity, tooltip
│   ├── users/                  # UserTable, UserFormModal, DeleteDialog, UserFilters,
│   │                           # UsersClient, UsersPagination, userBadges
│   └── settings/               # Profile, Security, Notifications, Appearance forms
├── hooks/                      # useUsers, useDebounce, useToast, useTheme, useUiStore
├── lib/                        # mockData, mockApi, utils, validators, server/userStore
└── types/                      # User model and enums
```

## Design notes

- Neutral slate surfaces with a single indigo accent; semantic green/red are reserved for
  trends and status
- `rounded-xl` cards, 1px borders, soft shadows, and generous spacing
- Inter with a clear hierarchy: page title → section title → muted label
- Tokens live as HSL CSS variables in `globals.css` (`--bg`, `--surface`, `--fg`, `--muted`,
  `--border`, `--accent`, …) and are mapped to Tailwind color utilities in `tailwind.config.ts`
- Dark mode uses the `class` strategy. A blocking inline script applies the saved theme before
  paint to avoid a flash; the choice is persisted in `localStorage` under `orbit-theme`

## Screenshots

Capture these at 1440×900 with the demo data loaded (light theme, then repeat in dark):

| Screen | Path | Suggested shot |
| --- | --- | --- |
| Overview | `/dashboard` | Stat cards, revenue area chart, plan donut, activity feed |
| Users | `/users` | Filter bar, table with mixed status badges, pagination |
| Users — add | `/users` → **Add user** | Validation error visible in the modal form |
| Analytics | `/analytics` | Revenue bars, plan donut, signups vs. churn |
| Settings | `/settings` | Profile tab; repeat on the Appearance tab |
| Mobile | `/users` at 390×844 | Sidebar drawer open, users as stacked cards |

Add the captured images under `public/screenshots/` and reference them here, for example:

```md
![Orbit dashboard](public/screenshots/dashboard-light.png)
```
