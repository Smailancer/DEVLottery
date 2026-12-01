<p align="center"><img src="assets/logo.svg" alt="DEV Lottery" width="420"></p>

# DEV Lottery (v3)

**Same hustle. Different spawn point.**

DEV Lottery measures how unequal the starting line is for software developers and indie hackers, country by country — built as a fast, zero-dependency, bilingual (`EN / AR`) full-stack web app across **3 focused pages**:

1. **`/` — World Spawn Map & Birth Lottery (`index.html`)**: Interactive vector World Map colored by difficulty (`Easy`, `Normal`, `Hard`, `Nightmare`), random UN birth-weighted respawn, live Passport Card, verified quotes (Warren Buffett, Michael Lewis, Ben Bernanke), and the full 35-country index.
2. **`/escape` — Escape Route Planner & Live Payout Radar (`escape.html`)**: Interactive flight-arc map highlighting Easy Mode launchpads beyond the US & Western Europe (`UAE`, `Singapore`, `Poland`, `Japan`, `Mexico`, `Brazil`), the 4-step **Start From Zero Simulator** with **Split VS Card PNG** export, and a **Live Community Payout Status Radar** (`Paddle`, `PayPal`, `Stripe`, `Wise/Payoneer`, `Stripe Atlas`) persisted in SQLite.
3. **`/ships` — Hard Mode Ship Leaderboard (`ships.html`)**: Difficulty-adjusted leaderboard (`2.5x` Hard, `4x` Nightmare) alongside Easy Mode reference spawns (`Pieter Levels`, `Marc Lou`, `Danny Postma`, `AJ`), deduplicated community upvoting, and live embeddable SVG GitHub badges (`/badge/:iso.svg`).

> Not affiliated with the U.S. Diversity Visa (DV) program. This site offers no visa services.

## The score (0–100)

| Indicator | Weight | What it measures | Source |
| --- | --- | --- | --- |
| EARN | 40% | Can you receive money from abroad? `100` = Direct Stripe, `75` = Restricted/local partner (Paystack, Invite-only Preview), `60` = PayPal receives, `30` = Paddle only, `0` = Sanctioned / none | stripe.com/global, Paddle countries, PayPal docs |
| BUY | 40% | Work hours for a `$20/month` tool (`$80/month` AI stack in simulator), at **market** FX where parallel rates exist, log-scaled between fixed goalposts (`0.38h` best, `71h` worst) | World Bank GNI per capita ÷ 12, market FX |
| MOVE | 20% | Visa-free destinations (`23–192` scale) + Bali entry rules & US ESTA (`$40.62`) | Henley Passport Index 2026 |

Covers **35 countries** representing **63.4% of world births** (UN WPP 2024).

## Deploy on Coolify (Recommended — Full Stack)

The root `Dockerfile` (`node:22-alpine`) + `server.js` runs the complete app with zero `npm` dependencies and built-in **SQLite** (`/data/devlottery.sqlite`):

1. Create a **New Resource → Git Repository** in Coolify using **Build Pack: Dockerfile** (Base directory: `/`, Port: `3000`).
2. Add a **Persistent Storage Volume** mounted at `/data`.
3. *(Optional)* Environment variables:
   - `ADMIN_TOKEN`: secret password to delete spam profiles via `https://your-domain/ships?admin=1`.
   - `PUBLIC_URL`: e.g. `https://devlottery.yourdomain.com` (auto-detected if omitted).
4. Endpoints ready out of the box: `/`, `/escape`, `/ships`, `/api/countries`, `/api/builders`, `/api/builders/:id/vote`, `/api/radar`, `/api/count`, `/api/salute`, `/badge/DZA.svg`, `/health`.

## Run locally

```bash
node server.js             # full stack on http://localhost:3000
```
