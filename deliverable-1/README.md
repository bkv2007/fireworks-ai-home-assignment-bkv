# Deliverable 1 — Northstar Internal QBR Dashboard

A single interactive dashboard for Fireworks account management, engineering and leadership teams.

## 1. Open the hosted dashboard (recommended)

**[Launch Deliverable 1](https://bkv2007.github.io/fireworks-ai-home-assignment-bkv/deliverable-1/)**

1. Open the link in a modern browser (Chrome, Edge or Firefox).
2. The dashboard automatically loads the supplied 31-day synthetic dataset for August 1–31, 2026.
3. Select one of the three persona tabs:
   - **Account Management:** adoption, spend, account health, stakeholder coverage, renewal risk and expansion.
   - **Engineering:** workload, reliability, latency, quality, dependencies and remediation.
   - **Leadership:** business outcomes, commercial indicators, expansion, risks, investment and decisions.
4. Use the date sliders or full-period, last-14-day and last-7-day presets to change the reporting window.
5. Select metrics in the charts and hover over data points for daily values and operational notes.
6. Review the shared top-three risks, expansion pipeline, internal dependencies, decisions and action tracker. Use the readiness and owner filters to narrow the planning tables.
7. Expand the score methodology to review the weights, targets and calculations. See [DESIGN.md](DESIGN.md) for additional detail.

Review the shared **Token usage & efficiency** section for input/output mix, token trends, cost per million tokens and illustrative input-reduction scenarios. Review **Escalations & human handoff** for daily rate trends, clearly labeled count estimates using an assumed Tier-1 denominator, and safe-handoff recommendations.

No login, installation, API key, environment variable or CSV upload is required for the hosted demo.

## 2. Run locally

### Requirements

- Python 3.10+ (standard library HTTP server).
- Chrome/Edge 120+ or Firefox 120+.
- Git is optional; the repository can also be downloaded as a ZIP.
- No external libraries, package installation, backend services, environment variables or credentials.

### Installation and startup

1. Clone the repository:

   ```sh
   git clone https://github.com/bkv2007/fireworks-ai-home-assignment-bkv.git
   cd fireworks-ai-home-assignment-bkv/deliverable-1
   ```

   Alternatively, download the repository using **Code → Download ZIP**, extract it, and open a terminal in the extracted `deliverable-1` directory.

2. Start the local HTTP server:

   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```

   On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if needed. On macOS/Linux, use `python3` if needed.

3. Open [http://localhost:8000/](http://localhost:8000/) in your browser.
4. Follow the reviewer steps in Section 1 to access each persona view.
5. Press Ctrl+C in the terminal to stop the server.

### Offline alternative

After downloading and extracting the repository, open `fireworks_internal_qbr.html` directly in your browser. This standalone HTML file contains the styles, scripts and supplied dataset and does not require a local server.

## 3. Dataset and controls

The application loads `data/northstar_flagship_30_day_metrics.csv` by default. It contains 31 daily rows exported from the supplied workbook. Preserve the column headers when replacing the file. The CSV picker accepts the same schema, one deployment, unique ISO dates, finite nonnegative numeric metrics and positive request and ticket denominators.

The date filters update the operational KPIs, charts and health score. Scenario planning sections are independent of the date range. The application does not write data or persist changes.

## 4. Source structure

```text
deliverable-1/
  index.html
  style.css
  app.js
  fireworks_internal_qbr.html
  data/northstar_flagship_30_day_metrics.csv
  README.md
  DESIGN.md
```

## 5. Methodology and known limitations

See [DESIGN.md](DESIGN.md) for the detailed health score, definitions and assumptions.

- The health score is an illustrative operational proxy, not a contractual SLA or full commercial health rating.
- Budget, relationship, renewal, actual support burden, competitive context, staffing and cost/margin inputs are unavailable. The dashboard labels illustrative planning assumptions: 12 reactive staff-hours for the original month (three recorded notes × four assumed staff-hours) and Medium competitive risk (assumed original RFP participation by Together AI and Baseten, attributed to fictional technical-champion feedback). It also assumes AMBER relationship health and 3/5 stakeholder groups engaged (60%); procurement and additional brand owners are coverage gaps. The stakeholder map, sentiment, RFP and champion feedback are illustrative, not supplied evidence. None of these assumptions affects the operational-health score.
- Renewal, staffing and contribution economics are explicitly illustrative: annual term through July 31, 2027; Medium renewal risk; 12 reactive hours at $75/hour; 45% inference COGS as a fraction of assumed usage revenue; 20 additional pilot discovery hours. The scenario is fixed to the original reporting month and is not actual profitability. See DESIGN.md for the full calculations.
- Daily latency percentiles are averaged, not pooled into a period percentile. Inference spend is not total cost or revenue.
- Reported business outcomes lack supplied pre-deployment baselines.
- Brand profiles, proposed owners and target dates are illustrative rather than customer commitments. Expansion rank, stage and relative confidence use a weighted score: volume 40%, operating maturity 30%, knowledge readiness 20%, catalog simplicity 10%. See Insight 06, the shared pipeline and DESIGN.md for inputs, calculations and thresholds. Scores are not win probabilities.
- Fixed scenario recommendations refer to the original case even if an alternative CSV is loaded.
- This is a static review prototype without authentication, a backend or persistent storage. Use synthetic data only; do not upload confidential customer information.
- Local HTTP startup was not independently browser-tested; the hosted and standalone options use the same dashboard logic.

## Lifecycle, evaluation and expansion decisions

The proposed roadmap and evaluation plan are planning sections, independent of the selected CSV reporting dates and alternative uploads. No new observed metrics, changes to aggregation, actual commitments, thresholds or operational health score calculations are introduced. Month six is a joint value checkpoint with a validated next-quarter plan. Sample representative conversations and targeted escalations/edge cases; hold out evaluation cases from training, preserve model/prompt/retrieval/evaluator versions and compare like-for-like. Starting pilot sample sizes (200 curated cases and 500 eligible conversations over at least two weeks) are proposed; agree coverage and extend if inconclusive. A zero-observed-critical-failure release gate does not guarantee absence of failures.
The internal-only decision table distinguishes prompting, RAG, LoRA and full fine-tuning, including relative ongoing maintenance and controlled diagnostic tests. Stalled adoption is investigated through the eligible-to-resolved funnel, and expansion rankings can change with verified business value, sponsorship and readiness. Collect request-level events, actual escalation denominators, cost-to-serve and relationship/commercial evidence before upgrading the provisional score.

The proposed numerical pilot gates match the EBR (slide 8). The deployment strategist coordinates the ongoing account plan; customer-approved service, business and budget objectives supersede illustrative targets.
