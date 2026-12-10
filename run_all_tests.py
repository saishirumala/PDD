"""
Local End-to-End Verification Runner for all 4 NutriGuide Test Suites:
  1. Selenium Web E2E Tests (310 test cases) -> Excel
  2. Appium Mobile E2E Tests (310 test cases) -> Excel
  3. Security Assessment (SAST, DAST, Dependency Audit) -> Vulnerability Test Results/
  4. Baseline Load Test (100 virtual users for 60s) -> Excel
"""

import argparse
import os
import subprocess
import sys
import time
from pathlib import Path
import httpx

ROOT_DIR = Path(__file__).resolve().parent
BACKEND_DIR = ROOT_DIR / "backend"
FRONTEND_DIR = ROOT_DIR / "frontend"


def wait_for_http(url: str, timeout: float = 30.0, label: str = "service") -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            r = httpx.get(url, timeout=2.0)
            if r.status_code < 500:
                print(f"[READY] {label} responding at {url} (HTTP {r.status_code})")
                return
        except Exception:
            pass
        time.sleep(0.5)
    raise RuntimeError(f"Timed out waiting for {label} at {url}")


def main():
    parser = argparse.ArgumentParser(description="Run all 4 NutriGuide test suites locally")
    parser.add_argument("--load-duration", type=int, default=60, help="Load test duration in seconds (default: 60)")
    parser.add_argument("--load-users", type=int, default=100, help="Virtual users for load test (default: 100)")
    args = parser.parse_args()

    python_exe = str(BACKEND_DIR / "venv" / "Scripts" / "python.exe")
    if not Path(python_exe).exists():
        python_exe = sys.executable

    npx_cmd = "npx.cmd" if os.name == "nt" else "npx"
    temp_db = BACKEND_DIR / "ci_local_verify.db"

    env_backend = os.environ.copy()
    env_backend["DATABASE_URL"] = f"sqlite:///{temp_db}"
    env_backend["SECRET_KEY"] = "local_verify_secret_key_change_in_prod_1234567890"
    env_backend["AI_PROVIDER"] = "mock"
    env_backend["AI_API_KEY"] = ""

    env_frontend = os.environ.copy()

    backend_proc = None
    frontend_proc = None
    results = {}

    try:
        print("Starting FastAPI backend on http://127.0.0.1:8000 ...")
        backend_proc = subprocess.Popen(
            [python_exe, "-m", "uvicorn", "app.main:app", "--host", "127.0.0.1", "--port", "8000", "--log-level", "warning"],
            cwd=str(BACKEND_DIR),
            env=env_backend,
        )
        wait_for_http("http://127.0.0.1:8000/", timeout=30.0, label="Backend API")

        print("Starting Vite frontend on http://127.0.0.1:5173 ...")
        frontend_proc = subprocess.Popen(
            [npx_cmd, "vite", "--host", "127.0.0.1", "--port", "5173"],
            cwd=str(FRONTEND_DIR),
            env=env_frontend,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )
        wait_for_http("http://127.0.0.1:5173/", timeout=30.0, label="Frontend Web App")

        # 1. Selenium Web E2E (310 tests)
        print("\n>>> [1/4] Running Selenium Web E2E Suite (310 test cases)...")
        sel_env = os.environ.copy()
        sel_env["BASE_URL"] = "http://127.0.0.1:5173"
        sel_env["HEADLESS"] = "true"
        r1 = subprocess.run(["node", str(ROOT_DIR / "selenium-tests" / "tests" / "login-tests.js")], cwd=str(ROOT_DIR), env=sel_env)
        results["1_selenium_web_e2e"] = r1.returncode

        # 2. Appium Mobile E2E (310 tests)
        print("\n>>> [2/4] Running Appium Mobile E2E Suite (310 test cases)...")
        app_env = os.environ.copy()
        app_env["API_URL"] = "http://127.0.0.1:8000"
        r2 = subprocess.run(["node", str(ROOT_DIR / "appium-tests" / "mobile-e2e-tests.js")], cwd=str(ROOT_DIR), env=app_env)
        results["2_appium_mobile_e2e"] = r2.returncode

        # 3. Security Assessment (SAST + DAST + Dependency Scan)
        print("\n>>> [3/4] Running Security Assessment (SAST + DAST + Dependencies)...")
        r3 = subprocess.run(
            [python_exe, str(ROOT_DIR / "security" / "run_security_assessment.py"), "--url", "http://127.0.0.1:8000"],
            cwd=str(ROOT_DIR),
        )
        results["3_security_assessment"] = r3.returncode

        # 4. Baseline Load Test (100 VUs, 60s)
        print(f"\n>>> [4/4] Running Baseline Load Test ({args.load_users} VUs, {args.load_duration}s)...")
        r4 = subprocess.run(
            [
                python_exe,
                str(BACKEND_DIR / "tests" / "load_test.py"),
                "--host",
                "http://127.0.0.1:8000",
                "--users",
                str(args.load_users),
                "--duration",
                str(args.load_duration),
            ],
            cwd=str(ROOT_DIR),
        )
        results["4_baseline_load_test"] = r4.returncode

    finally:
        for name, proc in [("Frontend", frontend_proc), ("Backend", backend_proc)]:
            if proc and proc.poll() is None:
                print(f"Stopping {name}...")
                proc.terminate()
                try:
                    proc.wait(timeout=5)
                except Exception:
                    proc.kill()

        for suffix in ("", "-wal", "-shm"):
            p = Path(str(temp_db) + suffix)
            if p.exists():
                try:
                    p.unlink()
                except Exception:
                    pass

    print("\n============================================================")
    print(" ALL 4 TEST SUITES EXECUTION SUMMARY")
    print("============================================================")
    failed_any = False
    for k, code in results.items():
        status = "PASSED" if code == 0 else f"FAILED (exit {code})"
        if code != 0:
            failed_any = True
        print(f" - {k}: {status}")
    print("============================================================")
    sys.exit(1 if failed_any else 0)


if __name__ == "__main__":
    main()
