<p align="center"><img src="assets/logo-readme.svg" alt="DEV Lottery" width="420"></p>

<p align="center">
  <a href="https://devlottery.workproof.one/?a=DZA">
    <img src="badges/DZA.svg" alt="DEV Lottery · Shipping from Hard Mode · DZA 33/100">
  </a>
</p>

# DEV Lottery (v3)

**Same hustle. Different spawn point.**

Most builder platforms are built for Easy Mode. DEV Lottery tracks the starting line for the other 86% (share of births in the 35 indexed countries outside Easy Mode). It is built as a fast, zero-dependency, bilingual (`EN / AR`) full-stack web app across **3 focused pages**:

1. **`/`: 3D Spawn Globe & Birth Lottery (`index.html`)**: Interactive 3D orthographic globe with Natural Earth coastlines colored by difficulty (`Easy`, `Normal`, `Hard`, `Nightmare`), random UN birth-weighted respawn, live Passport Card, verified quotes (Warren Buffett, Michael Lewis, Ben Bernanke), and the full 35-country index.
2. **`/escape`: Escape Route Planner & Live Payout/Card Radar (`escape.html`)**: Interactive 3D flight-arc globe highlighting Easy Mode launchpads beyond the US & Western Europe (`UAE`, `Singapore`, `Poland`, `Japan`, `Mexico`, `Brazil`), the 4-step **Start From Zero Simulator** with **Split VS Card PNG** export, and a **Live Community Payout & Card Radar** (`Local Card (Buy $20 Tools)`, `Paddle`, `PayPal`, `Stripe / Paystack`, `Wise / Payoneer`, `Stripe Atlas`) persisted in SQLite.
3. **`/ships`: Hard Mode Hall of Proof (`ships.html`)**: Community wall celebrating builders shipping real products despite real-world friction (`No Stripe`, `No Local Int'l Card`, `Parallel FX / Fees`, `KYC / Account Freeze`, `Visa Wall`), alongside anonymous factual Easy Mode baselines, deduplicated community upvoting, and live embeddable SVG badges (`/badge/:iso.svg`).

> Not affiliated with the U.S. Diversity Visa (DV) program. This site offers no visa services.

## The score (0–100)

| Indicator | Weight | What it measures | Source |
| --- | --- | --- | --- |
| EARN | 40% | Can you receive money from abroad? `100` = Direct Stripe, `75` = Restricted/local partner (Paystack, Invite-only Preview), `60` = PayPal receives, `30` = Paddle only, `0` = Sanctioned / none | stripe.com/global, Paddle countries, PayPal docs |
| BUY | 40% | Standard index unit = work hours for **1 core `$20/month` dev tool** (AI assistant, hosting, or cloud seat) at **market** FX where parallel rates exist, log-scaled (`0.38h` best, `71h` worst). The Escape simulator's `$80/month` full 4-tool stack is simply `4 × $20`. | World Bank GNI per capita ÷ 12, market FX |
| MOVE | 20% | Visa-free destinations (`23–192` scale) + Bali entry rules & US ESTA (`$40.62`) | Henley Passport Index 2026 |

Covers **35 countries** representing **63.4% of world births** (UN WPP 2024).

## Deploy on Coolify (Recommended, Full Stack)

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

## Badge for your README

Every country has a static SVG badge in [`badges/`](badges/), generated from the same data as the site (`node scripts/build-badges.js`). CI fails if the committed badges are out of date. Embed yours without any server:

```markdown
[![DEV Lottery · Algeria](https://raw.githubusercontent.com/Smailancer/DEVLottery/main/badges/DZA.svg)](https://devlottery.workproof.one/?a=DZA)
```
