# Internal QBR design — Deliverable 1

Audience: Fireworks account management, engineering and leadership. One shared account summary and three selectable persona views each provide six actionable insights. The shared register contains the top three risks, four-brand expansion pipeline, dependencies, decisions and owners/dates. Each persona has six metric charts with metric selectors. Controls are keyboard-accessible HTML inputs. Line charts reveal temporal drift and operational notes; cards communicate selected-period summaries; tables support accountability and pipeline comparison. The full-month reporting anchor is August 31, 2026. Dates in the proposed action plan are scenario dates, not real commitments.

## Operational health methodology

Weighted average of five dimensions (0–100), with each input linearly normalized between zero-score and full-score thresholds and clipped to 0–100. Lower-is-better metrics reverse direction. Reliability and quality are the mean of two equally weighted normalized inputs. Healthy >=80, watch >=60 and <80, at risk <60. All thresholds are illustrative planning targets, not SLAs or historical benchmarks.

| Dimension | Weight | Zero score | Full score |
|---|---:|---|---|
| Adoption | 20% | 50% automation | 70% automation |
| Cost efficiency | 15% | $2.50/1k requests | $1.50/1k requests |
| Reliability | 25% | 99.5% availability; 2% errors | 99.9% availability; 0.5% errors |
| Latency | 20% | 2500 ms mean daily P95 | 1500 ms mean daily P95 |
| Quality | 20% | 85% grounding; 85% evaluation pass | 97% grounding; 95% evaluation pass |

Operational proxy only: budget, stakeholder coverage, contract, renewal, competition and costs/margin are unknown, not scored or imputed. This avoids false precision.

## Metric definitions

Sum request, token, ticket and spend counts. Automation = summed automated Tier-1 tickets / summed Tier-1 tickets. Cost per 1k requests = spend / requests x 1000. Error rates weighted by requests, assuming requests are the daily denominator. Availability, P50/P95, grounding, evaluation pass, escalation, AHT and CSAT use arithmetic daily means because underlying distributions or denominators are unavailable. Trend comparison = first vs last nonoverlapping groups of up to seven days. Chart points show daily metrics; daily automation is recomputed from counts. Notes are not a full incident log. Business outcome claims (70% coverage, 35% AHT reduction, +12 points CSAT) are assignment narrative rather than independently calculated baseline comparisons.

## Assumptions, risks and decisions

All four brands and their properties are illustrative. Pipeline stages, relative confidence and ranking follow the illustrative scoring model below, not actual customer commitments. Willow & Thread leads with the largest volume and well-structured knowledge. VoltEdge is next in discovery with technical compatibility/warranty risks; Haven & Hearth has data preparation needs; TrailForge has limited documentation. The two observed technical risks reflect operational notes, not a completed root-cause analysis; cross-brand readiness is inferred. Actions have proposed role-based owners and dates relative to the synthetic period. No invented commercial assumptions are presented as verified facts; actual margins, renewal probabilities, staffing and sentiment remain unknown. No unsupported budget forecast.

### Expansion pipeline prioritization

Score = 0.40 × volume + 0.30 × operating maturity + 0.20 × knowledge readiness + 0.10 × catalog simplicity. All factors are normalized to 0–100. Volume is relative to the largest brand (120,000 monthly interactions). Operating maturity: High=100, Medium=70, Medium-low=40. Knowledge readiness: well structured/extensive documentation=100, partially structured=60, limited=30. Catalog simplicity: Medium complexity=100, High=60, Very high=30. These are illustrative scoring rules, selected to balance opportunity and execution readiness.

| Brand | Monthly support volume | Share | Volume score | Maturity | Knowledge | Simplicity | Weighted score |
|---|---:|---:|---:|---:|---:|---:|---:|
| Willow & Thread | 120,000 | 39.3% | 100 | 100 | 100 | 60 | 96.0 |
| VoltEdge | 90,000 | 29.5% | 75 | 100 | 100 | 30 | 83.0 |
| Haven & Hearth | 60,000 | 19.7% | 50 | 70 | 60 | 60 | 59.0 |
| TrailForge | 35,000 | 11.5% | 29.2 | 40 | 30 | 100 | 39.7 |

Example: Willow & Thread = 40 + 30 + 20 + 6 = 96.0. Rank by unrounded score. Thresholds: ≥90 pilot candidate/high relative confidence; 55–<90 discovery/medium; <55 qualification/lower. Scores are decision-support indices, not probabilities of closing. No expansion revenue or automation forecast is implied; 305,000 is illustrative total support demand, not Tier-1 volume. All weights, mappings, brand inputs and thresholds are assumptions. The operational account-health score is unchanged.

### Additional illustrative planning assumptions

| Topic | Assumption | Basis and caveat | Mitigation |
|---|---|---|---|
| Support burden | 12 reactive staff-hours in the original reporting month | Three recorded operational notes × four assumed combined staff-hours per note. Notes are not a full incident log; actual hours, ticket volume and routine support effort are unknown. The estimate is fixed to the original month, not date-filtered. | Support lead to validate effort and assign pilot support coverage by September 11, 2026 (proposed). |
| Competitive risk | Medium (qualitative) | Assume the technical champion reported that Together AI and Baseten participated in the original RFP; multi-brand expansion could reopen evaluation around cost, tail latency and deployment flexibility. The RFP shortlist and champion feedback are invented scenario details, not verified evidence. Active evaluation and renewal timing remain unknown. | Account lead to verify the shortlist, agree benchmark criteria with the champion and confirm renewal milestones by September 10, 2026 (proposed). |
| Relationship health / stakeholder coverage | AMBER; 3 of 5 role groups engaged (60%) | Illustrative stakeholder map below; positive flagship sponsorship but gaps in expansion decision-making. No actual contact, sentiment or engagement data supplied. | Account lead to validate sponsor support, secure procurement introduction and identify four brand owners by September 9, 2026 (proposed). |

#### Illustrative stakeholder map

| Stakeholder group | Role | Assumed engagement | Proposed engagement cadence |
|---|---|---|---|
| VP Customer Experience | Business sponsor | Supportive / engaged | Monthly value review |
| VP Engineering | Technical sponsor | Supportive / engaged | Monthly technical review |
| Director of CX Engineering | Technical champion | Engaged | Weekly working session |
| Procurement / Finance | Commercial approver | Not yet engaged | Introduction before pilot approval |
| Four additional brand owners | Operational decision-makers | Not yet engaged | Discovery with each brand |

Coverage = engaged role groups / five designated role groups; the four brand owners constitute one group. AMBER is a qualitative scenario judgment, not a measured relationship score. Engagement, sentiment and meeting cadence are assumed or proposed, not historical facts.

All assumptions are displayed in the persona insight cards and shared dependencies. None enters the operational-health score. The three priority risks remain based on observed technical events and inferred execution readiness.

### Renewal, support economics and staffing (illustrative)

- **Renewal:** Medium qualitative risk. Assume a 12-month contract from August 1, 2026 to July 31, 2027; proposed 90-day renewal-planning start May 2, 2027. Positive adoption and assumed sponsorship are offset by procurement coverage gaps and assumed competitive history. No actual contract term, renewal date or probability was provided.
- **Staffing:** 12 reactive staff-hours per original month = 0.075 FTE-month at an assumed 160 productive hours per FTE-month. Reserve 20 additional staff-hours for pilot discovery, one-time and outside flagship costs. Validate actual workload, coverage and routine support.

| Original reporting month scenario | Calculation | Illustrative amount |
|---|---|---:|
| Usage revenue proxy | Supplied usage spend; assume fully billable, no discounts or credits | $1213.12 |
| Inference COGS | 45% × usage proxy | $545.90 |
| Inference-only margin | 1 − 45% | 55% |
| Reactive support cost | 12 staff-hours × $75 loaded hourly cost | $900.00 |
| Contribution after reactive support | Usage proxy − inference COGS − reactive support | $-232.78 |
| Contribution margin after reactive support | Contribution ÷ usage proxy | -19.2% |

This is a sensitivity scenario, not actual Fireworks revenue, cost, gross margin or profitability. Routine support, overhead, credits, and other costs are excluded; negative contribution is a reason to validate cost-to-serve, not a claim the account is unprofitable. The fixed original-month scenario does not change with date filters or alternate CSVs. None of these inputs changes the operational health score. Finance and Support Lead validate commercial terms, labor rate, actual workload and capacity by September 11, 2026; Account Lead validates renewal details by September 10, 2026 (proposed).

## Audience separation

This internal view deliberately retains speculative pipeline confidence, internal blockers, competitive/renewal unknowns, staffing and margin questions. The planned customer-facing view will exclude these judgments and focus on verified outcomes, operational transparency, joint risks and next steps. No customer-facing dashboard or EBR is delivered in this iteration.

## Screenshots

Screenshot refresh and repository upload are pending following the insight updates. The dashboard is responsive and all charts and tabs use shared CSV data.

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
The internal-only decision table distinguishes prompting, RAG, LoRA and full fine-tuning, including relative ongoing maintenance and controlled diagnostic tests. Stalled adoption is investigated through the eligible-to-resolved funnel, and expansion rankings can change with verified business value, sponsorship and readiness. Collect request-level events, actual escalation denominators, cost-to-serve and relationship/commercial evidence before upgrading the provisional score.

The proposed numerical pilot gates match the EBR (slide 8). The deployment strategist coordinates the ongoing account plan; customer-approved service, business and budget objectives supersede illustrative targets.
