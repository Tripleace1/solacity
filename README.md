# SolaCity

Adaptive Smart Energy Simulation Platform for Urban Sustainability Education.
Entry for the **2026 IEEE Metaverse Grand Challenge** — Theme 2: Sustainable Smart Cities & Urban Innovation.

Submission deadline: **2026-08-15**.

## What is SolaCity?

A browser-based 2D microgrid simulation set in Abeokuta, Nigeria. Players size solar PV arrays and battery banks against real load profiles (school, clinic, neighborhood) and Nigerian weather, then watch a 7-day simulation play out hour by hour on an isometric city canvas. A Socratic AI tutor (Claude by default, with Gemini and freellmapi fallbacks) helps learners reason about why their build failed or succeeded — in English, Yoruba, or Hausa.

## Stack

- React 19 + TypeScript + Vite
- Konva.js (HTML5 Canvas) for the 2D isometric city
- Zustand (with `persist`) for simulation, progress, tutor, feedback state
- Recharts for load profile charts
- i18next + react-i18next for English / Yoruba / Hausa
- Multi-provider LLM tutor:
  - **Anthropic Claude SDK** (`claude-opus-4-7` with adaptive thinking + prompt caching) — default
  - **Google `@google/genai`** (`gemini-2.5-flash`) — alternative
  - **freellmapi** OpenAI-compatible gateway — for free-tier aggregation
- PVGIS (EU JRC) for solar irradiance at Abeokuta coordinates

## Folder layout

```
src/
  engine/       runWeek simulation (PV gen, battery SoC, load shed, cost)
  renderer/     CityCanvas Konva isometric scene, buildings, weather, day/night
  ai/           AITutorService dispatcher + providers/{claude,gemini,freellm}
  scenarios/    Level 1-3 scenario definitions (loads, weather, success criteria)
  badges/       Achievement rules + evaluator
  state/        designStore, progressStore, tutorStore
  feedback/     eventLog (session events) + feedbackStore (user feedback)
  ui/           React components (workshop, charts, tutor, level select, badges, feedback)
  i18n/         i18next config + locales/{en,yo,ha}.ts
```

## Getting started

```bash
cp .env.example .env       # fill in keys (see below)
npm install
npm run dev                # http://localhost:5173
```

### Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_ANTHROPIC_API_KEY` | Claude tutor (default provider) |
| `VITE_GEMINI_API_KEY` | Gemini tutor (alternative) |
| `VITE_FREELLM_BASE_URL` | freellmapi gateway base URL |
| `VITE_FREELLM_API_KEY` | freellmapi gateway key |
| `VITE_FREELLM_MODEL` | freellmapi model ID |
| `VITE_TUTOR_PROVIDER` | `claude` (default) \| `gemini` \| `freellm` |

The tutor provider can also be switched live from the in-app dropdown.

## Scripts

- `npm run dev` — Vite dev server
- `npm run build` — type-check + production build
- `npm run test` — Vitest unit tests (17 tests across engine + badges + scenarios)
- `npm run lint` — ESLint

## Levels

1. **Power the school** — Abeokuta New District Primary. Daytime-heavy load + critical night-time security lights.
2. **Keep the cold chain alive** — Itoku Community Clinic. Vaccine refrigeration must never lose power, including through a two-day overcast spell.
3. **Power the whole neighborhood** — School + clinic + 40 households on one microgrid, with three consecutive overcast days mid-week.

## Achievements

Six badges reward sound engineering judgment: First Light, Right-Sized, Storm Survivor, Cost Conscious, Cold Chain Champion, Flawless Week.

## Telemetry & feedback

- **Session event log** — Persisted Zustand store records `sim_run`, `scenario_cleared`, `badge_earned`, `tutor_opened`, `tutor_message_sent`, `tutor_error`, `language_changed`, `feedback_submitted` events. Stays entirely in the browser (`localStorage`).
- **Feedback widget** — Floating button in every screen. Captures rating + kind + comment with active scenario, language, and provider context. Export all feedback + events as JSON for analysis.

## License

MIT.
