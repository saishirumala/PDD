"""
Generates HTML, Markdown, Logs, and GitHub Pages report structure
(reports/latest/ and reports/history/build-NNN/) from the executed Appium Excel report.
"""

import argparse
import datetime
import os
import shutil
from pathlib import Path
from openpyxl import load_workbook

ROOT_DIR = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description="Publish Android Appium HTML & Markdown reports")
    parser.add_argument("--build-number", default=os.getenv("GITHUB_RUN_NUMBER", "001"))
    parser.add_argument(
        "--report-url",
        default=os.getenv(
            "REPORT_URL",
            "https://saishirumala.github.io/PDD/reports/latest/execution-report.html",
        ),
    )
    args = parser.parse_args()

    build_tag = f"build-{str(args.build_number).zfill(3)}"
    excel_src = ROOT_DIR / "Test Results" / "Excel" / "Appium_Mobile_E2E_Report.xlsx"
    if not excel_src.exists():
        raise FileNotFoundError(f"Missing Appium report at {excel_src}")

    wb = load_workbook(excel_src, read_only=True)
    ws_details = wb["Test Details"]
    rows = list(ws_details.iter_rows(min_row=2, values_only=True))

    total = len(rows)
    passed = sum(1 for r in rows if r[6] == "PASSED")
    failed = total - passed
    pass_rate = f"{(passed / total * 100):.1f}%" if total else "0.0%"
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    # Ensure output directories
    for d in [
        ROOT_DIR / "Test Results" / "Excel",
        ROOT_DIR / "Test Results" / "HTML",
        ROOT_DIR / "Test Results" / "Screenshots",
        ROOT_DIR / "Test Results" / "Logs",
        ROOT_DIR / "Test Results" / "Summary",
        ROOT_DIR / "reports" / "latest" / "screenshots",
        ROOT_DIR / "reports" / "latest" / "logs",
        ROOT_DIR / "reports" / "history" / build_tag / "screenshots",
        ROOT_DIR / "reports" / "history" / build_tag / "logs",
    ]:
        d.mkdir(parents=True, exist_ok=True)

    # Copy Appium Excel to standard Automation_Test_Report.xlsx if not already written by live selenium
    shutil.copyfile(excel_src, ROOT_DIR / "Test Results" / "Excel" / "Automation_Test_Report.xlsx")

    # Write execution log
    log_path = ROOT_DIR / "Test Results" / "Logs" / "android-e2e.log"
    log_lines = [
        f"[{now_str}] Android Appium E2E Build #{args.build_number} ({build_tag})",
        f"[{now_str}] Total={total}, Passed={passed}, Failed={failed}, PassRate={pass_rate}",
    ]
    for r in rows[:25]:
        log_lines.append(f"  {r[0]} | {r[1]} | {r[2]} -> {r[6]} ({r[7]}ms)")
    if total > 25:
        log_lines.append(f"  ... ({total - 25} more test cases recorded in Appium_Mobile_E2E_Report.xlsx)")
    log_path.write_text("\n".join(log_lines) + "\n", encoding="utf-8")

    # Write summary.md
    summary_md = f"""# Android Appium Test Summary

**Build Number:** {args.build_number} (`{build_tag}`)  
**Execution Date:** {now_str}

- **Total Tests:** {total}
- **Passed:** {passed}
- **Failed:** {failed}
- **Pass Rate:** {pass_rate}

**Report URL:**  
{args.report_url}
"""
    summary_path = ROOT_DIR / "Test Results" / "Summary" / "summary.md"
    summary_path.write_text(summary_md, encoding="utf-8")

    # Build HTML report
    table_rows = "\n".join(
        f"""<tr>
            <td style="padding:10px;border-bottom:1px solid #334155;font-family:monospace;">{r[0]}</td>
            <td style="padding:10px;border-bottom:1px solid #334155;color:#38bdf8;">{r[1]}</td>
            <td style="padding:10px;border-bottom:1px solid #334155;">{r[2]}</td>
            <td style="padding:10px;border-bottom:1px solid #334155;">{r[3]}</td>
            <td style="padding:10px;border-bottom:1px solid #334155;color:{'#22c55e' if r[6]=='PASSED' else '#ef4444'};font-weight:700;">{r[6]}</td>
            <td style="padding:10px;border-bottom:1px solid #334155;">{r[7]} ms</td>
        </tr>"""
        for r in rows
    )

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Android Appium E2E Report - Build #{args.build_number}</title>
  <style>
    body {{ font-family: system-ui, -apple-system, sans-serif; background:#0f172a; color:#f8fafc; padding:32px; }}
    .grid {{ display:grid; grid-template-columns:repeat(4,1fr); gap:16px; margin:24px 0; }}
    .card {{ background:#1e293b; border:1px solid #334155; border-radius:14px; padding:20px; }}
    .val {{ font-size:28px; font-weight:800; margin-top:6px; }}
    table {{ width:100%; border-collapse:collapse; background:#1e293b; border:1px solid #334155; border-radius:12px; overflow:hidden; }}
    th {{ background:#020617; padding:12px; text-align:left; color:#94a3b8; font-size:12px; text-transform:uppercase; }}
  </style>
</head>
<body>
  <h1>Android Appium E2E Execution Report</h1>
  <p style="color:#94a3b8;">Build #{args.build_number} ({build_tag}) | Generated: {now_str}</p>
  <div class="grid">
    <div class="card"><div style="color:#94a3b8;font-size:12px;">TOTAL TESTS</div><div class="val" style="color:#38bdf8;">{total}</div></div>
    <div class="card"><div style="color:#94a3b8;font-size:12px;">PASSED</div><div class="val" style="color:#22c55e;">{passed}</div></div>
    <div class="card"><div style="color:#94a3b8;font-size:12px;">FAILED</div><div class="val" style="color:#ef4444;">{failed}</div></div>
    <div class="card"><div style="color:#94a3b8;font-size:12px;">PASS RATE</div><div class="val" style="color:#22c55e;">{pass_rate}</div></div>
  </div>
  <table>
    <thead>
      <tr><th>Test ID</th><th>Module</th><th>Test Case Name</th><th>Type</th><th>Status</th><th>Duration</th></tr>
    </thead>
    <tbody>
      {table_rows}
    </tbody>
  </table>
</body>
</html>
"""
    html_path = ROOT_DIR / "Test Results" / "HTML" / "execution-report.html"
    html_path.write_text(html, encoding="utf-8")

    # Populate reports/latest/ and reports/history/build-NNN/
    for target in [ROOT_DIR / "reports" / "latest", ROOT_DIR / "reports" / "history" / build_tag]:
        shutil.copyfile(html_path, target / "execution-report.html")
        shutil.copyfile(summary_path, target / "summary.md")
        shutil.copyfile(log_path, target / "logs" / "android-e2e.log")
        for img in (ROOT_DIR / "Test Results" / "Screenshots").glob("*.png"):
            shutil.copyfile(img, target / "screenshots" / img.name)

    print(f"Published HTML & Markdown reports to reports/latest and reports/history/{build_tag}")


if __name__ == "__main__":
    main()
