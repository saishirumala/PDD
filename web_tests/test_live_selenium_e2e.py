import os
import sys
import time
import datetime
import pytest
import requests
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.chrome.service import Service

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from pages.landing_page import LandingPage
from pages.auth_page import AuthPage
from pages.dashboard_page import DashboardPage
from generate_web_reports import (
    ensure_dirs,
    generate_excel_report,
    generate_html_report,
    generate_summary,
)

BASE_URL = os.getenv("BASE_URL", "https://saishirumala.github.io/PDD").rstrip("/")


@pytest.fixture(scope="class")
def driver_init(request):
    ensure_dirs()
    chrome_options = Options()
    chrome_options.add_argument("--headless=new")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")
    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--window-size=1920,1080")

    try:
        from webdriver_manager.chrome import ChromeDriverManager
        service = Service(ChromeDriverManager().install())
        driver = webdriver.Chrome(service=service, options=chrome_options)
    except Exception:
        driver = webdriver.Chrome(options=chrome_options)

    driver.implicitly_wait(10)
    request.cls.driver = driver
    request.cls.live_results = []
    request.cls.log_lines = [f"[{datetime.datetime.now().isoformat()}] Starting Live GitHub Pages Selenium E2E against {BASE_URL}"]
    yield driver

    # Write execution logs & reports from live run
    log_path = os.path.join("Test Results", "Logs", "live-selenium.log")
    with open(log_path, "w", encoding="utf-8") as lf:
        lf.write("\n".join(request.cls.log_lines) + "\n")

    if request.cls.live_results:
        generate_excel_report(request.cls.live_results, BASE_URL)
        generate_html_report(request.cls.live_results, BASE_URL)
        generate_summary(request.cls.live_results, BASE_URL)

    driver.quit()


@pytest.mark.usefixtures("driver_init")
class TestLiveSeleniumE2E:

    def _record(self, name, t0, status, error=""):
        dur = round(time.time() - t0, 2)
        ts = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.live_results.append({
            "name": name,
            "status": status,
            "duration": dur,
            "timestamp": ts,
            "error": error,
        })
        self.log_lines.append(f"[{ts}] {status} | {name} ({dur}s) {error}".strip())

    def test_01_verify_live_url_availability(self):
        """Verifies that the deployed GitHub Pages URL returns HTTP 200"""
        t0 = time.time()
        try:
            response = requests.get(BASE_URL, timeout=15)
            assert response.status_code == 200, f"Deployed URL {BASE_URL} returned status code {response.status_code}"
            self._record("Verify Deployed Live URL (HTTP 200)", t0, "PASSED")
        except Exception as e:
            self._record("Verify Deployed Live URL (HTTP 200)", t0, "FAILED", str(e))
            raise

    def test_02_landing_page_title_and_elements(self):
        """Tests that the live landing page loads and title/elements render correctly"""
        t0 = time.time()
        try:
            landing = LandingPage(self.driver, base_url=BASE_URL)
            landing.load()
            WebDriverWait(self.driver, 15).until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
            assert landing.get_title() != ""
            assert "Nutrition Analysis" in landing.get_hero_text()
            landing.save_screenshot("test_02_landing_page")
            self._record("Landing Page Rendering & Hero Elements", t0, "PASSED")
        except Exception as e:
            self._record("Landing Page Rendering & Hero Elements", t0, "FAILED", str(e))
            raise

    def test_03_auth_page_navigation(self):
        """Tests live navigation to the Auth page"""
        t0 = time.time()
        try:
            auth = AuthPage(self.driver, base_url=BASE_URL)
            auth.load()
            WebDriverWait(self.driver, 15).until(EC.presence_of_element_located(AuthPage.EMAIL_INPUT))
            auth.save_screenshot("test_03_auth_page")
            self._record("Auth Page Route Navigation", t0, "PASSED")
        except Exception as e:
            self._record("Auth Page Route Navigation", t0, "FAILED", str(e))
            raise

    def test_04_dashboard_page_navigation(self):
        """Tests live navigation to the protected Dashboard route (redirects to Auth when logged out)"""
        t0 = time.time()
        try:
            dashboard = DashboardPage(self.driver, base_url=BASE_URL)
            dashboard.load()
            WebDriverWait(self.driver, 15).until(EC.url_contains("/auth"))
            dashboard.save_screenshot("test_04_dashboard_page")
            self._record("Dashboard Protected Route Guard Navigation", t0, "PASSED")
        except Exception as e:
            self._record("Dashboard Protected Route Guard Navigation", t0, "FAILED", str(e))
            raise

    def test_05_privacy_and_terms_pages(self):
        """Tests live navigation to Privacy Policy and Terms of Service routes"""
        t0 = time.time()
        try:
            self.driver.get(f"{BASE_URL}/#/privacy")
            WebDriverWait(self.driver, 15).until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
            assert "Privacy Policy" in self.driver.find_element(By.TAG_NAME, "h1").text
            self.driver.get(f"{BASE_URL}/#/terms")
            WebDriverWait(self.driver, 15).until(EC.presence_of_element_located((By.TAG_NAME, "h1")))
            assert "Terms of Service" in self.driver.find_element(By.TAG_NAME, "h1").text
            self._record("Privacy & Terms Live Pages Verification", t0, "PASSED")
        except Exception as e:
            self._record("Privacy & Terms Live Pages Verification", t0, "FAILED", str(e))
            raise
