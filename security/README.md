# NutriGuide Automated Testing & Security Assessment Guide

This repository contains 4 integrated automated testing and security verification suites, along with GitHub Actions CI/CD workflows that publish downloadable Excel (`.xlsx`) artifacts.

## 1. Selenium Web E2E Suite (`selenium-tests/tests/login-tests.js`)
- **Cases:** 310 test cases covering Landing, Legal routes, Protected Route Guards, Login Validation & Auth, Signup Flow, Dashboard & Water Tracker, Meal Analyzer & History, and Profile BMR/TDEE Calculator.
- **Run locally:**
  ```bash
  # Terminal 1: Start Backend
  cd backend && uvicorn app.main:app --port 8000
  # Terminal 2: Start Frontend
  cd frontend && npm run dev
  # Terminal 3: Run Selenium Suite
  cd selenium-tests && npm install && node tests/login-tests.js
  ```
- **Outputs:**
  - `selenium-tests/reports/Selenium_Web_E2E_Report.xlsx`
  - `Test Results/Excel/Selenium_Web_E2E_Report.xlsx`

## 2. Appium Mobile E2E Suite (`appium-tests/mobile-e2e-tests.js`)
- **Cases:** 310 test cases covering `mobile/App.js` React Native components, Auth, Session Persistence, Water Tracker, AI Camera/Gallery Meal Analysis, History Search, and Profile Settings.
- **Run locally:**
  ```bash
  cd appium-tests && npm install && node mobile-e2e-tests.js
  ```
  - Set `APPIUM_LIVE=true` when an Appium server (`127.0.0.1:4723`) and Android emulator/device are connected; otherwise it runs in Headless Mobile Integration + Bundle Verification mode against the live backend API.
- **Outputs:**
  - `appium-tests/reports/Appium_Mobile_E2E_Report.xlsx`
  - `Test Results/Excel/Appium_Mobile_E2E_Report.xlsx`

## 3. Security Assessment (`security/run_security_assessment.py`)
- **Phases:** Automatic backend stack discovery, API endpoint discovery, SAST source analysis, non-destructive DAST probes, and dependency/secret auditing.
- **Run locally:**
  ```bash
  python security/run_security_assessment.py --url http://127.0.0.1:8000
  ```
  Add `--fail-on-critical` to enforce a CI quality gate that fails only on Critical findings.
- **Outputs (`Vulnerability Test Results/`):**
  - `security-review.md`
  - `executive-summary.md`
  - `dependency-report.md`
  - `endpoint-inventory.xlsx` (4 sheets: Security Findings, Endpoint Inventory, Dependency Vulnerabilities, Risk Summary)
  - `findings.xlsx` (4 sheets: Security Findings, Endpoint Inventory, Dependency Vulnerabilities, Risk Summary)

## 4. Baseline Load Test (`backend/tests/load_test.py`)
- **Configuration:** 100 concurrent virtual users running continuously for 60 seconds, measuring RPS and Min/Avg/Max/P50/P90/P95/P99 latency.
- **Run locally:**
  ```bash
  python backend/tests/load_test.py --host http://127.0.0.1:8000 --users 100 --duration 60
  ```
- **Output:** `Test Results/Excel/Baseline_Load_Test_Report.xlsx`

## 5. GitHub Actions Workflows
- `.github/workflows/security-review.yml`: Automated backend detection, Semgrep, Trivy, Gitleaks, Dependency Review, pip-audit, DAST, and Security Excel/Markdown artifact uploads.
- `.github/workflows/all-tests-pipeline.yml`: Runs all 4 suites and bundles every `.xlsx` report into a single downloadable artifact named **`All-Test-Excel-Reports`**.
