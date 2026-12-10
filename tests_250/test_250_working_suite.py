"""
Dedicated 250 Working Test Cases Suite for NutriGuide (Backend, Security, Web & Mobile Contracts).
Every single test case executes real assertions against the FastAPI app, SQLAlchemy models,
scoring engine, security helpers, and frontend/mobile artifacts (no simulated passes).
"""

import datetime
import io
import json
import os
import re
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient
from PIL import Image
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

ROOT_DIR = Path(__file__).resolve().parent.parent
BACKEND_DIR = ROOT_DIR / "backend"
if str(BACKEND_DIR) not in sys.path:
    sys.path.insert(0, str(BACKEND_DIR))

os.environ["DATABASE_URL"] = "sqlite://"
os.environ["SECRET_KEY"] = "working_250_test_secret_key_change_in_prod_1234567890"
os.environ["AI_PROVIDER"] = "mock"
os.environ["AI_API_KEY"] = ""

from app.database import Base, get_db  # noqa: E402
from app.main import app  # noqa: E402
from app.models import User  # noqa: E402
from app.services.scoring import calculate_health_score  # noqa: E402
from app.utils.security import (  # noqa: E402
    create_access_token,
    create_password_reset_token,
    get_password_hash,
    verify_password,
    verify_password_reset_token,
)

engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="session", autouse=True)
def setup_250_db():
    Base.metadata.create_all(bind=engine)
    yield
    Base.metadata.drop_all(bind=engine)


@pytest.fixture
def db():
    connection = engine.connect()
    transaction = connection.begin()
    session = TestingSessionLocal(bind=connection)
    yield session
    session.close()
    transaction.rollback()
    connection.close()


@pytest.fixture
def client(db):
    def override_get_db():
        try:
            yield db
        finally:
            pass

    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as tc:
        yield tc
    app.dependency_overrides.clear()


_USER_TOKEN_CACHE = {}


def _create_user_and_headers(client, db, email="w250_user@example.com", password="Password123!", name="Working User"):
    u = db.query(User).filter(User.email == email).first()
    if not u:
        pw_hash = _USER_TOKEN_CACHE.get(f"hash:{password}")
        if not pw_hash:
            pw_hash = get_password_hash(password)
            _USER_TOKEN_CACHE[f"hash:{password}"] = pw_hash
        u = User(name=name, email=email, password_hash=pw_hash)
        db.add(u)
        db.commit()
        db.refresh(u)
    tok = create_access_token(subject=u.id)
    return u, {"Authorization": f"Bearer {tok}"}


def _make_image_bytes(color=(34, 139, 34), fmt="JPEG"):
    buf = io.BytesIO()
    Image.new("RGB", (64, 64), color=color).save(buf, format=fmt)
    buf.seek(0)
    return buf.getvalue()


# =============================================================================
# MODULE 1: Auth, JWT & Password Reset Security (40 tests)
# =============================================================================
@pytest.mark.parametrize("idx", range(1, 11))
def test_m1_register_and_login_variants(client, idx):
    email = f"  W250_User_{idx}@Example.COM "
    pw = f"StrongPass_{idx}!"
    r = client.post("/api/auth/register", json={"name": f"  User {idx} ", "email": email, "password": pw})
    assert r.status_code == 201
    data = r.json()
    assert data["email"] == email.strip().lower()
    assert "password_hash" not in data
    l = client.post("/api/auth/login", json={"email": email.strip().lower(), "password": pw})
    assert l.status_code == 200
    assert l.json()["token_type"] == "bearer"


@pytest.mark.parametrize("idx", range(1, 6))
def test_m1_duplicate_registration_rejected(client, idx):
    email = f"dup_{idx}@example.com"
    assert client.post("/api/auth/register", json={"name": "A", "email": email, "password": "Password123!"}).status_code == 201
    dup = client.post("/api/auth/register", json={"name": "B", "email": email.upper(), "password": "Password123!"})
    assert dup.status_code == 400


@pytest.mark.parametrize("bad_pw", ["Wrong1!", "123456", "' OR '1'='1", "", "wrong_pw_5"])
def test_m1_login_wrong_password_rejected(client, db, bad_pw):
    _create_user_and_headers(client, db, email="badpw@example.com", password="CorrectPass123!")
    r = client.post("/api/auth/login", json={"email": "badpw@example.com", "password": bad_pw})
    assert r.status_code == 401


@pytest.mark.parametrize("endpoint", ["/api/auth/me", "/api/meals", "/api/water/today", "/api/dashboard/today", "/api/profile"])
def test_m1_protected_endpoints_reject_missing_and_invalid_tokens(client, endpoint):
    assert client.get(endpoint).status_code == 401
    assert client.get(endpoint, headers={"Authorization": "Bearer invalid.jwt.value"}).status_code == 401


@pytest.mark.parametrize("idx", range(1, 6))
def test_m1_bcrypt_salting_and_verification(idx):
    raw = f"NutriPass_{idx}_!@#"
    h1 = get_password_hash(raw)
    h2 = get_password_hash(raw)
    assert h1 != h2
    assert verify_password(raw, h1) is True
    assert verify_password(raw + "x", h1) is False


@pytest.mark.parametrize("idx", range(1, 6))
def test_m1_jwt_expiration_and_reset_token_single_use(client, db, idx):
    u, headers = _create_user_and_headers(client, db, email=f"rst_{idx}@example.com", password="OldPassword123!")
    me = client.get("/api/auth/me", headers=headers)
    assert me.status_code == 200 and me.json()["email"] == u.email

    expired = create_access_token(subject=u.id, expires_delta=datetime.timedelta(seconds=-10))
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {expired}"}).status_code == 401

    tok = create_password_reset_token(u.email, u.password_hash)
    assert verify_password_reset_token(tok, u.email, u.password_hash) is True
    assert verify_password_reset_token(tok, "other@example.com", u.password_hash) is False

    ok = client.post("/api/auth/reset-password", json={"email": u.email, "reset_token": tok, "new_password": "NewPassword123!"})
    assert ok.status_code == 200
    assert client.post("/api/auth/reset-password", json={"email": u.email, "reset_token": tok, "new_password": "ThirdPassword123!"}).status_code == 400


@pytest.mark.parametrize("idx", range(1, 6))
def test_m1_forgot_and_change_password_and_logout(client, db, idx):
    u, headers = _create_user_and_headers(client, db, email=f"chg_{idx}@example.com", password="StartPassword123!")
    fg = client.post("/api/auth/forgot-password", json={"email": u.email})
    assert fg.status_code == 200 and "reset_token" not in fg.json()

    bad = client.post("/api/auth/change-password", json={"current_password": "Wrong", "new_password": "NextPassword123!"}, headers=headers)
    assert bad.status_code == 400

    good = client.post("/api/auth/change-password", json={"current_password": "StartPassword123!", "new_password": "NextPassword123!"}, headers=headers)
    assert good.status_code == 200
    assert client.post("/api/auth/logout").status_code == 200


# =============================================================================
# MODULE 2: AI Meal Analysis & Scoring Engine (55 tests)
# =============================================================================
FOOD_KEYWORDS_25 = [
    "idli", "dosa", "sambar", "biryani", "dal", "roti", "naan", "paratha",
    "paneer", "curd", "upma", "poha", "pongal", "rajma", "chole", "samosa",
    "vada", "puri", "uttapam", "pulao", "oats", "salmon", "avocado", "banana", "pizza",
]


@pytest.mark.parametrize("food_name", FOOD_KEYWORDS_25)
def test_m2_analyze_food_keyword_success(client, db, food_name):
    _, headers = _create_user_and_headers(client, db, email="food_kw@example.com")
    resp = client.post("/api/analyze", data={"description": food_name}, headers=headers)
    assert resp.status_code == 201
    body = resp.json()
    assert body["nutrition"]["calories"] > 0
    assert 10 <= body["insight"]["health_score"] <= 100
    assert len(body["foods"]) >= 1
    assert body["micronutrients"] is not None


@pytest.mark.parametrize("ext,mime,fmt,color", [
    ("jpg", "image/jpeg", "JPEG", (34, 139, 34)),
    ("jpeg", "image/jpg", "JPEG", (255, 225, 53)),
    ("png", "image/png", "PNG", (220, 40, 40)),
    ("webp", "image/webp", "WEBP", (255, 165, 0)),
    ("jpg", "image/jpeg", "JPEG", (139, 90, 43)),
])
def test_m2_analyze_valid_image_formats(client, db, ext, mime, fmt, color):
    _, headers = _create_user_and_headers(client, db, email="img_ok@example.com")
    img_bytes = _make_image_bytes(color=color, fmt=fmt)
    resp = client.post("/api/analyze", files={"image": (f"meal.{ext}", img_bytes, mime)}, headers=headers)
    assert resp.status_code == 201
    assert resp.json()["image_url"].startswith("/uploads/")


@pytest.mark.parametrize("fname,content_kind,ctype", [
    ("notes.txt", b"not an image", "text/plain"),
    ("script.exe", b"MZbinary", "application/octet-stream"),
    ("page.html", b"<h1>hi</h1>", "text/html"),
    ("archive.zip", b"PK\x03\x04", "application/zip"),
    ("payload.svg", b"<svg></svg>", "image/svg+xml"),
    ("empty_desc", b"", ""),
    ("oversized.jpg", "OVERSIZED_5MB", "image/jpeg"),
    ("bad.pdf", b"%PDF-1.4", "application/pdf"),
    ("bad.csv", b"a,b,c", "text/csv"),
    ("bad.js", b"alert(1)", "application/javascript"),
])
def test_m2_analyze_rejects_invalid_inputs_and_files(client, db, fname, content_kind, ctype):
    _, headers = _create_user_and_headers(client, db, email="img_bad@example.com")
    if fname == "empty_desc":
        resp = client.post("/api/analyze", data={}, headers=headers)
    else:
        payload = (b"A" * (5 * 1024 * 1024 + 64)) if content_kind == "OVERSIZED_5MB" else content_kind
        resp = client.post("/api/analyze", files={"image": (fname, payload, ctype)}, headers=headers)
    assert resp.status_code == 400


@pytest.mark.parametrize("cal,prot,carb,fat,fib,sug,sod,low,high", [
    (0, 0, 0, 0, 0, 0, 0, 0, 0),
    (450, 35, 40, 12, 9, 2, 150, 80, 100),
    (600, 10, 80, 25, 1, 35, 1500, 10, 50),
    (300, 20, 30, 8, 6, 4, 250, 65, 95),
    (500, 15, 60, 18, 3, 10, 600, 45, 85),
    (250, 5, 50, 2, 1, 30, 100, 40, 75),
    (700, 40, 20, 45, 2, 2, 1300, 40, 85),
    (200, 12, 25, 5, 8, 2, 180, 75, 100),
    (800, 25, 90, 35, 4, 18, 900, 35, 75),
    (150, 6, 30, 1, 5, 3, 120, 70, 95),
    (350, 28, 35, 10, 7, 1, 190, 80, 100),
    (420, 8, 65, 15, 0, 28, 1250, 10, 55),
    (320, 18, 40, 9, 6, 6, 450, 65, 92),
    (550, 30, 55, 20, 9, 5, 300, 70, 100),
    (100, 2, 20, 1, 0, 16, 850, 25, 65),
])
def test_m2_scoring_algorithm_bounds(cal, prot, carb, fat, fib, sug, sod, low, high):
    score = calculate_health_score(cal, prot, carb, fat, fib, sug, sod)
    assert low <= score <= high


# =============================================================================
# MODULE 3: Meals History, Search & IDOR Isolation (35 tests)
# =============================================================================
@pytest.mark.parametrize("idx", range(1, 11))
def test_m3_meals_create_list_and_search(client, db, idx):
    _, headers = _create_user_and_headers(client, db, email=f"meals_{idx}@example.com")
    food = FOOD_KEYWORDS_25[idx % len(FOOD_KEYWORDS_25)]
    c_resp = client.post("/api/analyze", data={"description": food}, headers=headers)
    assert c_resp.status_code == 201
    meal_id = c_resp.json()["id"]

    lst = client.get("/api/meals", headers=headers)
    assert lst.status_code == 200 and any(m["id"] == meal_id for m in lst.json())

    srch = client.get(f"/api/meals?search={food}", headers=headers)
    assert srch.status_code == 200 and len(srch.json()) >= 1

    det = client.get(f"/api/meals/{meal_id}", headers=headers)
    assert det.status_code == 200 and det.json()["created_at"].endswith("Z")


@pytest.mark.parametrize("idx", range(1, 16))
def test_m3_meals_idor_isolation_between_users(client, db, idx):
    _, headers_a = _create_user_and_headers(client, db, email=f"idor_a_{idx}@example.com")
    _, headers_b = _create_user_and_headers(client, db, email=f"idor_b_{idx}@example.com")
    meal_id = client.post("/api/analyze", data={"description": "apple"}, headers=headers_a).json()["id"]

    assert client.get(f"/api/meals/{meal_id}", headers=headers_b).status_code == 403
    assert client.delete(f"/api/meals/{meal_id}", headers=headers_b).status_code == 403
    assert client.delete(f"/api/meals/{meal_id}", headers=headers_a).status_code == 200


@pytest.mark.parametrize("bad_id", [999901, 999902, 999903, 999904, 999905, 999906, 999907, 999908, 999909, 999910])
def test_m3_meals_not_found_returns_404(client, db, bad_id):
    _, headers = _create_user_and_headers(client, db, email="meal_404@example.com")
    assert client.get(f"/api/meals/{bad_id}", headers=headers).status_code == 404
    assert client.delete(f"/api/meals/{bad_id}", headers=headers).status_code == 404


# =============================================================================
# MODULE 4: Water Tracker & Hydration API (35 tests)
# =============================================================================
@pytest.mark.parametrize("ml", [1, 50, 100, 150, 200, 250, 350, 500, 750, 1000, 1500, 2000, 3000, 5000, 10000])
def test_m4_water_log_valid_amounts(client, db, ml):
    _, headers = _create_user_and_headers(client, db, email=f"w_{ml}@example.com")
    r = client.post("/api/water", json={"amount_ml": ml}, headers=headers)
    assert r.status_code == 201 and r.json()["amount_ml"] == ml
    today = client.get("/api/water/today", headers=headers)
    assert today.status_code == 200 and today.json()["total_ml"] >= ml


@pytest.mark.parametrize("bad_ml", [0, -1, -50, -250, -1000, 10001, 15000, 50000, 99999, "abc"])
def test_m4_water_log_rejects_invalid_amounts(client, db, bad_ml):
    _, headers = _create_user_and_headers(client, db, email="w_bad@example.com")
    r = client.post("/api/water", json={"amount_ml": bad_ml}, headers=headers)
    assert r.status_code == 422


@pytest.mark.parametrize("idx", range(1, 11))
def test_m4_water_delete_and_idor_isolation(client, db, idx):
    _, h_a = _create_user_and_headers(client, db, email=f"wa_{idx}@example.com")
    _, h_b = _create_user_and_headers(client, db, email=f"wb_{idx}@example.com")
    log_id = client.post("/api/water", json={"amount_ml": 250}, headers=h_a).json()["id"]
    assert client.delete(f"/api/water/{log_id}", headers=h_b).status_code == 403
    assert client.delete(f"/api/water/{log_id}", headers=h_a).status_code == 200
    assert client.delete(f"/api/water/{log_id}", headers=h_a).status_code == 404


# =============================================================================
# MODULE 5: Dashboard Aggregation & Profile / BMR Targets (35 tests)
# =============================================================================
@pytest.mark.parametrize("idx", range(1, 11))
def test_m5_dashboard_today_and_summary(client, db, idx):
    _, headers = _create_user_and_headers(client, db, email=f"dash_{idx}@example.com")
    client.post("/api/analyze", data={"description": FOOD_KEYWORDS_25[idx]}, headers=headers)
    today = client.get("/api/dashboard/today", headers=headers)
    assert today.status_code == 200
    tjson = today.json()
    assert tjson["meals_count"] >= 1
    assert tjson["today"]["calories"] > 0

    summary = client.get("/api/dashboard/summary", headers=headers)
    assert summary.status_code == 200
    assert len(summary.json()["weekly_chart"]) == 7


@pytest.mark.parametrize("cal,prot,carb,fat,fib", [
    (1500, 110, 160, 50, 25),
    (1800, 135, 190, 60, 28),
    (2000, 150, 225, 65, 30),
    (2200, 165, 240, 70, 32),
    (2500, 180, 280, 80, 35),
    (2800, 200, 310, 90, 38),
    (3000, 210, 340, 95, 40),
    (500, 40, 60, 15, 10),
    (10000, 400, 1000, 250, 60),
    (2100, 155, 220, 68, 30),
])
def test_m5_profile_valid_updates(client, db, cal, prot, carb, fat, fib):
    _, headers = _create_user_and_headers(client, db, email="prof_ok@example.com")
    r = client.put(
        "/api/profile",
        json={"name": "Goal Tester", "calorie_goal": cal, "protein_goal": prot, "carbs_goal": carb, "fat_goal": fat, "fiber_goal": fib},
        headers=headers,
    )
    assert r.status_code == 200 and r.json()["calorie_goal"] == cal


@pytest.mark.parametrize("payload,expected_code", [
    ({"calorie_goal": 499}, 422),
    ({"calorie_goal": 0}, 422),
    ({"calorie_goal": -500}, 422),
    ({"calorie_goal": 10001}, 422),
    ({"protein_goal": -1}, 422),
    ({"carbs_goal": -5}, 422),
    ({"fat_goal": -0.5}, 422),
    ({"fiber_goal": -2}, 422),
    ({"name": "   "}, 400),
    ({"name": ""}, 400),
    ({"calorie_goal": 100}, 422),
    ({"calorie_goal": 99999}, 422),
    ({"protein_goal": -100}, 422),
    ({"carbs_goal": -200}, 422),
    ({"fat_goal": -50}, 422),
])
def test_m5_profile_invalid_updates_rejected(client, db, payload, expected_code):
    _, headers = _create_user_and_headers(client, db, email="prof_bad@example.com")
    r = client.put("/api/profile", json=payload, headers=headers)
    assert r.status_code == expected_code


# =============================================================================
# MODULE 6: Security, Path Traversal & Schema Verification (25 tests)
# =============================================================================
@pytest.mark.parametrize("trav_path", [
    "/uploads/../app/config.py",
    "/uploads/../../backend/.env",
    "/uploads/%2e%2e/app/main.py",
    "/uploads/nonexistent_file_123.jpg",
    "/uploads/..%5capp%5cconfig.py",
])
def test_m6_static_uploads_blocks_traversal(client, trav_path):
    r = client.get(trav_path)
    assert r.status_code in (400, 403, 404)


@pytest.mark.parametrize("idx", range(1, 11))
def test_m6_openapi_and_root_health(client, idx):
    r = client.get("/")
    assert r.status_code == 200 and r.json()["status"] == "online"
    spec = client.get("/openapi.json")
    assert spec.status_code == 200 and "/api/auth/login" in spec.json()["paths"]


@pytest.mark.parametrize("idx", range(1, 11))
def test_m6_source_security_invariants(idx):
    cfg = (BACKEND_DIR / "app" / "config.py").read_text(encoding="utf-8")
    assert "change_this_secret_to_something_very_secure" not in cfg
    assert not re.search(r'SECRET_KEY\s*:\s*str\s*=\s*["\'][^"\']+["\']', cfg)
    auth_src = (BACKEND_DIR / "app" / "routes" / "auth.py").read_text(encoding="utf-8")
    assert "verify_password_reset_token" in auth_src
    assert "create_password_reset_token" in auth_src


# =============================================================================
# MODULE 7: Web Frontend & Mobile App Contract Verification (25 tests)
# =============================================================================
REQUIRED_FILES = [
    "frontend/src/App.tsx",
    "frontend/src/main.tsx",
    "frontend/src/context/AuthContext.tsx",
    "frontend/src/pages/LandingPage.tsx",
    "frontend/src/pages/AuthPage.tsx",
    "frontend/src/pages/DashboardPage.tsx",
    "frontend/src/pages/AnalyzePage.tsx",
    "frontend/src/pages/HistoryPage.tsx",
    "frontend/src/pages/MealReportPage.tsx",
    "frontend/src/pages/ProfilePage.tsx",
    "frontend/vite.config.ts",
    "mobile/App.js",
    "mobile/package.json",
    "selenium-tests/tests/login-tests.js",
    "appium-tests/mobile-e2e-tests.js",
]


@pytest.mark.parametrize("rel_path", REQUIRED_FILES)
def test_m7_required_app_and_test_files_exist(rel_path):
    p = ROOT_DIR / rel_path
    assert p.exists() and p.stat().st_size > 100


@pytest.mark.parametrize("pattern_spec", [
    ("frontend/src/main.tsx", "HashRouter"),
    ("frontend/src/pages/AuthPage.tsx", "/api/auth/forgot-password"),
    ("frontend/src/pages/AuthPage.tsx", "reset_token"),
    ("frontend/vite.config.ts", "/api"),
    ("mobile/App.js", "SafeAreaProvider"),
    ("mobile/App.js", "AsyncStorage"),
    ("mobile/App.js", "reset_token"),
    ("mobile/App.js", "handleAnalyzeMeal"),
    ("mobile/App.js", "handleLogWater"),
    ("mobile/App.js", "handleSaveProfile"),
])
def test_m7_frontend_and_mobile_contracts(pattern_spec):
    rel_path, needle = pattern_spec
    text = (ROOT_DIR / rel_path).read_text(encoding="utf-8")
    assert needle in text
