# GSMS — G-Gaiter Service Management System (Frontend)

Production-quality, **frontend-only** console for managing a fleet of G-Gaiter
medical machines. Built with a type-safe, backend-ready architecture and a
swappable mock API layer.

## Tech Stack

- **Next.js 15** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS** + **ShadCN UI** (Radix primitives)
- **Zustand** (state) · **React Hook Form** + **Zod** (forms/validation)
- **Framer Motion** (animation) · **Recharts** (charts) · **TanStack Table**
- **Mapbox** / react-map-gl (interactive deployment map)
- **next-themes** (dark/light) · **sonner** (toasts)

## Roles & Dashboards

| Role | Home | Highlights |
|------|------|-----------|
| Super Admin | `/super-admin` | Global analytics, users, deployment map |
| Coordinator | `/coordinator` | Complaint triage, technician dispatch |
| Technician | `/technician` | Field jobs, checklists, machine lookup |
| Client | `/client` | Own machines, raise & track complaints |

## Demo Accounts

The mock auth layer accepts **any password**. Quick-login buttons are on the
sign-in page.

- `admin@ggaiter.com` — Super Admin
- `coordinator@ggaiter.com` — Coordinator
- `technician@ggaiter.com` — Technician
- `client@ggaiter.com` — Client

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

### Environment

Copy `.env.local` and optionally add a Mapbox token to enable the interactive
map (a static fallback renders without one):

```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token_here
NEXT_PUBLIC_USE_MOCKS=true
```

## Architecture

```
src/
├── app/            # App Router pages (auth, role dashboards, public QR)
├── components/     # ui/ (shadcn), layout/, charts/, shared/, feature modules
├── stores/         # Zustand stores (auth, ui, notifications, chat)
├── services/       # API-ready service layer (mock + real-fetch client)
├── mocks/          # Realistic mock data
├── types/          # Central domain model
└── lib/            # utils, constants, navigation, validations
```

### Backend Integration

All data flows through `src/services/*`. Set `NEXT_PUBLIC_USE_MOCKS=false` and
implement the `request()` calls in `api-client.ts` to point at a live backend —
no UI changes required.

> This is a frontend demo build. Data is mocked and resets on reload.
