# App Graph Builder

A production-quality React dashboard for visualizing application service dependency graphs. Built as a take-home assignment using React, TypeScript, ReactFlow, Zustand, TanStack Query, shadcn/ui, and Tailwind CSS.

## Tech Stack

- **React 19** + **Vite**
- **TypeScript** (strict mode)
- **@xyflow/react** — interactive graph canvas
- **Zustand** — UI state management
- **@tanstack/react-query** — server state, caching, and refetching
- **shadcn/ui** + **Tailwind CSS v4** — dark-themed UI components
- **Lucide React** — icons

## Getting Started

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Other scripts

```bash
npm run build      # Production build
npm run preview    # Preview production build
npm run lint       # ESLint
npm run typecheck  # TypeScript strict check
```

## Features

- **Dashboard layout** — top bar, left icon rail, center ReactFlow canvas, right inspector panel
- **Dark theme** with dotted canvas background
- **Responsive** — right panel becomes a Sheet drawer on mobile (state in Zustand)
- **Mock API** — simulated latency and 10% random error rate
- **App selector** — pick from 5 SuperTokens SDK apps; graph reloads on change
- **Graph canvas** — drag, zoom, pan, select, delete nodes (Delete/Backspace), fit view
- **Node inspector** — Config & Runtime tabs, synced CPU slider/input, live canvas updates

## Project Structure

```
src/
├── api/
│   └── mockApi.ts          # Mock GET /apps and GET /apps/:id/graph
├── store/
│   └── useAppStore.ts      # Zustand store with typed selectors
├── hooks/
│   ├── useApps.ts          # TanStack Query hook for apps list
│   └── useGraph.ts         # TanStack Query hook for graph data
├── types/
│   └── index.ts            # App, NodeData, GraphResponse, StoreState
├── components/
│   ├── ui/                 # shadcn/ui primitives
│   ├── TopBar.tsx
│   ├── LeftRail.tsx
│   ├── AppList.tsx
│   ├── NodeInspector.tsx
│   ├── GraphCanvas.tsx
│   ├── MobileInspector.tsx
│   └── ServiceNode.tsx     # Custom ReactFlow node
├── pages/
│   └── Dashboard.tsx
├── App.tsx
└── main.tsx
```

## Architecture Notes

- **Zustand** stores only UI state (`selectedAppId`, `selectedNodeId`, drawer/tab state) — no derived data.
- **TanStack Query** owns async data with proper query keys (`['apps']`, `['graph', appId]`).
- **ReactFlowProvider** wraps the dashboard so both `GraphCanvas` and `NodeInspector` share the same flow instance.
- Inspector edits call `setNodes` directly for immediate canvas synchronization.

## License

MIT
