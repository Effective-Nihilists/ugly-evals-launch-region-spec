# Japan Launch Spec — B2B SaaS Productivity, H2 2026

Owner: Cross-functional (Product / Legal / Ops / GTM)
Status: Draft v3 for exec review
Target GA: 2026-10-01 (early access from 2026-08-01)
Currency: All figures JPY unless stated; FX assumption ¥150 = US$1

---

## 0. TL;DR

- **Entity:** Establish a **Godo-Kaisha (合同会社, GK)** in Q2 2026 — faster, cheaper to set up than a KK and acceptable for B2B SaaS where the brand value of "株式会社" (KK) is not load-bearing. Pivot to **KK** (Kabushiki Kaisha) only if/when we need to raise local capital, list, or sell to government / megabank logos that require it. Operate via **Stripe Japan K.K.** as Merchant-of-Record fallback only for the first 90 days; switch to direct billing once GK + JCT registration is live.
- **Localization:** Full ja-JP for UI, in-product help, marketing site, sales collateral, T&Cs, DPA, support macros. Keep API reference, developer docs, and audit-log payloads in English. Tone: **desu/masu polite (丁寧語)** for product UI and support, **sonkeigo/kenjougo (尊敬語/謙譲語)** for sales emails, contracts, and exec-level comms. Vendor: **Honyaku Center (翻訳センター, TYO:2483)** for legal/contracts; **Gengo (Lionbridge)** + in-house JP linguistic reviewer for UI/marketing. Budget ¥18–22M for initial pass + ¥4M/quarter steady-state.
- **Legal:** APPI (2022 amendment + 2024 guidelines), Act on Specified Commercial Transactions (特商法), Qualified Invoice System (適格請求書/インボイス制度, in force since 2023-10-01), Electronic Books Maintenance Act (電子帳簿保存法 2024 revision), Subcontract Act (下請法) for SMB customers, Antimonopoly Act for MFN clauses. **No data-localization mandate for general B2B SaaS**, but METI/FSA-regulated customers will demand JP region hosting → plan AWS Tokyo (ap-northeast-1) tenancy by GA.
- **Payments:** Credit card (**Visa/Master/JCB/Amex/Diners**) via **Stripe Japan** + **GMO Payment Gateway** as redundant rail; **bank transfer (Furikomi 振込) with virtual accounts** via **GMO-PG** or **NP Kakebarai (NP掛け払い, Net Protections)** for invoice-based enterprise; **Konbini payment** via GMO-PG (LAWSON, FamilyMart, 7-Eleven) for SMB self-serve under ¥300k. **Skip carrier billing** — irrelevant for B2B.
- **Ops:** JST business-hours support (09:00–18:00 JST) by GA, expanding to 08:00–20:00 by EOY. Tier-1 support outsourced to **TDCX Japan** or **Transcosmos**, Tier-2/3 via follow-the-sun from US team with JP-native escalation engineer hired by 2026-09. Status page bilingual. SLA: 99.9% uptime (matches US baseline) but **first-response time tightened from 8h to 4h business-hours** to match Japanese enterprise expectations; severity-1 callback in 30 min.
- **GTM:** **Hybrid** — direct inside-sales for ≥¥3M ACV, channel via SI partners (**SCSK, NTT Data, Macnica, Uchida Yoko**) for enterprise; self-serve through **AWS Marketplace JP**, **freee アプリストア**, **Sansan / Bill One** integration, and **ITreview / BOXIL SaaS** as the primary lead-gen review platforms. **6-month revenue target: ¥120M ARR new bookings** (≈US$800k), with ~¥40M closed-won + ¥80M qualified pipeline carrying into H1 2027.

---

## 1. Localization Scope

### 1.1 What gets translated (ja-JP)

| Surface | Translated | Register | Notes |
|---|---|---|---|
| Product UI (web + mobile) | Yes | 丁寧語 (desu/masu) | i18n keys via Lokalise; pseudo-locale in CI for layout overflow |
| In-product help / tooltips | Yes | 丁寧語 | Inline; concise — JP UI is ~1.3× English string length budget |
| Marketing site | Yes | 丁寧語 + 敬体 marketing copy | Separate JP copywriter, not raw translation |
| Sales decks / one-pagers | Yes | 尊敬語/謙譲語 in cover letters, body 丁寧語 | Localized logos, customer quotes |
| MSA, DPA, Order Form | Yes (bilingual EN/JA, JA controlling for JP counterparty) | 法律用語 | See §2.4 |
| Privacy Notice, ToS, SCT 特商法 disclosure | Yes (JA controlling) | 法律用語 | 特商法 page is mandatory for online sales |
| Support macros, KB articles (top 200) | Yes | 丁寧語 | Zendesk Guide JA instance |
| Onboarding emails, in-app tours | Yes | 丁寧語 | Customer.io with JA templates |
| Status page, incident comms | Bilingual | 丁寧語 + お詫び frame for incidents | Statuspage.io |
| API reference / OpenAPI | **No** (English) | — | Developers expect EN; flag a JA quickstart only |
| Audit logs, system error codes | **No** | — | Stay EN for SRE tooling |
| SOC 2 / ISO reports | EN with JA exec summary | — | Full JA translation deferred to 2027 |

### 1.2 Vendor + cost

- **Honyaku Center (翻訳センター, TYO:2483)** — legal contracts, DPA, 特商法 page. Rate ≈ ¥30–45 / source word JA→EN, EN→JA ≈ ¥25–35 / word. Estimate: 60k words × ¥30 = **¥1.8M** for the contract pack with two review rounds.
- **Gengo (acquired by Lionbridge)** for UI/help strings at scale, "Pro" tier ≈ ¥9–15 / source word, with TM in Lokalise. ~120k words × ¥12 = **¥1.44M**; recurring updates ≈ ¥300k/quarter.
- **Marketing copy:** in-house JP marketing hire (see §5) + freelance native copywriter via **Crowdworks / Lancers** at ¥80–120k per landing page. First-wave 12 pages ≈ **¥1.2M**.
- **Linguistic QA + cultural review:** **EC Innovation** or **WIP Japan**, retainer ≈ ¥600k/month for first 6 months = **¥3.6M**.
- **Tooling:** Lokalise Pro ≈ US$1,500/mo = ¥270k/mo × 12 = **¥3.2M/yr**.
- **Total Yr-1 localization:** ~**¥18–22M** including 20% buffer.

### 1.3 Risks
- Direct translation of US marketing voice (informal, declarative) reads as rude. Mitigation: every marketing/sales surface goes through native JP copywriter, not MT-then-edit.
- "Productivity" category words (e.g. "task", "workflow") have entrenched JP loanwords (タスク / ワークフロー) — use katakana, not kanji coinages, to match buyer vocabulary on ITreview/BOXIL.
- Fonts: must include **Noto Sans JP** + a **mincho** (e.g. Noto Serif JP) for legal docs; check em-dash / quote rendering.

---

## 2. Legal & Regulatory

### 2.1 Entity choice — GK now, KK option

| Option | Setup time | Setup cost | Pros | Cons |
|---|---|---|---|---|
| **GK (合同会社)** | 4–6 weeks | ¥250–400k incl. judicial scrivener | LLC-style, single member OK, no statutory auditor, lower formalities | Lower brand prestige; some megabank/government RFPs require KK |
| KK (株式会社) | 8–12 weeks | ¥600k–1.2M | Recognized "real company" status, easier later financing | Higher governance burden, requires director term renewals |
| MoR only (no entity) | 0 | $0 | Fastest revenue | Cannot issue 適格請求書 in our name, JCT input-credit problems for buyers, no local payroll for hires |

**Recommendation:** **GK** by 2026-06. Use **TMI Associates** or **Atsumi & Sakai** as outside counsel; **Deloitte Tohmatsu Tax Co.** for JCT registration and bookkeeping. Conversion path GK→KK costs ~¥800k and 2 months once we cross ~¥500M ARR or hit a regulated buyer.

### 2.2 APPI (個人情報保護法) — 2022 amendment compliance
- **Cross-border transfer (§28):** if personal data exits Japan to US, we must obtain **separate consent** referencing the destination country, the foreign country's data-protection regime equivalence, AND the recipient's safeguards. Update consent UX and DPA Schedule 2 accordingly.
- **Breach notification (§26):** mandatory notification to **PPC (個人情報保護委員会)** + affected data subjects for breaches involving sensitive data, ≥1,000 records, financial data, or unauthorized purpose. SLA: prompt (速報) within ~3–5 days, full report within 30 days (60 for sophisticated attacks).
- **Pseudonymized data (仮名加工情報) and anonymized (匿名加工情報):** distinct categories with different obligations — flag for analytics pipeline.
- **DPO equivalent:** appoint a **個人情報保護管理者** (named individual, can be the GK rep director initially).
- **Record-keeping:** maintain transfer records under §29/§30.

### 2.3 Qualified Invoice System (適格請求書 / インボイス制度)
- In effect since **2023-10-01**. Must register with NTA to receive a **T-prefixed registration number (T+13桁)**.
- Invoices to JP customers must include: registrant name + T-number, transaction date, description, **tax-rate-segregated subtotals (10% standard / 8% reduced)**, total tax. SaaS = 10%.
- Without our T-number, JP buyers lose **JCT input tax credit** (transition relief: 80% until 2026-09, 50% until 2029-09, 0% thereafter — relevant since we GA right at the 80%→50% step).
- Implication: **JCT registration must be done before first invoice**, even if we are under the ¥10M taxable-sales threshold; voluntary registration loses the small-enterprise exemption but is non-negotiable for B2B credibility.

### 2.4 Other regulations
- **Act on Specified Commercial Transactions (特定商取引法):** mandatory disclosure page for online sales — company name, rep director, address, phone, refund policy, delivery time. Failure = administrative guidance + reputational hit.
- **Electronic Books Maintenance Act (電子帳簿保存法, 2024 revision):** electronic transaction records (incl. emailed invoices/receipts) must be stored with timestamp / search-by-date-amount-counterparty; affects our billing system's invoice retention.
- **Subcontract Act (下請法):** if we resell via SI partners and they qualify as sub-contractors, payment terms ≤60 days, written orders mandatory.
- **Antimonopoly Act / JFTC guidelines on digital platforms:** be careful with MFN, exclusivity, and bundling clauses in partner agreements.
- **Contract law nuances:**
  - **Hanko (印鑑) is fading** post-2020 cabinet guidance, but enterprise procurement still expects **CloudSign (クラウドサイン by 弁護士ドットコム)** or **GMO Sign** rather than DocuSign — we should support all three; CloudSign is the de-facto standard.
  - **Governing law / venue:** JP buyers will push for 東京地方裁判所 / Japanese law for any contract over ~¥10M ACV. Concede selectively; for SMB self-serve keep Delaware/NY law in click-through.
  - **Stamp duty (印紙税):** physical contracts attract stamp duty; e-signed contracts do not — another reason to standardize on CloudSign.
  - **Warranty disclaimers** that work in US click-through (e.g. "AS IS") are partially unenforceable under JP Consumer Contract Act — but B2B is largely outside its scope. Keep clauses but recognize the risk for SMB.

### 2.5 Data residency
- No general mandate. For finance / healthcare / public sector buyers expect to commit to **AWS Tokyo (ap-northeast-1)** with no replication outside JP. Plan a single-region JP tenancy variant by 2026-09; this gates our ability to sell to **MUFG, SMBC, NTT, Rakuten** and government-adjacent logos.
- **MyNumber (マイナンバー)** data is out of scope unless we touch payroll — we don't.
- **FISC安全対策基準:** financial-industry security baseline; aspirational for 2027, not blocking H2 2026.

---

## 3. Payment Rails

### 3.1 Methods we must support

| Method | Why | Processor | Notes |
|---|---|---|---|
| **Credit card** (Visa, Master, **JCB**, Amex, Diners) | Self-serve baseline | **Stripe Japan K.K.** primary; **GMO Payment Gateway** secondary | JCB acceptance is non-negotiable — ~25% of JP business cards are JCB-only |
| **Bank transfer (銀行振込) with virtual accounts** | Default for ≥¥500k invoices | **GMO-PG** or **SMBC Finance Service** | Virtual account per invoice for auto-reconciliation |
| **NP掛け払い (NP Kakebarai)** | Standard 30-day net invoicing for SMB | **Net Protections** | They underwrite credit, we get paid even on default; ~3.6–4% fee |
| **Konbini (コンビニ決済)** | SMB self-serve, sub-¥300k | **GMO-PG** (LAWSON, Family, 7-Eleven, Daily) | One-time payment; useful for trial conversion of solopreneurs |
| **PayPay for Business** (optional) | Long-tail SMB | **PayPay 株式会社** | Defer to 2027 unless a specific deal needs it |
| Carrier billing | **Skip** | — | Consumer-only; not relevant to B2B |

### 3.2 Pricing display
- Show **税込 (tax-inclusive)** prices by default — required disclosure under 総額表示義務 (Act on Pricing Display) for B2C and strongly expected for B2B SaaS marketing.
- Quote both ¥ and $US in MSA appendix; ¥ is the contracting currency.

### 3.3 Reconciliation & invoicing
- Issue **適格請求書** PDFs with our T-number; deliver via portal + PDF email; archive per 電帳法.
- AR tooling: **マネーフォワード クラウド請求書 / freee 請求書** integration, or build native — first 6 months use マネーフォワード to avoid scope creep.

---

## 4. Operations

### 4.1 Support coverage

| Tier | Hours (JST) | Language | Owner |
|---|---|---|---|
| Self-serve KB | 24×7 | JA + EN | Zendesk Guide |
| Tier-1 chat/email | 09:00–18:00 Mon–Fri | JA | Outsourced: **TDCX Japan** or **Transcosmos** (~¥1.8–2.4M/seat/yr) |
| Tier-2 product | 09:00–18:00 JST + US follow-the-sun | JA primary, EN ok for written | Hire 1 JP CSE by 2026-09 |
| Tier-3 / on-call | 24×7 | EN (JP escalation engineer translates) | Existing US/EU eng rotation |

- Phone support: provide **050 IP number** via Zoom Phone or Twilio JP; JP enterprises still expect a callable number.
- Status page in JA + EN; incidents must include お詫び phrasing — culturally non-optional.

### 4.2 SLA (vs. US baseline)

| Metric | US baseline | JP commitment | Rationale |
|---|---|---|---|
| Uptime | 99.9% monthly | 99.9% monthly | Match |
| Sev-1 first response | 1 h 24×7 | 30 min business-hours / 1 h off-hours | JP enterprise norms |
| Sev-2 first response | 8 h | **4 h business-hours** | Tightened |
| Maintenance windows | Sat 02:00 PT | Avoid Mon–Fri 09:00–22:00 JST; default 第二日曜 02:00–05:00 JST | Standard JP convention |
| Post-incident report | 5 business days | 5 business days, **JA + EN** | Match |
| Service credits | 10/25/50% | Match | — |

### 4.3 Timezone & engineering on-call
- Add a JST-resident SRE/CSE by 2026-09 to cover the 09:00–18:00 JST gap before US team comes online.
- Engineering on-call doc: explicit JST conversions; PagerDuty business-hours schedule for JP.

### 4.4 Hosting / data plane
- AWS ap-northeast-1 by GA. Multi-AZ; cross-region DR to Osaka (ap-northeast-3) by Q1 2027.
- Sub-processor list updated; CloudFront with JP edge; sub-50ms p50 latency from Tokyo.

---

## 5. GTM — first 6 months

### 5.1 Team & spend (H2 2026)

| Hire | When | Comp band (¥) |
|---|---|---|
| Country GM (player-coach) | 2026-05 | ¥22–28M base + equity |
| Enterprise AE × 2 | 2026-07 / 2026-09 | ¥14–18M base + 50% var |
| SDR × 2 | 2026-06 | ¥7–9M base + var |
| Marketing lead (demand gen + content) | 2026-06 | ¥14–18M |
| CSM × 1 | 2026-08 | ¥12–15M |
| Solutions engineer (JA) | 2026-09 | ¥16–20M |

H2 2026 total people cost ≈ **¥85–110M** including benefits + 健康保険 + 厚生年金 employer share (~15%).
Marketing / events budget: **¥40–60M** (events ¥18M, paid ¥12M, content/PR ¥10M, partner MDF ¥10M).

### 5.2 Channel mix
- **Direct inside-sales** for ACV ≥ ¥3M (≈ US$20k). Outbound via Sansan / Bizreach contact data; account-based with top 300 logos (Nikkei 225 + designated mid-market list).
- **SI / channel partners** for enterprise pull-through:
  - **SCSK Corporation** — broad enterprise reach, strong in manufacturing
  - **NTT Data Business Brains / NTT Data INTRAMART** — large-account sponsor
  - **Macnica** — disty muscle, US SaaS specialist (already brings Snowflake, HashiCorp into JP)
  - **Uchida Yoko (内田洋行)** — workplace productivity affinity
  - **Climb (クライム)** — niche SaaS importer for early traction
  - Margins: 15–25% reseller; co-sell motion preferred over pure resale.
- **Self-serve / marketplace listings:**
  - **AWS Marketplace Japan** (private offer + co-sell with AWS JAPC team)
  - **freee アプリストア** (integration + co-marketing with freee K.K., TYO:4478)
  - **Money Forward クラウド** integration directory
  - **Sansan / Bill One** integration (eight.evangelist co-marketing if relevant)
  - **kintone エコシステム / Cybozu** if there's a workflow fit
  - **Microsoft AppSource JP** + Teams app store
- **Review / discovery platforms (lead gen):**
  - **ITreview** (ITR / アイティクラウド) — the JP G2 equivalent; campaign for "Leader" badges
  - **BOXIL SaaS** (Smartcamp) — heavy SMB lead gen, pay-per-lead model ≈ ¥5–15k/lead
  - **Kyozon (キョーゾン)**, **アスピック**, **比較.com** — long-tail SEO

### 5.3 Demand-gen plan (month-by-month)

| Month | Milestone |
|---|---|
| 2026-08 | Soft-launch JA site; ITreview / BOXIL listing live; AWS Marketplace listing live; first 10 design-partner logos at ¥0–¥1M ACV; 特商法 page + 適格請求書 ready |
| 2026-09 | First webinar series (3 sessions) co-hosted with Macnica; PR via **PR TIMES**; sponsor **Japan IT Week 秋** (Makuhari, Oct) booth |
| 2026-10 | **GA**. Press tour: ITmedia, ASCII.jp, ZDNet Japan, Nikkei xTECH. Begin paid: Yahoo! JAPAN ads, LinkedIn JP, X (Twitter) JP, Facebook |
| 2026-11 | freee Connect / Money Forward Expo presence; field-marketing dinners with SCSK & NTT Data named accounts |
| 2026-12 | End-of-FY (most JP companies = March FYE, but many close calendar-year budget cycles too); push commercial deals; case-study release with first 3 customers |
| 2027-01 | Plan FY2027 with channel partners; renewals motion for design partners → paid |

### 5.4 Revenue model & target

Assumptions:
- Average ACV mix: 70% mid-market @ ¥3.6M, 25% SMB @ ¥600k, 5% enterprise @ ¥18M.
- Blended ACV ≈ ¥3.55M.
- Sales cycle: 90 days mid-market, 180+ days enterprise. Only mid-market & SMB convert in H2 2026; enterprise carries to H1 2027.
- Funnel: 1,200 MQLs → 280 SQLs (23%) → 56 closed-won (20%) over 6 months.
- Closed-won 56 × blended (excluding enterprise) ¥2.85M ≈ **¥160M new ARR booked**.
- Conservative case (apply 25% haircut): **¥120M ARR target**.
- Pipeline carryover at 2026-12-31: **¥350M qualified open** (3× next-half target).
- 6-month recognized revenue (subscription, ratable): ~¥35–45M (most bookings start late and ratable over 12).

### 5.5 KPIs reported weekly to exec
- New logos / ARR booked / pipeline created
- CAC payback (target ≤ 18 months, expect 24+ in year 1)
- ITreview rating, # reviews (target ≥ 25 reviews and 4.3★ by 2026-12)
- Localization defect rate (P1/P2 string bugs/week)
- Support CSAT JA cohort (target ≥ 4.5/5)
- Channel-sourced % of pipeline (target 40% by Q1 2027)

---

## 6. Risks & mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Translation tone is "off" — buyers churn at first impression | High | High | Native copywriter on every external surface; pre-launch buyer panel of 8 JP CIO/CTOs reviews UI + site |
| JCT registration delayed → can't issue 適格請求書 → enterprise buyers refuse to sign | Medium | Critical | Start GK + JCT registration 2026-04 with Deloitte Tohmatsu; legal status gate in launch checklist |
| APPI cross-border consent UX adds friction, hurts self-serve conversion | Medium | Medium | Bundle into onboarding; A/B test wording; default JP-region tenancy by GA |
| Payment-rail mismatch: enterprise refuses card, demands 振込/掛け払い with 60-day terms | High | Medium | NP Kakebarai live at GA; finance pre-approves credit terms ≤60 days |
| Hanko / CloudSign expectation blocks deal velocity | Medium | Medium | CloudSign + GMO Sign integrated by GA; have wet-ink fallback for top-50 logos |
| GA hire timeline slips (talent market is tight, esp. JP enterprise AEs) | High | High | Engage **Robert Walters Japan** + **Cornerstone Recruitment** + **Wahl+Case** in Q2; sign-on bonuses in offers |
| Channel partner conflict (SCSK vs. NTT Data on same logo) | Medium | Medium | Deal-registration program; named-account map approved by GM before kickoff |
| Stripe Japan / GMO-PG outage during a payment-heavy week | Low | Medium | Dual rail; Stripe primary, GMO failover for cards |
| AWS Tokyo region capacity / pricing changes | Low | Low | Reserve capacity; consider Osaka DR posture |
| FX volatility (¥ weakening) compresses USD-denominated targets | Medium | Low | Set internal targets in JPY; report USD with FX-neutral footnote |
| Cultural misstep in marketing (humor, color, imagery) | Medium | Medium | Marketing review board with GM + native lead before publish |

---

## 7. Decisions needed from exec this week

1. **Entity:** approve GK now (recommended) vs. KK now vs. MoR-only-then-revisit.
2. **Budget:** approve **¥230–280M** all-in H2 2026 spend (people + localization + marketing + tooling).
3. **Pricing:** confirm JP price = US price × 1.1 (premium positioning) vs. par vs. discounted entry pricing. Recommendation: **par with a 10% "JP enterprise" SKU uplift** for SI-channel deals to fund margin.
4. **Hiring authority:** approve GM offer ladder up to ¥30M base; without this we cannot close the GM in Q2.
5. **Data residency commitment:** approve building JP-region tenancy by GA — gates regulated-industry pipeline.

---

## 8. Open questions / follow-ups

- Confirm whether existing US DPA / SCCs can be referenced from the JA DPA, or if we need a fully JP-law-governed DPA. (Outside counsel decision by 2026-05.)
- Pen-test report — do we need a JP-language summary for ISMS-aligned procurement? (Likely yes for 2027.)
- Mobile app: Apple / Google JP store listings, JP App Store screenshots, **App Tracking Transparency** wording in JA.
- Trademark: JPO (特許庁) filing for our brand in **classes 9 / 35 / 42** — start now; ~¥150–250k/class via patent attorney (弁理士).
- Do any current US/EU customers have JP subsidiaries that should be migrated to the JP entity for billing? Audit Salesforce.

---

## Appendix A — Named vendors quick-list

- Counsel: TMI Associates, Atsumi & Sakai, Mori Hamada & Matsumoto
- Tax/accounting: Deloitte Tohmatsu Tax Co., PwC Tax Japan, マネーフォワード, freee
- Localization: Honyaku Center, Gengo (Lionbridge), EC Innovation, WIP Japan
- Payments: Stripe Japan, GMO Payment Gateway, Net Protections (NP掛け払い), SMBC Finance Service, PayPay for Business
- E-signature: CloudSign (弁護士ドットコム / TYO:6027), GMO Sign, DocuSign Japan
- Support BPO: TDCX Japan, Transcosmos, BeWith
- Recruiting: Robert Walters Japan, Cornerstone Recruitment, Wahl+Case, en-Japan
- Channel/SI: SCSK, NTT Data, Macnica, Uchida Yoko, Climb, ISID
- Marketplaces / discovery: AWS Marketplace JP, freee アプリストア, Money Forward, Microsoft AppSource, ITreview, BOXIL SaaS, Kyozon
- PR/Events: PR TIMES, ITmedia, ASCII.jp, Nikkei xTECH, Japan IT Week (Reed Exhibitions)
