import datetime
import json
from pathlib import Path
import pytest

ROOT_DIR = Path(__file__).resolve().parent.parent
RESULTS_LOG_PATH = ROOT_DIR / "Test Results" / "Logs" / "working_250_results.json"
COLLECTED_RESULTS = []


@pytest.hookimpl(hookwrapper=True)
def pytest_runtest_makereport(item, call):
    outcome = yield
    rep = outcome.get_result()
    if rep.when == "call":
        COLLECTED_RESULTS.append({
            "nodeid": item.nodeid,
            "name": item.name,
            "status": "PASSED" if rep.passed else "FAILED",
            "duration_ms": round(rep.duration * 1000, 2),
            "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S"),
        })


def pytest_sessionfinish(session, exitstatus):
    if COLLECTED_RESULTS:
        RESULTS_LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
        RESULTS_LOG_PATH.write_text(json.dumps(COLLECTED_RESULTS, indent=2), encoding="utf-8")
