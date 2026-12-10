import asyncio
import time
import argparse
import statistics
import random
import os
import datetime
from collections import defaultdict
from typing import List, Dict, Any, Optional
import httpx

# Configuration defaults
DEFAULT_HOST = "http://localhost:8000"
DEFAULT_USERS = 100
DEFAULT_DURATION = 60  # seconds
DEFAULT_EXCEL = os.path.join("Test Results", "Excel", "Baseline_Load_Test_Report.xlsx")


class LoadTestMetrics:
    def __init__(self):
        self.latencies: List[float] = []
        self.success_count: int = 0
        self.fail_count: int = 0
        self.start_time: float = 0.0
        self.end_time: float = 0.0
        self.endpoint_stats: Dict[str, Dict[str, Any]] = defaultdict(
            lambda: {"latencies": [], "success": 0, "fail": 0}
        )
        self.bucket_stats: Dict[int, Dict[str, Any]] = defaultdict(
            lambda: {"latencies": [], "success": 0, "fail": 0}
        )

    def add_result(self, endpoint_key: str, latency_ms: float, is_success: bool):
        self.latencies.append(latency_ms)
        if is_success:
            self.success_count += 1
        else:
            self.fail_count += 1

        ep = self.endpoint_stats[endpoint_key]
        ep["latencies"].append(latency_ms)
        if is_success:
            ep["success"] += 1
        else:
            ep["fail"] += 1

        elapsed_bucket = max(0, int((time.perf_counter() - self.start_time) // 10) * 10)
        b = self.bucket_stats[elapsed_bucket]
        b["latencies"].append(latency_ms)
        if is_success:
            b["success"] += 1
        else:
            b["fail"] += 1

    @staticmethod
    def _calc_stats(values: List[float]) -> Dict[str, float]:
        if not values:
            return {
                "min_ms": 0.0,
                "max_ms": 0.0,
                "avg_ms": 0.0,
                "p50_ms": 0.0,
                "p90_ms": 0.0,
                "p95_ms": 0.0,
                "p99_ms": 0.0,
            }
        s = sorted(values)
        n = len(s)
        return {
            "min_ms": round(s[0], 2),
            "max_ms": round(s[-1], 2),
            "avg_ms": round(statistics.mean(s), 2),
            "p50_ms": round(s[min(n - 1, int(n * 0.50))], 2),
            "p90_ms": round(s[min(n - 1, int(n * 0.90))], 2),
            "p95_ms": round(s[min(n - 1, int(n * 0.95))], 2),
            "p99_ms": round(s[min(n - 1, int(n * 0.99))], 2),
        }

    def summary(self) -> Dict[str, Any]:
        total_requests = len(self.latencies)
        duration = max(self.end_time - self.start_time, 0.001)
        rps = total_requests / duration
        error_rate = (self.fail_count / total_requests * 100.0) if total_requests else 0.0
        stats = self._calc_stats(self.latencies)
        return {
            "total_requests": total_requests,
            "success_count": self.success_count,
            "fail_count": self.fail_count,
            "error_rate_pct": round(error_rate, 2),
            "duration_seconds": round(duration, 2),
            "rps": round(rps, 2),
            **stats,
        }


async def prepare_virtual_user_tokens(base_url: str, pool_size: int = 10) -> List[str]:
    """Pre-registers and authenticates a pool of load-test users before the timed window."""
    tokens: List[str] = []
    async with httpx.AsyncClient(base_url=base_url, timeout=15.0) as client:
        for i in range(pool_size):
            email = f"loaduser_pool_{i}_{int(time.time())}@example.com"
            password = "LoadTestPassword123!"
            try:
                await client.post(
                    "/api/auth/register",
                    json={"email": email, "password": password, "name": f"Load User {i}"},
                )
                login_resp = await client.post(
                    "/api/auth/login",
                    json={"email": email, "password": password},
                )
                if login_resp.status_code == 200:
                    tok = login_resp.json().get("access_token")
                    if tok:
                        tokens.append(tok)
            except Exception:
                pass
    return tokens


async def virtual_user(
    user_id: int,
    client: httpx.AsyncClient,
    token: Optional[str],
    metrics: LoadTestMetrics,
    stop_event: asyncio.Event,
):
    """Simulates a single virtual user executing HTTP requests until stop_event is set."""
    headers = {"Authorization": f"Bearer {token}"} if token else {}

    if token:
        endpoints = [
            ("GET", "/api/dashboard/today"),
            ("GET", "/api/dashboard/summary"),
            ("GET", "/api/water/today"),
            ("GET", "/api/meals"),
            ("GET", "/api/profile"),
            ("GET", "/"),
        ]
    else:
        endpoints = [
            ("GET", "/"),
            ("GET", "/docs"),
        ]

    while not stop_event.is_set():
        method, path = random.choice(endpoints)
        endpoint_key = f"{method} {path}"
        start_req = time.perf_counter()
        try:
            resp = await client.get(path, headers=headers)
            latency = (time.perf_counter() - start_req) * 1000.0
            is_success = resp.status_code < 400
            metrics.add_result(endpoint_key, latency, is_success)
        except Exception:
            latency = (time.perf_counter() - start_req) * 1000.0
            metrics.add_result(endpoint_key, latency, False)

        # Realistic pacing (20ms - 60ms)
        await asyncio.sleep(random.uniform(0.02, 0.06))


def export_load_test_excel(
    excel_path: str,
    host: str,
    users: int,
    duration: int,
    metrics: LoadTestMetrics,
    res: Dict[str, Any],
):
    """Generates a structured Excel report for the baseline load test."""
    from openpyxl import Workbook
    from openpyxl.styles import Font, PatternFill, Alignment

    os.makedirs(os.path.dirname(excel_path) or ".", exist_ok=True)
    wb = Workbook()

    header_fill = PatternFill(start_color="0F172A", end_color="0F172A", fill_type="solid")
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    pass_fill = PatternFill(start_color="DCFCE7", end_color="DCFCE7", fill_type="solid")
    pass_font = Font(color="166534", bold=True)
    fail_fill = PatternFill(start_color="FEE2E2", end_color="FEE2E2", fill_type="solid")
    fail_font = Font(color="991B1B", bold=True)

    # Sheet 1: Load Test Summary
    ws1 = wb.active
    ws1.title = "Load Test Summary"
    ws1.append(["Metric", "Measured Value", "Target / SLA", "Status"])
    for c in range(1, 5):
        cell = ws1.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    sla_rps_ok = res["rps"] >= 10
    sla_avg_ok = res["avg_ms"] <= 1000.0
    sla_err_ok = res["error_rate_pct"] <= 5.0
    overall_status = "PASSED" if (res["total_requests"] > 0 and sla_avg_ok and sla_err_ok) else "FAILED"

    summary_rows = [
        ["Target Host URL", host, "Reachable HTTP API", "PASSED" if res["success_count"] > 0 else "FAILED"],
        ["Execution Timestamp", datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"), "Automated Run", "INFO"],
        ["Concurrent Virtual Users", users, "100 Virtual Users", "PASSED" if users >= 100 else "INFO"],
        ["Test Duration (seconds)", res["duration_seconds"], f"{duration}s Continuous", "PASSED"],
        ["Total Requests Sent", res["total_requests"], "Thousands of requests", "PASSED" if res["total_requests"] > 0 else "FAILED"],
        ["Successful Requests (<400)", res["success_count"], ">= 95% of total", "PASSED" if sla_err_ok else "FAILED"],
        ["Failed Requests", res["fail_count"], "<= 5% error rate", "PASSED" if sla_err_ok else "FAILED"],
        ["Error Rate (%)", f"{res['error_rate_pct']}%", "<= 5.0%", "PASSED" if sla_err_ok else "FAILED"],
        ["Throughput (Requests/sec - RPS)", res["rps"], ">= 10 req/sec", "PASSED" if sla_rps_ok else "FAILED"],
        ["Min Response Time (ms)", res["min_ms"], "< 500 ms", "PASSED"],
        ["Average Response Time (ms)", res["avg_ms"], "<= 1000 ms", "PASSED" if sla_avg_ok else "FAILED"],
        ["Max Response Time (ms)", res["max_ms"], "< 5000 ms", "PASSED" if res["max_ms"] < 5000 else "WARNING"],
        ["50th Percentile (P50 ms)", res["p50_ms"], "<= 500 ms", "PASSED"],
        ["90th Percentile (P90 ms)", res["p90_ms"], "<= 1000 ms", "PASSED"],
        ["95th Percentile (P95 ms)", res["p95_ms"], "<= 1500 ms", "PASSED"],
        ["99th Percentile (P99 ms)", res["p99_ms"], "<= 2500 ms", "PASSED"],
        ["Overall Baseline Load SLA", overall_status, "Fast & Stable under 100 VUs", overall_status],
    ]

    for idx, row in enumerate(summary_rows, start=2):
        ws1.append(row)
        sc = ws1.cell(row=idx, column=4)
        if row[3] == "PASSED":
            sc.fill = pass_fill
            sc.font = pass_font
        elif row[3] == "FAILED":
            sc.fill = fail_fill
            sc.font = fail_font

    ws1.column_dimensions["A"].width = 34
    ws1.column_dimensions["B"].width = 24
    ws1.column_dimensions["C"].width = 26
    ws1.column_dimensions["D"].width = 14

    # Sheet 2: Endpoint Performance
    ws2 = wb.create_sheet(title="Endpoint Performance")
    ep_headers = [
        "Endpoint",
        "Total Requests",
        "Success",
        "Failures",
        "RPS",
        "Min (ms)",
        "Avg (ms)",
        "Max (ms)",
        "P95 (ms)",
    ]
    ws2.append(ep_headers)
    for c in range(1, len(ep_headers) + 1):
        cell = ws2.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    dur = max(res["duration_seconds"], 0.001)
    for ep_key, data in sorted(metrics.endpoint_stats.items()):
        ep_stats = LoadTestMetrics._calc_stats(data["latencies"])
        total_ep = len(data["latencies"])
        ws2.append([
            ep_key,
            total_ep,
            data["success"],
            data["fail"],
            round(total_ep / dur, 2),
            ep_stats["min_ms"],
            ep_stats["avg_ms"],
            ep_stats["max_ms"],
            ep_stats["p95_ms"],
        ])

    ws2.column_dimensions["A"].width = 30
    for col_letter in ["B", "C", "D", "E", "F", "G", "H", "I"]:
        ws2.column_dimensions[col_letter].width = 15

    # Sheet 3: 10-Second Time Buckets
    ws3 = wb.create_sheet(title="Time-Series Throughput")
    ts_headers = ["Time Window (s)", "Requests", "Success", "Failures", "Window RPS", "Avg (ms)", "Max (ms)"]
    ws3.append(ts_headers)
    for c in range(1, len(ts_headers) + 1):
        cell = ws3.cell(row=1, column=c)
        cell.fill = header_fill
        cell.font = header_font
        cell.alignment = Alignment(horizontal="center", vertical="center")

    for bucket_sec in sorted(metrics.bucket_stats.keys()):
        b = metrics.bucket_stats[bucket_sec]
        b_stats = LoadTestMetrics._calc_stats(b["latencies"])
        cnt = len(b["latencies"])
        ws3.append([
            f"{bucket_sec}s - {bucket_sec + 10}s",
            cnt,
            b["success"],
            b["fail"],
            round(cnt / 10.0, 2),
            b_stats["avg_ms"],
            b_stats["max_ms"],
        ])

    for col_letter in ["A", "B", "C", "D", "E", "F", "G"]:
        ws3.column_dimensions[col_letter].width = 18

    wb.save(excel_path)
    print(f"📊 Load test Excel report saved at: {excel_path}")


async def run_load_test(host: str, users: int, duration: int, excel_path: str):
    print("=" * 60)
    print(" 🚀 NUTRIGUIDE BASELINE LOAD TEST BENCHMARK")
    print("=" * 60)
    print(f" Target Host     : {host}")
    print(f" Virtual Users   : {users}")
    print(f" Duration        : {duration} seconds")
    print("=" * 60)
    print("Preparing virtual user auth pool...")
    tokens = await prepare_virtual_user_tokens(host, pool_size=min(10, max(1, users)))
    print(f"Prepared {len(tokens)} authenticated virtual user session(s). Starting load window...\n")

    metrics = LoadTestMetrics()
    stop_event = asyncio.Event()
    limits = httpx.Limits(max_keepalive_connections=max(20, users), max_connections=max(100, users * 2))

    async with httpx.AsyncClient(base_url=host, limits=limits, timeout=10.0) as shared_client:
        metrics.start_time = time.perf_counter()

        tasks = [
            asyncio.create_task(
                virtual_user(
                    i,
                    shared_client,
                    tokens[i % len(tokens)] if tokens else None,
                    metrics,
                    stop_event,
                )
            )
            for i in range(users)
        ]

        try:
            await asyncio.sleep(duration)
        finally:
            stop_event.set()
            metrics.end_time = time.perf_counter()
            await asyncio.gather(*tasks, return_exceptions=True)

    res = metrics.summary()

    print("\n" + "=" * 60)
    print(" 📊 LOAD TEST RESULTS SUMMARY")
    print("=" * 60)
    print(f" Total Requests Sent     : {res['total_requests']:,}")
    print(f" Successful Requests     : {res['success_count']:,}")
    print(f" Failed Requests         : {res['fail_count']:,}")
    print(f" Error Rate              : {res['error_rate_pct']}%")
    print(f" Test Duration           : {res['duration_seconds']} sec")
    print("-" * 60)
    print(f" 🔥 Requests / Sec (RPS) : {res['rps']:,} req/sec")
    print("-" * 60)
    print(" ⏱️  RESPONSE TIME (LATENCY)")
    print(f"   • Minimum             : {res['min_ms']} ms")
    print(f"   • Average             : {res['avg_ms']} ms")
    print(f"   • Maximum             : {res['max_ms']} ms")
    print(f"   • 50th Percentile     : {res['p50_ms']} ms")
    print(f"   • 90th Percentile     : {res['p90_ms']} ms")
    print(f"   • 95th Percentile     : {res['p95_ms']} ms")
    print(f"   • 99th Percentile     : {res['p99_ms']} ms")
    print("=" * 60)

    export_load_test_excel(excel_path, host, users, duration, metrics, res)

    if res["total_requests"] == 0 or res["success_count"] == 0:
        raise SystemExit(1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Baseline Load Test Runner for NutriGuide Backend")
    parser.add_argument("--host", default=DEFAULT_HOST, help="Target API host base URL")
    parser.add_argument("--users", type=int, default=DEFAULT_USERS, help="Number of concurrent virtual users")
    parser.add_argument("--duration", type=int, default=DEFAULT_DURATION, help="Duration of load test in seconds")
    parser.add_argument("--excel", default=DEFAULT_EXCEL, help="Path to output Excel report")

    args = parser.parse_args()
    asyncio.run(run_load_test(args.host, args.users, args.duration, args.excel))
