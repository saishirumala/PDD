def test_register_user(client):
    response = client.post(
        "/api/auth/register",
        json={"name": "Alice Smith", "email": "alice@example.com", "password": "securepassword"}
    )
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "Alice Smith"
    assert data["email"] == "alice@example.com"
    assert "password_hash" not in data


def test_register_duplicate_email(client):
    # First register
    client.post(
        "/api/auth/register",
        json={"name": "Alice Smith", "email": "alice@example.com", "password": "securepassword"}
    )
    # Register duplicate
    response = client.post(
        "/api/auth/register",
        json={"name": "Alice Alternate", "email": "alice@example.com", "password": "otherpassword"}
    )
    assert response.status_code == 400
    assert "already exists" in response.json()["detail"]


def test_login_success(client):
    # Register first
    client.post(
        "/api/auth/register",
        json={"name": "Bob Jones", "email": "bob@example.com", "password": "bobpassword"}
    )
    # Login
    response = client.post(
        "/api/auth/login",
        json={"email": "bob@example.com", "password": "bobpassword"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


def test_login_invalid_credentials(client):
    response = client.post(
        "/api/auth/login",
        json={"email": "nonexistent@example.com", "password": "wrongpassword"}
    )
    assert response.status_code == 401
    assert "Incorrect email" in response.json()["detail"]


def test_login_wrong_password(client):
    # Register first
    client.post(
        "/api/auth/register",
        json={"name": "Bob Wrong", "email": "bob_wrong_pass@example.com", "password": "correct_pass"}
    )
    # Login with wrong password
    response = client.post(
        "/api/auth/login",
        json={"email": "bob_wrong_pass@example.com", "password": "wrong_password"}
    )
    assert response.status_code == 401
    assert "wrong" in response.json()["detail"].lower()


def test_read_user_me(client, auth_headers):
    response = client.get("/api/auth/me", headers=auth_headers)
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "testuser@example.com"
    assert data["name"] == "Test User"


def test_read_user_me_unauthorized(client):
    response = client.get("/api/auth/me")
    assert response.status_code == 401


def test_change_password_authenticated(client, auth_headers):
    res_bad = client.post(
        "/api/auth/change-password",
        json={"current_password": "WrongPassword", "new_password": "NewPassword123!"},
        headers=auth_headers
    )
    assert res_bad.status_code == 400

    res_ok = client.post(
        "/api/auth/change-password",
        json={"current_password": "Password123", "new_password": "NewPassword123!"},
        headers=auth_headers
    )
    assert res_ok.status_code == 200


def test_reset_password_requires_valid_token(client):
    client.post(
        "/api/auth/register",
        json={"name": "Reset User", "email": "reset_test@example.com", "password": "OldPassword123"},
    )
    # Missing token -> 422
    res_missing = client.post(
        "/api/auth/reset-password",
        json={"email": "reset_test@example.com", "new_password": "NewPassword123"},
    )
    assert res_missing.status_code == 422

    # Invalid token -> 400
    res_invalid = client.post(
        "/api/auth/reset-password",
        json={"email": "reset_test@example.com", "reset_token": "invalid_token_12345", "new_password": "NewPassword123"},
    )
    assert res_invalid.status_code == 400


def test_reset_password_single_use_and_change_password(client, db):
    client.post(
        "/api/auth/register",
        json={"name": "Token User", "email": "token_reset@example.com", "password": "InitialPass123"},
    )
    forgot_res = client.post("/api/auth/forgot-password", json={"email": "token_reset@example.com"})
    assert forgot_res.status_code == 200
    assert "reset_token" not in forgot_res.json()

    from app.models import User
    from app.utils.security import create_password_reset_token

    user = db.query(User).filter(User.email == "token_reset@example.com").first()
    tok = create_password_reset_token("token_reset@example.com", user.password_hash)

    res_ok = client.post(
        "/api/auth/reset-password",
        json={"email": "token_reset@example.com", "reset_token": tok, "new_password": "UpdatedPass123"},
    )
    assert res_ok.status_code == 200

    # Replay of same token must fail (single-use fingerprint invalidated)
    res_replay = client.post(
        "/api/auth/reset-password",
        json={"email": "token_reset@example.com", "reset_token": tok, "new_password": "AnotherPass123"},
    )
    assert res_replay.status_code == 400

    # Login with updated password and test authenticated change-password
    login_res = client.post(
        "/api/auth/login",
        json={"email": "token_reset@example.com", "password": "UpdatedPass123"},
    )
    assert login_res.status_code == 200
    headers = {"Authorization": f"Bearer {login_res.json()['access_token']}"}

    chg_bad = client.post(
        "/api/auth/change-password",
        json={"current_password": "WrongPassword", "new_password": "FinalPass123"},
        headers=headers,
    )
    assert chg_bad.status_code == 400

    chg_ok = client.post(
        "/api/auth/change-password",
        json={"current_password": "UpdatedPass123", "new_password": "FinalPass123"},
        headers=headers,
    )
    assert chg_ok.status_code == 200
