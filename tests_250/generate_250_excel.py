"""Generates Excel and Markdown summaries from the executed 250 working pytest results."""

import datetime
import json
import os
from pathlib import Path
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill

ROOT_DIR = Path(__file__).resolve().parent.parent
RESULTS_JSON = ROOT_DIR / "Test Results" / "Logs" / "working_250_results.json"
EXCEL_OUT = ROOT_DIR / "Test Results" / "Excel" / "Working_250_Test_Cases_Report.xlsx"
SUMMARY_OUT = ROOT_DIR / "Test Results" / "Summary" / "working_250_summary.md"


def classify_module(nodeid: str) -> str:
    if "test_m1_" in nodeid:
        return "Auth, JWT & Security"
    if "test_m2_" in nodeid:
        return "AI Meal Analysis & Scoring"
    if "test_m3_" in nodeid:
        return "Meals History & IDOR"
    if "test_m4_" in nodeid:
        return "Water Tracker & Hydration"
    if "test_m5_" in nodeid:
        return "Dashboard & Profile Goals"
    if "test_m6_" in nodeid:
        return "Security & Schema Invariants"
    if "test_m7_" in nodeid:
        return "Web & Mobile Contracts"
    return "General"


def main():
    if not RESULTS_JSON.exists():
        raise FileNotFoundError(f"Run pytest tests_250/test_250_working_suite.py first; missing {RESULTS_JSON}")

    results = json.loads(RESULTS_JSON.read_text(encoding="utf-8"))
    total = len(results)
    passed = sum(1 for r in results if r["status"] == "PASSED")
    failed = total - passed
    pass_rate = f"{(passed / total * 100):.2f}%" if total else "0.00%"
    now_str = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    wb = Workbook()
    hdr_fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    hdr_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    pass_fill = PatternFill(start_color="DCFCE7", end_color="DCFCE7", fill_type="solid")
    pass_font = Font(color="166534", bold=True)
    fail_fill = PatternFill(start_color="FEE2E2", end_color="FEE2E2", fill_type="solid")
    fail_font = Font(color="991B1B", bold=True)

    ws1 = wb.active
    ws1.title = "Summary"
    ws1.append(["Metric", "Value"])
    for c in range(1, 3):
        cell = ws1.cell(row=1, column=c)
        cell.fill = hdr_fill
        cell.font = hdr_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    for row in [
        ["Suite Name", "NutriGuide 250 Working Test Cases Suite"],
        ["Execution Timestamp", now_str],
        ["Total Test Cases Executed", total],
        ["Passed Test Cases", passed],
        ["Failed Test Cases", failed],
        ["Pass Rate", pass_rate],
        ["Deployable Status", "READY FOR PRODUCTION" if total == 250 and failed == 0 else "CHECK REQUIRED"],
    ]:
        ws1.append(row)
    ws1.column_dimensions["A"].width = 34
    ws1.column_dimensions["B"].width = 44

    ws2 = wb.create_sheet(title="250 Working Test Cases")
    ws2.append(["Test ID", "Module", "Test Case Name", "Status", "Duration (ms)", "Timestamp"])
    for c in range(1, 7):
        cell = ws2.cell(row=1, column=c)
        cell.fill = hdr_fill
        cell.font = hdr_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    modules = {}
    for idx, r in enumerate(results, start=1):
        mod = classify_module(r["nodeid"])
        modules.setdefault(mod, [0, 0])
        modules[mod][0] += 1
        if r["status"] == "PASSED":
            modules[mod][1] += 1

        ws2.append([
            f"TC_250_{idx:03d}",
            mod,
            r["name"],
            r["status"],
            r["duration_ms"],
            r["timestamp"],
        ])
        sc = ws2.cell(row=idx + 1, column=4)
        if r["status"] == "PASSED":
            sc.fill = pass_fill
            sc.font = pass_font
        else:
            sc.fill = fail_fill
            sc.font = fail_font

    ws2.column_dimensions["A"].width = 14
    ws2.column_dimensions["B"].width = 28
    ws2.column_dimensions["C"].width = 62
    ws2.column_dimensions["D"].width = 12
    ws2.column_dimensions["E"].width = 16
    ws2.column_dimensions["F"].width = 22

    ws3 = wb.create_sheet(title="Module Breakdown")
    ws3.append(["Module", "Total Tests", "Passed", "Failed", "Pass Rate"])
    for c in range(1, 6):
        cell = ws3.cell(row=1, column=c)
        cell.fill = hdr_fill
        cell.font = hdr_font
    for mod, (tot_m, pass_m) in modules.items():
        ws3.append([mod, tot_m, pass_m, tot_m - pass_m, f"{(pass_m / tot_m * 100):.1f}%"])
    ws3.column_dimensions["A"].width = 32
    for col in ("B", "C", "D", "E"):
        ws3.column_dimensions[col].width = 14

    EXCEL_OUT.parent.mkdir(parents=True, exist_ok=True)
    wb.save(EXCEL_OUT)

    md_lines = [
        "# 250 Working Test Cases Summary",
        "",
        f"- **Execution Date:** {now_str}",
        f"- **Total Tests:** {total}",
        f"- **Passed:** {passed}",
        f"- **Failed:** {failed}",
        f"- **Pass Rate:** **{pass_rate}**",
        "",
        "| Module | Total | Passed | Failed | Pass Rate |",
        "|---|---|---|---|---|",
    ]
    for mod, (tot_m, pass_m) in modules.items():
        md_lines.append(f"| {mod} | {tot_m} | {pass_m} | {tot_m - pass_m} | {(pass_m / tot_m * 100):.1f}% |")

    SUMMARY_OUT.parent.mkdir(parents=True, exist_ok=True)
    SUMMARY_OUT.write_text("\n".join(md_lines) + "\n", encoding="utf-8")

    print(f"250 Working Test Cases Excel saved at: {EXCEL_OUT}")
    print(f"Summary: Total={total}, Passed={passed}, Failed={failed} ({pass_rate})")
    if total != 250 or failed > 0:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
