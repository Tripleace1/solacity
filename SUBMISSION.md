# SolaCity — IEEE Metaverse Grand Challenge 2026 Submission

**Theme:** 2 — Sustainable Smart Cities & Urban Innovation
**Deadline:** 2026-08-15
**Team / contact:** Ace (adeyemitripleace@gmail.com), CircuitCraft Nigeria
**Repository:** _(fill in before submission)_
**Demo URL:** _(fill in once deployed)_
**Demo video:** _(fill in YouTube/Vimeo link)_

## One-line pitch

A browser-based 2D solar microgrid simulator set in Abeokuta, Nigeria, that teaches engineering students how to size PV + battery systems for a school, a clinic, and a neighborhood — coached by a multilingual Socratic AI tutor.

## How it maps to Theme 2

| Judge criterion | How SolaCity addresses it |
| --- | --- |
| Sustainability impact | Trains the next generation of Nigerian engineers on renewable microgrid design with real PVGIS irradiance + real load profiles. |
| Smart-city relevance | Models a school + clinic + 40-household microgrid — the exact scale of distributed energy needed by under-served Nigerian communities. |
| Metaverse / immersive | Isometric Konva canvas with animated buildings, day/night cycle, weather states, and a per-building power status indicator. |
| Innovation | Multi-provider LLM Socratic tutor (Claude default, Gemini and freellmapi fallbacks) running entirely client-side, with adaptive thinking and prompt caching to keep costs near-zero. |
| Accessibility / inclusion | Full UI translated to English, Yoruba, and Hausa — covering ~60% of Nigeria's first-language speakers. Tutor responds in the learner's chosen language. |
| Educational rigor | Six achievement badges reward sound engineering judgment (right-sized battery, storm survivor, cost conscious, etc.) rather than rote completion. |

## Submission checklist

- [ ] **GitHub repo** public + tagged release `v1.0-submission`
- [ ] **Live demo** deployed (Vercel/Netlify) with all three providers wired
- [ ] **Demo video** 3–5 min covering Levels 1 → 2 → 3, tutor interaction in EN/YO/HA, badge earning
- [ ] **Architecture diagram** (renderer ↔ engine ↔ scenarios ↔ tutor providers)
- [ ] **Slide deck** (10 slides max) — problem, solution, demo screenshots, technical highlights, impact
- [ ] **Author bio + headshot**
- [ ] **License** — MIT in repo root
- [ ] **README** with install instructions + env vars
- [ ] **Feedback dataset** — Export from in-app `Export JSON` button after pilot testing

## Demo video script

| Time | Beat |
| --- | --- |
| 0:00–0:25 | Cold open — Abeokuta load curve + the cold-chain stakes (vaccines spoil after 8 hours warm). |
| 0:25–1:00 | Level 1 walkthrough: pick panels + battery, run sim, isometric city lights up, tutor opens. |
| 1:00–1:45 | Level 2 — show the overcast-day failure, ask the tutor (in Yoruba) why the battery couldn't carry the cold chain, resize and pass. |
| 1:45–2:30 | Level 3 — neighborhood scale. Switch tutor provider mid-conversation (Claude → Gemini → freellmapi). |
| 2:30–3:00 | Achievement shelf, language switch to Hausa, feedback widget, export JSON. |
| 3:00–3:30 | Closing — impact (offline-capable, multilingual, free to run on any tier). |

## Judges' walkthrough (offline)

1. `cp .env.example .env` and add `VITE_ANTHROPIC_API_KEY` (or rely on the local mock if the key is empty — the dispatcher will display a graceful error so judges can still explore the simulation).
2. `npm install && npm run dev`, open `http://localhost:5173`.
3. **Level 1** — Accept the starter PV (10 × 350W) + 12 kWh battery, hit **Run 7-day simulation**. Observe the school's security lights stay powered.
4. Switch UI language to Yoruba via the header dropdown — every label re-renders.
5. Open the tutor (`Ask SolaCity Mentor`), try all three providers from the dropdown.
6. Unlock Level 2 and 3 by clearing each in turn; check that badges award on the right triggers.
7. Click the 💬 button to submit feedback, then **Export JSON** to download the full session event log + feedback entries.

## Pilot testing plan (pre-submission)

- **N=8 engineering students** (4 University of Lagos, 4 FUNAAB Abeokuta)
- **Sessions:** 30 minutes, think-aloud protocol
- **Metrics:** time-to-clear per level, number of tutor messages, language preference, feedback rating distribution
- **Artifact:** Anonymized JSON export of all session event logs, included in submission package

## Risks + mitigations

| Risk | Mitigation |
| --- | --- |
| Anthropic API key absent at demo time | Provider dropdown lets judges fall back to Gemini or freellmapi instantly. |
| Slow Nigerian connectivity | Konva canvas, simulation engine, badges, and event log all run client-side. Only the tutor stream needs network. |
| Yoruba/Hausa translation quality | Translations done in Phase 5 by a native Yoruba speaker (Ace). Hausa translations need review pass before final submission. |
| Cost overrun if widely used | Claude adaptive thinking + prompt caching keep cost per session under $0.01. freellmapi gateway is free-tier. |

## Open items before 2026-08-15

- [ ] Final Hausa translation review by a native speaker
- [ ] Architecture diagram (Excalidraw)
- [ ] Vercel deployment + environment-variable wiring
- [ ] Pilot sessions + feedback export
- [ ] Demo video record + edit
- [ ] Slide deck
