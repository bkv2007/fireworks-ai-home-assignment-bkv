"""Optional browser acceptance check and screenshot capture for Deliverable 1.

Run with Python 3.10+ and playwright installed; no dashboard runtime dependency.
"""
from pathlib import Path
import csv
import functools
import http.server
import threading
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
SCREEN = ROOT / "screenshots"
SCREEN.mkdir(exist_ok=True)
with (ROOT / "data/northstar_flagship_30_day_metrics.csv").open(newline="", encoding="utf-8") as f:
    rows = list(csv.DictReader(f))
assert len(rows) == 31
assert round(sum(float(r["spend_usd"]) for r in rows), 2) == 1213.12
assert sum(int(r["requests"]) for r in rows) == 789563
server = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(ROOT)))
threading.Thread(target=server.serve_forever, daemon=True).start()
try:
    with sync_playwright() as p:
        browser = p.chromium.launch(args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 1440, "height": 1100}, device_scale_factor=1)
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(f"http://127.0.0.1:{server.server_port}/", wait_until="networkidle")
        page.locator("#overview .score").wait_for()
        assert "789,563" in page.locator("#overview").inner_text()
        tokens = page.locator("#tokenUsage")
        for value in ("1,086,535,740", "825,126,138", "261,409,602", "75.9%", "$1.12", "+43.8%", "82,512,614"):
            assert value in tokens.inner_text()
        assert "83.9" in page.locator("#overview").inner_text()
        escalations = page.locator("#escalationUsage")
        for value in ("12.85%", "~18,383", "14.20%", "11.50%", "~4,471", "~3,900", "-12.8%", "actual denominator"):
            assert value in escalations.inner_text()
        for tab in ("account", "engineering", "leadership"):
            page.locator(f'[data-tab="{tab}"]').click()
            assert page.locator("#persona .insights .panel").count() == 6
            if tab == "account":
                assert "Together AI and Baseten" in page.locator("#persona").inner_text()
                assert "3 of 5 stakeholder groups" in page.locator("#persona").inner_text()
                assert "96.0/100" in page.locator("#persona").inner_text()
            if tab == "engineering":
                assert "$900" in page.locator("#persona").inner_text()
            if tab == "leadership":
                assert "-19.2%" in page.locator("#persona").inner_text()
            page.screenshot(path=str(SCREEN / f"{tab}.png"), full_page=True, animations="disabled")
        page.locator('[data-days="7"]').click()
        assert "789,563" not in page.locator("#overview").inner_text()
        assert "289,052,600" in tokens.inner_text()
        assert "First vs last 3 selected days" in tokens.inner_text()
        assert "~3,900" in escalations.inner_text()
        page.locator('[data-days="31"]').click()
        assert "789,563" in page.locator("#overview").inner_text()
        page.locator("#brandFilter").select_option("High")
        assert "TrailForge" not in page.locator("#pipeline table").last.inner_text()
        page.locator("#brandFilter").select_option("all")
        page.locator("#ownerFilter").select_option("Engineering")
        assert "Finance" not in page.locator("#actions").inner_text()
        page.locator("#ownerFilter").select_option("all")
        page.locator("[data-chart]").first.select_option(index=1)
        page.locator("#csvFile").set_input_files(str(ROOT / "data/northstar_flagship_30_day_metrics.csv"))
        page.wait_for_function("document.querySelector('#status').textContent.includes('northstar_flagship_30_day_metrics.csv')")
        assert "789,563" in page.locator("#overview").inner_text()
        page.goto((ROOT / "fireworks_internal_qbr.html").as_uri(), wait_until="load")
        page.locator("#overview .score").wait_for()
        assert "789,563" in page.locator("#overview").inner_text()
        assert "1,086,535,740" in page.locator("#tokenUsage").inner_text()
        assert "~18,383" in page.locator("#escalationUsage").inner_text()
        assert not errors, errors
        browser.close()
finally:
    server.shutdown()
print("PASS: local HTTP startup, source data totals, token metrics, escalation rates and count estimates, three persona views, date presets, filters, chart selector, CSV upload, standalone HTML, and screenshots.")
