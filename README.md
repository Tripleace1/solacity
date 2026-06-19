# SolaCity

Adaptive Smart Energy Simulation Platform for Urban Sustainability Education.
Entry for the **2026 IEEE Metaverse Grand Challenge** — Theme 2: Sustainable Smart Cities & Urban Innovation.

Submission deadline: **2026-08-15**.

## Stack

- React 19 + TypeScript + Vite
- Konva.js (HTML5 Canvas) for the 2D isometric city
- Zustand for simulation state
- i18next for English / Yoruba / Hausa
- Recharts for energy / load charts
- Anthropic Claude SDK for the Socratic AI tutor
- PVGIS (EU JRC) API for solar irradiance over Abeokuta, Nigeria

## Folder layout

```
src/
  engine/    Physics-based simulation (PV generation, battery SoC, load shedding, cost)
  renderer/  Konva.js city canvas, animations, day/night, weather
  ai/        Claude API Socratic tutor service
  data/      PVGIS client, load profiles, component price constants
  state/     Zustand stores
  ui/        React components (workshop, dashboard, quiz, debrief)
  i18n/      Translations (en, yo, ha)
```

## Getting started

```bash
cp .env.example .env       # add VITE_ANTHROPIC_API_KEY when ready
npm install
npm run dev
```

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — type-check + production build
- `npm run test` — Vitest unit tests
- `npm run lint` — ESLint

## Status

Phase 1: project scaffold complete. Next: SimulationEngine + PVGIS integration.
