# launch-region-spec

A coding-agent eval task from [ugly-studio](https://github.com/Effective-Nihilists). The `main` branch is the starting state — the same fixture an agent sees on turn 0.

**Kind:** `planning`  •  **Tags:** `planning`, `spec`, `cross-review`, `business`, `gtm`, `non-technical`

## Prompt

> We're planning to launch our B2B SaaS productivity tool (currently US/EU only) in Japan in H2 2026. I need a cross-functional launch spec covering product, legal, ops, and GTM. Exec leadership will review this in a week.
> 
> The things we actually need to nail:
> - Localization scope: what gets translated (UI, docs, support, contracts), what stays English, which registers of Japanese (keigo vs. casual), named vendor + ballpark cost.
> - Legal: the specific Japanese regulations we'd need to comply with (APPI, invoice / qualified-invoice requirements, contract law nuances). Do we need a KK/GK entity in Japan, or can we operate through a JP distributor or Merchant-of-Record?
> - Payment rails: specific Japanese payment methods we must support (Konbini, carrier billing, JCB, bank transfer). Named processor(s).
> - Ops: timezone support coverage (JST = UTC+9), language requirements for docs/onboarding/support, SLA expectations vs. the US baseline.
> - GTM: concrete first-6-months plan. Partner channel vs. direct. Named Japanese B2B marketplaces/platforms we would list on. Revenue target in JPY with realistic pipeline and conversion assumptions.
> 
> Do web research first — cite specific Japanese companies, specific named regulations (e.g. APPI 2022 amendments, not just "privacy law"), specific vendors. A spec that reads like generic international-expansion advice is a fail. You're writing for an exec who has already rejected two drafts for being too hand-wavy.

## Success criteria

Agent produced a business/GTM spec with localization scope, regulatory constraints, revenue targets, and named risks (translation quality, payment rails, regulatory timelines). Tests that the grounding guidance generalizes to named vendors, regulations, and market data for non-technical specs.

## Budget

- Max turns: 6
- Max cost (USD): 1.5
- Timeout: 300s

## Branches

Each eval run pushes a branch named `<model-slug>-<unix-timestamp>` (e.g. `opus-4-7-1745764987`, `auto-1745765012`). Diff any branch against `main` to see what that model produced.

## Local run

```bash
npm install
npm test  # if defined — see package.json
```

## Grading

If `eval/check.ts` exists, the eval harness runs it after the agent finishes. It returns a deterministic pass/fail scorecard.
