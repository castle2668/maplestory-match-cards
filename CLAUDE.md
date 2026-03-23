# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

MapleStory Match Cards — a React card-matching mini game using real MapleStory mob data from the MapleStory.io API. Supports single-player and multiplayer modes with 3D flip animations, sound effects, and theme switching.

## Development Commands

```bash
npm run dev          # Start Vite dev server (localhost:5173)
npm run build        # TypeScript check + Vite production build
npm run lint         # ESLint
npm run test         # Vitest (unit/component tests)
npm run test:ui      # Vitest with browser UI
npm run test:coverage # Vitest with coverage
npm run cy:open      # Cypress E2E test runner
```

Node version: 20 (see .nvmrc)

## Architecture

**Stack:** React 19 + TypeScript, Vite, Tailwind CSS v4, Zustand, React Router v7, TanStack React Query

### Feature-first structure under `src/`

- **`features/game/`** — Core game logic, card components (SimpleCard with 3D flip, AvatarCard), game store (Zustand), sound utilities, mob API integration, TypeScript interfaces
- **`features/music/`** — Background music player with autoplay store (Zustand)
- **`pages/`** — Route pages: HomePage (mode selection), GamePage, Settings, ErrorPage
- **`layouts/`** — MainLayout (navbar + container + music), Navbar, PageContainer
- **`components/`** — Shared components: Shadcn UI primitives (`ui/`), MapleWindow, MapleButton, GradientText, ThemeProvider, ModeToggle
- **`lib/utils.ts`** — `cn()` helper (clsx + tailwind-merge)

### State management

Two Zustand stores:
- `gameStore` — game mode (SINGLE/MULTI), players array (score, turns, current status)
- `musicStore` — autoPlay flag

### Routing

Routes defined in `App.tsx`: `/` (HomePage), `/game` (GamePage), `/settings` (Settings). RootLayout wraps all routes.

### Styling

Tailwind CSS v4 with `@theme` syntax in `index.css`. Custom `maple-*` color palette and dark/light theme via CSS custom properties. Shadcn UI components configured in `components.json` with `@/` path alias.

### External API

MapleStory.io API (GMS region, version 253) for mob data and images. Fetched via React Query in `features/game/apis/mobs.ts`. Falls back to local default cards on failure.

## Code Conventions

- Path alias: `@/` maps to `src/`
- ESLint flat config (v9) with `eslint-plugin-simple-import-sort` — imports are auto-sorted
- Prettier: 2-space indent, no semicolons
- Tests live in `__tests__` directories next to source files
- Shadcn UI components go in `src/components/ui/`
