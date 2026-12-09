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

The four illustrative profiles retain the same volume, product complexity, voice, policy and knowledge assumptions used in the case: Willow & Thread (120,000 contacts), VoltEdge (90,000), Haven & Hearth (60,000), TrailForge (35,000). Total 305,000 all-support contacts/month; Willow & Thread represents 120,000 / 305,000 = 39.3%. Start discovery there because of volume and structured knowledge; no assumed automation rate or revenue forecast. Suggested architecture: reusable flagship model as starting point, brand-specific system prompts, separately scoped retrieval and access controls, evaluation sets and telemetry. Validate quality, latency, cost and handoff before scale. Owners and dates are proposed against the August reporting anchor. Decisions remain joint.

## Interaction and tradeoffs

Date sliders, presets, chart selectors, CSV upload and budget input affect selected metrics or scenario context. Fixed case narrative, proposed expansion and joint actions remain independent of filters. Brand and joint-owner filters affect only their tables. The static app needs no package dependencies or backend. Responsive layouts, readable chart labels and keyboard-accessible controls support review. No internal dashboard data is imported at runtime; only the synthetic CSV is shared.

## Screenshots and validation

Latest screenshot capture and full browser acceptance are pending. The hosted and standalone versions share the same customer-facing logic.