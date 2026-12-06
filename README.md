# InteractUp Nexus — National Youth Leadership & Public Speaking Ecosystem

Reimagining **www.interactup.in** for the **InteractUp Nexus National Hackathon** (Round 1 Deadline: 12 Dec 2026, 05:37 AM IST) across all four target audiences:
1. **Students & Young Professionals**
2. **Colleges & Educational Institutions**
3. **Companies, Brands & CSR Partners**
4. **Communities, Event Participants & Aspiring Founders**

---

## Key Upgrades Over Legacy `interactup.in`

| Legacy Audit Finding | InteractUp Nexus Solution |
| :--- | :--- |
| `/api/public-data` failed (`status: 0`) & 69/71 empty `<img>` elements | Live Zod-validated `/api/public-data` + custom Three.js WebGL & Lucide/SVG visuals |
| Dark Mode radial wash obliterated hero text & WhatsApp CTA | WCAG AA Obsidian Dark & Warm Ivory Light theme tokens (`#6D4AFF`, `#10B981`, `#F59E0B`) |
| 3 clashing aesthetics, clipped sidebar, raw `'mic'`/`'sparkle'` text | Unified 5-route kinetic architecture tested on Desktop (`1440px`) & Mobile (`375px`) |
| Buried Academic Immersion & missing Brand/CSR Partner hub | Dedicated **4-Audience Switcher**, **Academic Immersion Estimator**, & **Brand/CSR Studio** |
| "100% Free" vs. paid LinkedIn/Immersion contradiction | Explicit **Access Tier Badges** (`Free Community`, `Invite-Only`, `Institutional / Paid`) |

---

## System Architecture

```mermaid
flowchart TD
    U[4 Target Audiences] --> UI[Next.js 16 App Router + Tailwind CSS]
    UI --> T3D[Three.js 3D Campus Constellation]
    UI --> ARENA[30s Speak Booth Web Audio + Demo Sim]
    UI --> ECO[College & Brand ROI Calculators]
    UI --> API[Next.js Route Handlers + Zod Validation]
    API --> STORE[(Resilient JSON + In-Memory Store)]
```

---

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript, React 19)
- **Styling:** Tailwind CSS v4 + custom WCAG AA CSS variables (`Obsidian Dark` & `Warm Ivory Light`)
- **3D Visualization:** Three.js (`CampusConstellation3D`) with raycast node selection & pointer drag orbit
- **Icons:** Lucide React
- **Validation & APIs:** Zod (`src/lib/schemas.ts`) + Route Handlers (`/api/health`, `/api/public-data`, `/api/circle-match`, `/api/proposals`, `/api/speak-session`, `/api/team-auth`)

---

## Local Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

### Production Build Check
```bash
npm run lint
npm run build
npm run start
```

---

## Demo Credentials (Team Governance Portal)

The **Team Portal** modal (`Navbar` → `Team Portal`) ships with pre-filled demo credentials so judges can inspect Committee Governance workflows immediately:
- **Email:** `megha.president@interactup.in`
- **Passcode:** `nexus2026`
- **Role:** `Admin Console` or `Member Portal`
