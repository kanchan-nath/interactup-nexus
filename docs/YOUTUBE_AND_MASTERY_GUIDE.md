# InteractUp Nexus — Project Mastery & YouTube Video Blueprint

## 1. Plain-English System Architecture Walkthrough (File-by-File Map)

- **Design System & App Shell:**
  - `src/app/globals.css`: Defines WCAG AA color variables for both Obsidian Dark (`[data-theme="dark"]`) and Warm Ivory Light (`[data-theme="light"]`), fixing the original site's radial-glow contrast bug.
  - `src/components/ThemeProvider.tsx`: Uses React 19 `useSyncExternalStore` to persist theme (`dark`/`light`) and Team Portal demo auth session cleanly without hydration mismatches.
  - `src/components/Navbar.tsx` & `src/components/Footer.tsx`: Unified 5-route sticky glass navbar (`Nexus`, `Speak & Grow`, `Ecosystems`, `Programs`, `Governance`), Escape-dismissible Team Governance login modal, and single clean footer with live `/api/health` badge.
- **Data, Schemas & Resilient Persistence:**
  - `src/lib/data.ts`: Single source of truth for real InteractUp chapters (`CAMPUS_NODES`), 9+ programs with explicit tier tags (`PROGRAMS`), Unstop competitions (`COMPETITIONS`), gallery reels (`GALLERY_REELS`), 10 National Core Committee members (`COMMITTEE_MEMBERS`), and Nov/Dec 2026 announcements (`ANNOUNCEMENTS`).
  - `src/lib/schemas.ts`: Strict Zod schemas validating every API payload before hitting business logic.
  - `src/lib/store.ts`: File-backed (`/tmp/interactup-nexus-store.json`) + in-memory fallback store powering live proposals, speak sessions, and match counters on both local Node and serverless Vercel deployments.
- **Backend API Layer (`src/app/api/*`):**
  - `GET /api/health` — Live uptime & telemetry.
  - `GET /api/public-data` — Replaces the broken `status: 0` `/api/public-data` endpoint on `interactup.in`.
  - `POST /api/circle-match` — Scores 3-step quiz inputs and returns primary + secondary InteractUp circles.
  - `GET / POST /api/proposals` — Stores College Immersion, Brand/CSR Partner, and Startup Launchpad submissions with generated reference IDs (`IX-2026-...`).
  - `GET / POST /api/speak-session` — Logs 30s Speak Booth diagnostics, computes non-resetting rank tiers (`Bronze` → `Silver` → `Gold` → `Nexus Vanguard`), and issues verifiable LinkedIn certificate IDs.
  - `POST /api/team-auth` — Authenticates Member Portal / Admin Console demo sessions.
- **Interactive Frontend Pages:**
  - `src/components/CampusConstellation3D.tsx` + `src/components/HomeClient.tsx`: Three.js WebGL 3D Campus Constellation + 4-Audience Switcher + Before/After Audit table.
  - `src/app/arena/page.tsx`: Web Audio API 30s Speak Booth (with 1-click Demo Voice Sim fallback), Non-Resetting Streak Simulator, and 3-Step Circle Matcher.
  - `src/app/ecosystems/page.tsx`: Academic Immersion ROI calculator (₹3,000/day with 10% tiering at 60+ students), Brand/CSR Studio, Startup Launchpad intake, and live proposals feed.
  - `src/app/programs/page.tsx`: Tier-filtered 9+ initiatives, Unstop competitions table, and Experience Gallery modal.
  - `src/app/governance/page.tsx`: 10-leader Core Committee directory (custom SVG monograms) + interactive Demerit Governance Sandbox + Impact Legacy.

---

## 2. Engineering Decisions ("Why X over Y")

1. **Vanilla Three.js inside a clean `useEffect` ref vs. heavy wrapper libraries:** Gives zero React 19 peer-dependency friction, full WebGL resource disposal on unmount, and crisp raycast click + drag orbit in <300 lines.
2. **File-backed `/tmp` + in-memory store vs. local SQLite binary:** Deploying Next.js to Vercel/serverless often breaks native C++ SQLite bindings (`better-sqlite3`) or fails on read-only `/var/task`. Keeping a Zod-validated JSON store in `/tmp` with in-memory fallback makes every form & API route 100% live out-of-the-box with zero DB setup friction during judging.
3. **Demo Voice Sim fallback alongside live Web Audio API:** Judges reviewing 50+ submissions often browse without granting microphone permissions. One-click "Demo Voice Sim" drives the exact same 24-bar FFT visualizer and `POST /api/speak-session` persistence flow reliably every time.
4. **Unified 5-route App Router vs. 11-item clipping drawer:** Eliminates duplicate 9-card footers, fixes mobile clipping (`NATIONAL CORE COMMITT...`), and organizes the IA around Unstop's 4 explicit user personas.

---

## 3. Judge Q&A Cheat Sheet

1. **Q: How is this different from a generic landing page template?**
   *A:* We audited `www.interactup.in` live first—catching the broken `/api/public-data`, 69/71 empty `<img>` tags, dark-mode radial-glow contrast bug, literal `'mic'`/`'sparkle'` strings, and missing Brand/CSR hub—and fixed every single defect with real working APIs and Three.js interactivity.
2. **Q: Why did you build a Brand/CSR studio when the old site didn't have one?**
   *A:* Unstop's problem statement explicitly asks to serve *Companies, brands and potential partners* alongside students and colleges. Adding Brand Wars & 50k Sprint sponsorship tiers turns `interactup.in` into a revenue-and-partnership engine.
3. **Q: What happens if a judge doesn't have a microphone when testing the 30s Speak Booth?**
   *A:* They can click **Run Demo Voice Sim** (or if live mic permission is denied, the app automatically falls back seamlessly) to experience the full 30s waveform, WPM/filler diagnostic, and `/api/speak-session` certificate minting.
4. **Q: How did you resolve the "100% Free" vs. paid programs contradiction?**
   *A:* Every program in `/programs` carries an explicit badge (`Free Community`, `Invite-Only`, or `Institutional / Paid`), keeping student circles transparently free while clearly labeling paid cohorts like LinkedIn Personal Branding and Academic Immersion.
5. **Q: Is the app ready for real-world deployment?**
   *A:* Yes—zero external paid API keys required, `npm run build` produces clean static + serverless routes, ESLint passes with zero errors, and unit + browser E2E checks pass across desktop (`1440px`) and mobile (`375px`).

---

## 4. YouTube Video Blueprint (2:30 Walkthrough Script)

- **0:00 – 0:15 | Hook:** "What happens when you audit a national youth NGO site and find 69 broken image tags, an illegible dark mode, and a failed `/api/public-data` call? Here's how I rebuilt `interactup.in` into **InteractUp Nexus**."
- **0:15 – 0:40 | The 4-Audience Problem:** Show the live Unstop brief (4 audiences) vs. the old site's buried Academic Immersion and missing brand partner flow.
- **0:40 – 1:15 | Live Demo — 3D Campus Constellation & 4-Audience Switcher (`/`):** Drag the Three.js globe, click IIT Delhi / IIM Bangalore nodes, flip Dark ↔ Warm Ivory Light mode, and click through all 4 audience tabs.
- **1:15 – 1:45 | Live Demo — Speak & Grow Arena (`/arena`):** Run the 30s Demo Voice Sim, show the live scorecard + Certificate ID (`IX-CERT-2026-...`), test "Simulate Missed Day (Pauses)" in the Streak Arena, and run the 3-Step Circle Matcher.
- **1:45 – 2:10 | Live Demo — Ecosystems & Governance (`/ecosystems`, `/programs`, `/governance`):** Slide the Academic Immersion cohort estimator, submit a live proposal returning `IX-2026-IM...`, show tiered `/programs`, and demo the Committee Demerit Governance Sandbox.
- **2:10 – 2:30 | Architecture & Takeaways:** Show `src/app/api/` + Zod schemas + `npm test` passing, and invite viewers to check the GitHub repo.
