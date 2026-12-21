# Deliverable 2 — Northstar customer success dashboard

**[Open the customer dashboard](https://bkv2007.github.io/fireworks-ai-home-assignment-bkv/deliverable-2/)**

No login, API key, external library or CSV upload is required for the hosted demo. The default dataset is the supplied 31 daily flagship records.

## Reviewer quick start

1. Review the case-reported outcomes and the twelve selected-period KPIs. The outcome claims are separate from CSV measurements.
2. Switch between **VP of Customer Experience** and **VP of Engineering**. Each view provides six actionable insights and six selectable daily charts.
3. Change the date sliders or use the reporting-period presets; hover or keyboard-focus chart points for daily values and notes.
4. Optionally enter a proposed monthly usage budget and review the 30-day normalized spend pace in the CX insight. No approved budget was provided.
5. Review joint risks and the editable TCO comparison. Compare equivalent four-brand scope with independent versus shared AI foundations; adjust the hypothetical tool, integration, evaluation, monitoring, inference and transition costs. Review optional pilot steps and next actions. Filter by proposed brand next step or joint owner.
6. Review the shared **Token usage & efficiency** section for input/output mix, token trends, cost per million tokens and illustrative input-reduction scenarios. Review **Escalations & human handoff** for daily rate trends, clearly labeled count estimates using an assumed Tier-1 denominator, and safe-handoff recommendations.
7. Review measurement methodology and caveats. See [DESIGN.md](DESIGN.md).

## Run locally

Requirements: Python 3.10+ standard-library HTTP server; Chrome/Edge 120+ or Firefox 120+; Git optional. No package installation, backend, environment variables or credentials.

```sh
git clone https://github.com/bkv2007/fireworks-ai-home-assignment-bkv.git
cd fireworks-ai-home-assignment-bkv/deliverable-2
python -m http.server 8000 --bind 127.0.0.1
```

Alternatively download and extract the repository ZIP and open a terminal in deliverable-2. On Windows use `py` instead of `python` if necessary. Open http://localhost:8000/ and select either persona. Ctrl+C stops the server. For offline review, open `fireworks_customer_qbr.html` directly; it embeds the same logic, styling and CSV.

## Data and source

- `index.html`, `style.css`, `app.js`: separate customer-facing static application.
- `data/northstar_flagship_30_day_metrics.csv`: supplied synthetic flagship data; retain headers for alternate CSV uploads.
- `fireworks_customer_qbr.html`: self-contained offline version.
- `DESIGN.md`: metric formulas, assumptions, audience and limitations.

## Known limitations

The case-reported improvements have no supplied pre-deployment baselines. Averages of daily percentiles are not pooled percentiles. Daily quality and CX sample counts are unavailable; notes are not a complete incident log. Budget is user-entered and hypothetical; normalized spend pace is not a forecast or total cost. The TCO comparison uses editable hypothetical costs at equal usage, not measured or guaranteed savings; no actual customer tool or labor contracts were supplied. Brand profiles and joint actions are illustrative and fixed to the original case; alternate CSVs change measured KPIs, not case narrative or planning sections. No authentication or persistence; use synthetic data only. The customer application does not include private account assessments or proprietary commercial data; the public case-study repository is not an access-controlled deployment.

## Lifecycle, evaluation and expansion decisions

The proposed roadmap and evaluation plan are planning sections, independent of the selected CSV reporting dates and alternative uploads. No new observed metrics, changes to aggregation, actual commitments, thresholds or operational health score calculations are introduced. Month six is a joint value checkpoint with a validated next-quarter plan. Sample representative conversations and targeted escalations/edge cases; hold out evaluation cases from training, preserve model/prompt/retrieval/evaluator versions and compare like-for-like. Starting pilot sample sizes (200 curated cases and 500 eligible conversations over at least two weeks) are proposed; agree coverage and extend if inconclusive. A zero-observed-critical-failure release gate does not guarantee absence of failures.
The customer view presents joint evidence, safe release gates, agreed owners and conditional brand selection; it avoids internal scoring, commercial and competitive judgments. Funnel and cost per successful resolution are proposed measures, not present in the CSV.

The proposed numerical pilot gates match the EBR (slide 8). The deployment strategist coordinates the ongoing account plan; customer-approved service, business and budget objectives supersede illustrative targets.
