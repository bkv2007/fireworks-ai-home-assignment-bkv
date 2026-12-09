# Northstar Retail Group | Fireworks internal QBR


## Hosted dashboard

[Open Deliverable 1 — Internal QBR dashboard](https://bkv2007.github.io/fireworks-ai-home-assignment-bkv/deliverable-1/) (available after GitHub Pages is enabled and deployment succeeds).

This demo contains synthetic case-study data. GitHub Pages is public; share only if permitted by the assignment provider.

Deliverable 1 of the AI Deployment Strategist take-home. One static HTML application with Account Management, Engineering and Leadership persona tabs. The customer-facing dashboard and executive EBR are not included in this iteration.

## Run locally

Required: Python 3.10+ (standard library HTTP server only) and a modern browser (Chrome/Edge 120+ or Firefox 120+). No npm, pip installation, frameworks, CDN, network service, API keys or environment variables required. Development validation used Python 3.13 and Chromium. Node.js 22 is optional for a JavaScript syntax check.

1. Unzip the project (or clone your Git repository).
2. Open a terminal in the `deliverable-1` folder containing `index.html`.
3. Start a server:
   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```
   On Windows, use `py -m http.server 8000 --bind 127.0.0.1` if `python` is unavailable. On macOS/Linux use `python3` if needed.
4. Visit http://localhost:8000/ in a browser. Stop the server with Ctrl+C.
5. Choose Account management, Engineering or Leadership using the navigation tabs. The shared account score, risks, expansion pipeline, dependencies and actions remain visible across views.

## Data and controls

The application fetches `data/northstar_flagship_30_day_metrics.csv`. The CSV is exported from the supplied workbook's daily metrics worksheet; 31 daily rows, August 1–31, 2026. Preserve the headers. An alternate CSV may be loaded using the file picker (same schema, one deployment, unique ISO dates, nonnegative finite numeric metrics, positive request and ticket denominators). Date sliders select inclusive row ranges; presets select full dataset or trailing 14/7 days. Each chart has a metric selector; hover over points for values and notes. Pipeline and action filters select readiness and owner respectively. Date filtering affects operational metrics, not scenario planning sections. The application does not write data or persist changes.

## Repository structure

```
deliverable-1/
  index.html
  style.css
  app.js
  data/northstar_flagship_30_day_metrics.csv
  README.md
  DESIGN.md
  screenshots/
```

## Methodology and limitations

See DESIGN.md for the score, metric definitions, personas and assumptions. The score is an illustrative operational-health proxy, not a contractual or full commercial health rating. Relationship, renewal, competitive, budget, staffing and cost/margin data are not supplied; these are explicitly unknown. Daily percentiles are not pooled period percentiles. Inference spend is not total cost or revenue. The stated case outcomes lack supplied pre-deployment baselines. Brand profiles, pipeline stages, confidence, proposed owners and target dates are illustrative. Fixed scenario recommendations refer to the original case even when a different CSV is loaded. This is a local review prototype, without authentication or a backend; do not publish the internal dashboard on a public site or commit credentials. The customer-facing dashboard will be a separate view/artifact in Deliverable 2. No actual customer information is claimed.

## GitHub

Use a private repository for the take-home and confirm that sharing the supplied synthetic data is permitted. From the project root, `git init`, `git add .`, and `git commit -m "Build internal QBR dashboard"` prepare a local commit. Connect the intended remote before pushing. No remote is preconfigured.

## Validation note

Browser tests passed using the source HTML/CSS/JS with an embedded response for the supplied CSV, including totals, persona switching, date presets, chart selectors, pipeline and owner filters, and CSV upload. The sandbox blocked browser navigation to localhost; the HTTP startup path itself was not end-to-end browser-tested. Screenshots use the embedded-response test.