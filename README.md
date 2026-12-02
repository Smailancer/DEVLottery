<p align="center">
  <img src="assets/logo-readme.svg" alt="DEV Lottery" width="420">
</p>

<p align="center">
  <strong>Same code. Same hustle. Different starting line.</strong>
</p>

<p align="center">
  <a href="https://devlottery.workproof.one/?a=DZA">
    <img src="badges/DZA.svg" alt="DEV Lottery · Shipping from Hard Mode · DZA 33/100">
  </a>
</p>

<p align="center">
  <a href="https://devlottery.workproof.one/"><strong>Live Demo → devlottery.workproof.one</strong></a>
  &nbsp;·&nbsp;
  <a href="https://devlottery.workproof.one/escape">Payout Radar &amp; Reality</a>
  &nbsp;·&nbsp;
  <a href="https://devlottery.workproof.one/ships">Hard Mode Builders Wall</a>
</p>

<p align="center">
  <a href="https://devlottery.workproof.one/">
    <img src="assets/og-image.png" alt="DEV Lottery interactive 3D Starting Line Index preview" width="820">
  </a>
</p>

---

## Why DEV Lottery Exists

Most developer platforms, startup advice, and indie-hacker playbooks assume **Easy Mode** by default: instant Stripe onboarding, a local debit card that works on every cloud or AI provider, a `$20/mo` SaaS subscription that costs 30 minutes of work, and a passport that clears international conferences without a visa interview.

**86% of births across the 35 indexed countries do not start there.**

Two developers can write the exact same code and put in the exact same hours, yet face completely different odds simply because of where they were born:
- **Receiving payments (`EARN`):** Some countries open a Stripe account in 10 minutes; others rely on invite-only previews, Merchant of Record workarounds, or face complete restrictions.
- **Buying dev tools (`BUY`):** A standard `$20/mo` AI or hosting subscription costs **28 minutes** of average work in the United States, versus **12 to 71 hours** in emerging markets at real market exchange rates.
- **Moving freely (`MOVE`):** When builders are told to *"just leave"*, visa walls and currency-gap relocation runways make leaving itself an Easy Mode privilege.

**DEV Lottery** turns that invisible gap into transparent, verifiable data and gives builders outside Easy Mode a dedicated space to compare realities, share what actually works in their country, and showcase what they shipped anyway.

> Not affiliated with the U.S. Diversity Visa (DV) program. DEV Lottery is an independent data and developer community project and offers no visa or legal services.

---

## What You Can Do On DEV Lottery

### 1. Spin the 3D Birth Lottery & Starting Line Passport (`/`)
- **Birth-Weighted 3D Globe:** Spin a custom 60fps 3D orthographic globe with Natural Earth vector coastlines to respawn in a random country weighted by real **UN World Population Prospects 2024** birth odds.
- **Instant Passport Breakdown:** Inspect any of the 35 indexed countries across **EARN**, **BUY**, and **MOVE** with plain-language scores (`0–100`), color-coded difficulty tiers (`Easy`, `Normal`, `Hard`, `Nightmare`), and side-by-side comparisons.
- **Real Voices on the Birth Lottery:** Curated, source-verified perspectives from Warren Buffett, Bill Gates, Branko Milanović, and Naval Ravikant on luck, birthplace, and leverage.

### 2. Live Local Payout & Card Radar + Passport Reality (`/escape`)
- **Community Payout & Card Radar:** Check which payment rails and local cards actually work right now in each country (`Local Card for $20 Tools`, `Paddle`, `PayPal`, `Stripe / Paystack`, `Wise / Payoneer`, `Stripe Atlas`) and submit a 1-click live report to help other builders.
- **Why Builders Leave (Passport Reality):** Side-by-side live math showing how a passport shapes monthly tool costs (`4 × $20` full dev stack), visa-free travel, and why relocating requires years of local savings.
- **Shareable Split VS Card PNG:** Export a high-resolution comparison card comparing any two passports for X, LinkedIn, or blog posts.

### 3. Hard Mode Builders Wall & Live GitHub Badges (`/ships`)
- **Proof Without Stripe:** A dedicated wall for indie hackers and developers shipping products from Hard Mode and Nightmare tiers. Filter by difficulty tier or milestone (`Building`, `First User`, `First $1`, `$100+ MRR`, `Relocated`).
- **Practical Payout Recipes & Peer Replies:** Every listed builder can share the exact payout rail and card setup that worked for them, and peers can exchange working solutions in collapsible threads.
- **Embeddable Country SVG Badges:** Grab a live, dark-mode-ready SVG badge showing your country's difficulty tier and score for your GitHub profile or project README.

---

## How the Starting Line Score Works (0–100)

DEV Lottery covers **35 countries** representing **63.4% of global births** (UN WPP 2024). Every number is grounded in public data with no arbitrary multipliers:

| Indicator | Weight | What it measures | Source |
| :--- | :---: | :--- | :--- |
| **EARN** | **40%** | Global payout access: `100` = Direct Stripe, `75` = Restricted / local partner (Paystack or invite-only preview), `60` = PayPal receives, `30` = Paddle / Merchant of Record only, `0` = Sanctioned or no global rail | Stripe Global, Paddle, PayPal official docs |
| **BUY** | **40%** | Work hours required to buy **one `$20/month` core dev tool** (AI coding assistant, cloud seat, or hosting) using **real market FX** where parallel rates exist, log-scaled (`0.38h` best to `71h` worst) | World Bank GNI per capita ÷ 12, market FX |
| **MOVE** | **20%** | Passport mobility across **visa-free destinations** (`23–192` scale), plus entry rules and US ESTA (`$40.62`) | Henley Passport Index 2026 |

**Difficulty Tiers:**
- **Easy (`75–100`)**: Direct global payments, sub-hour tool costs, strong passport mobility.
- **Normal (`50–74`)**: Partial payment friction or moderate tool/visa costs.
- **Hard (`25–49`)**: Major payout hurdles, multi-hour tool costs, restricted travel.
- **Nightmare (`0–24`)**: Severe payment bans, extreme FX burden, heavy visa walls.

---

## Engineering Highlights

Built as a focused, high-craft full-stack product with an emphasis on speed, simplicity, and zero bloat:

- **Zero External Runtime Dependencies:** Pure Vanilla HTML, CSS, JavaScript, and Node.js (`node:http` + built-in `node:sqlite`), with zero frameworks and zero `npm` packages in production.
- **Custom 60fps 3D Canvas Globe:** Hand-built orthographic projection engine rendering Natural Earth vector coastlines, country polygons, great-circle flight arcs, drag-to-rotate inertia, and synchronized lottery spin physics.
- **Full Bilingual Support (`EN / AR`):** Seamless switching between English (`LTR`) and Arabic (`RTL`) with tailored typography (`Space Grotesk`, `IBM Plex Mono`, `Cairo`) and localized SEO metadata.
- **Dynamic Server-Side Social Previews:** Route-aware Open Graph and Twitter Cards that dynamically inject country scores and VS match stats (`/?a=DZA&b=USA`) directly into the HTML response.
- **Static & Live SVG Badges with CI Verification:** Country badges are generated directly from the single source of truth in `assets/core.js` and verified automatically in GitHub Actions.

---

## Add Your Country Badge to Your GitHub README

Every indexed country has a static, dark-mode-ready SVG badge in [`badges/`](badges/) that works without any external server:

```markdown
[![DEV Lottery · Algeria](https://raw.githubusercontent.com/Smailancer/DEVLottery/main/badges/DZA.svg)](https://devlottery.workproof.one/?a=DZA)
```

Replace `DZA` with your country's 3-letter ISO code (for example `IND`, `NGA`, `EGY`, `BRA`, `PAK`, `MAR`, `TUN`, `PHL`, `IDN`, `TUR`, `USA`, `DEU`, `SGP`, `ARE`).
