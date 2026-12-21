# Deliverable 2 — Customer dashboard design

## Audience and purpose

Northstar VP of Customer Experience and VP of Engineering. Demonstrate reported business outcomes, explain operational performance transparently and agree next steps. Shared outcome banner and twelve KPIs precede six insights and six selectable trend charts per executive perspective. Shared risks, expansion sequence, pilot steps and joint actions support an executive review. The independent customer source and standalone file omit internal commercial judgments, stakeholder sentiment, competitive details, renewal assessments, provider economics and internal expansion scores.

## Measurements

| Metric | Calculation / interpretation |
|---|---|
| Reported 70% / 35% / +12 points | Original case narrative, not measured pre/post improvements from the CSV |
| Requests, tokens, tickets, inference spend | Sum selected daily values |
| Automation | 100 × summed automated Tier-1 tickets / summed Tier-1 tickets |
| Error rate | Request-weighted mean, assuming daily requests are the denominator |
| Availability, P50/P95, handle time, CSAT, grounding, evaluation pass, escalation | Arithmetic means of daily values, no sample-level denominators |
| Unit spend | Inference spend / requests × 1,000 |
| Trend movement | First vs last nonoverlapping windows, up to seven days each; relative changes for quantities, point differences for rates and CSAT |
| Monthly spend pace | Average selected daily spend × 30 |
| Budget context | Optional proposed budget input; pace / budget × 100, headroom = budget − pace |

Thirty-one records cover August 1–31, 2026. The source reports operational observations August 9, 21 and 24. The application does not infer root causes beyond those notes. Latency daily means are not pooled percentiles. No approved budget, contractual SLA, baseline handle time or CSAT survey count is supplied. Budget input is deliberately blank by default.

## Expansion and joint execution

The four illustrative profiles retain the same volume, product complexity, voice, policy and knowledge assumptions used in the case: Willow & Thread (120,000 contacts), VoltEdge (90,000), Haven & Hearth (60,000), TrailForge (35,000). Total 305,000 all-support contacts/month; Willow & Thread represents 120,000 / 305,000 = 39.3%. If Northstar wishes to explore a shared foundation and the value case supports proceeding, consider Willow & Thread for pilot discovery because of volume and structured knowledge; no assumed automation rate or revenue forecast. Suggested architecture: reusable flagship model as starting point, brand-specific system prompts, separately scoped retrieval and access controls, evaluation sets and telemetry. Validate quality, latency, cost and handoff before scale. Owners and dates are proposed against the August reporting anchor. Decisions remain joint.

## Joint TCO and tool rationalization assessment

A like-for-like four-additional-brand comparison, independent deployments versus shared foundation. All figures are editable hypothetical monthly USD costs; none represents verified Northstar expenses. Existing brand service desks remain in place. Retain brand-specific prompts, data access, retrieval, evaluation and controls. Consolidate only overlapping AI tooling, integration patterns, evaluation infrastructure and monitoring after validation.

| Monthly modeled category | Independent | Shared |
|---|---:|---:|
| Overlapping AI tooling | $1,600 | $1,200 |
| Integration and catalog upkeep | $2,400 | $1,600 |
| Evaluation and governance | $2,000 | $1,400 |
| Monitoring and operations | $1,200 | $800 |
| Equal inference allowance (not a forecast) | $2,500 | $2,500 |
| Total | $9,700 | $7,500 |

Monthly savings = independent minus shared = $2,200 (22.7% of independent). Annual recurring savings = $26,400. Assumed one-time shared transition cost = $8,000; first-year net savings = $18,400 (15.8% of independent annual cost); simple payback = 3.6 months. No discount, workforce savings, actual contract costs or overlapping savings are assumed. This is modeled scope, not comprehensive actual TCO; unfavorable assumptions may reverse savings. Compare actual tools, costs, coverage, contract constraints, isolation, quality and latency together before Northstar decides whether to proceed. No sales commitment or mandated expansion.

## Interaction and tradeoffs

Date sliders, presets, chart selectors, CSV upload and budget input affect selected metrics or scenario context. Editable TCO inputs update both executive insights and the shared cost comparison; they are independent of reporting dates. Fixed case narrative, proposed expansion and joint actions remain independent of filters. Brand and joint-owner filters affect only their tables. The static app needs no package dependencies or backend. Responsive layouts, readable chart labels and keyboard-accessible controls support review. No internal dashboard data is imported at runtime; only the synthetic CSV is shared.

## Screenshots and validation

Latest screenshot capture and full browser acceptance are pending. The hosted and standalone versions share the same customer-facing logic.

## Token usage and efficiency (selected reporting period)

- Total, input and output tokens: sum their original CSV columns; input/output mix = input or output ÷ (input + output). Average input, output and total tokens per request use summed tokens ÷ summed requests.
- Blended effective cost per million tokens = summed inference spend ÷ summed reported total tokens × 1,000,000. This is not contracted input/output pricing; token share does not equal spend share.
- Token, request and spend trends compare equal first and last nonoverlapping windows of up to seven reporting days. Tokens/request trend compares ratios of window totals. A zero comparison baseline or fewer than two selected days gives N/A.
- High input share suggests investigating prompt instructions, RAG retrieval relevance, repeated context and history. It does not prove waste; test prompt changes and retain required brand policy, safety and grounding. Prompt caching may lower billed work/latency if supported but does not itself reduce input token count.
- The 10% and 20% input-reduction examples are illustrative experiments, not measured outcomes: saved tokens = input × reduction, total reduction % = saved ÷ total × 100, new tokens/request = (total − saved) ÷ requests. Assume unchanged request count and output length; quality must be verified. No dollar savings estimate without actual input/output pricing and cache billing. The supplied data has no prompt-component or per-intent breakdown.
- All token widgets respond to date selection and alternate CSV uploads. Token metrics are added for diagnosis and do not change the existing operational scoring or reported business outcomes.

## Escalations and human handoff (selected reporting period)

- Reported escalation rate = arithmetic mean of the daily `escalation_rate_pct` values. The supplied dataset does not contain actual escalation counts, reason codes, or the denominator used to calculate daily escalation rates.
- **Illustrative estimated count only:** assume the escalation rate applies to Tier-1 tickets. Estimated escalation count = sum over selected rows of daily Tier-1 tickets × daily escalation rate / 100. Estimated ticket-weighted rate = estimated count ÷ total Tier-1 tickets × 100. Example Aug 1: 4,371 × 14.6% = approximately 638 escalations. This is a hypothetical workload estimate, not actual observed handoffs; not all nonautomated tickets are escalations.
- Original full month: 12.85% mean daily escalation rate; estimated 18,383 escalations from 143,430 Tier-1 tickets (assumed denominator). First vs last seven days: 14.20% vs 11.50% (−2.70 percentage points). Changing ticket volume matters: illustrative counts are about 4,471 vs 3,900, or −12.8%, while Tier-1 volume grew 7.7%.
- Compare nonoverlapping first/last groups of up to seven selected reporting days; percentage-point change = last mean rate − first mean rate; relative estimated count change = (last estimated count − first estimated count) / first estimated count × 100. No comparison when fewer than two days; N/A for a zero count baseline.
- Investigate avoidable handoffs by intent and reason code; retain safe handoff for exceptions, uncertainty, policy requirements and customer requests. Validate true escalation counts and eligible interaction denominator, grounding/evaluation, CSAT, repeat contacts and post-handoff outcomes. No claim of staffing or cost savings or causality from the rate alone.
- All escalation metrics and charts update with reporting-period filters and alternate CSVs. The five-dimensional operational health score and reported business outcomes are unchanged.

## Lifecycle, evaluation and expansion decisions

The proposed roadmap and evaluation plan are planning sections, independent of the selected CSV reporting dates and alternative uploads. No new observed metrics, changes to aggregation, actual commitments, thresholds or operational health score calculations are introduced. Month six is a joint value checkpoint with a validated next-quarter plan. Sample representative conversations and targeted escalations/edge cases; hold out evaluation cases from training, preserve model/prompt/retrieval/evaluator versions and compare like-for-like. Starting pilot sample sizes (200 curated cases and 500 eligible conversations over at least two weeks) are proposed; agree coverage and extend if inconclusive. A zero-observed-critical-failure release gate does not guarantee absence of failures.
The customer view presents joint evidence, safe release gates, agreed owners and conditional brand selection; it avoids internal scoring, commercial and competitive judgments. Funnel and cost per successful resolution are proposed measures, not present in the CSV.

The proposed numerical pilot gates match the EBR (slide 8). The deployment strategist coordinates the ongoing account plan; customer-approved service, business and budget objectives supersede illustrative targets.
