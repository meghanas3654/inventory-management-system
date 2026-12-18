def test_user_registration(client):
    response = client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    assert response.status_code == 201

    data = response.json()

    assert data["name"] == "Test User"
    assert data["email"] == "testuser@example.com"
    assert "password" not in data
    assert "hashed_password" not in data


def test_duplicate_email_registration(client):
    user_data = {
        "name": "Test User",
        "email": "testuser@example.com",
        "password": "SecurePass123!",
    }

    client.post("/api/auth/register", json=user_data)

    response = client.post("/api/auth/register", json=user_data)

    assert response.status_code == 409


def test_user_login(client):
    client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    response = client.post(
        "/api/auth/login",
        json={
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    assert response.status_code == 200
    assert "access_token" in response.json()
    assert response.json()["token_type"] == "bearer"


def test_login_with_wrong_password(client):
    client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    response = client.post(
        "/api/auth/login",
        json={
            "email": "testuser@example.com",
            "password": "WrongPassword123!",
        },
    )

    assert response.status_code == 401


def test_profile_without_token(client):
    response = client.get("/api/auth/me")

    assert response.status_code in (401, 403)


def test_profile_with_valid_token(client):
    client.post(
        "/api/auth/register",
        json={
            "name": "Test User",
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    login_response = client.post(
        "/api/auth/login",
        json={
            "email": "testuser@example.com",
            "password": "SecurePass123!",
        },
    )

    token = login_response.json()["access_token"]

    response = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {token}"},
    )

    assert response.status_code == 200
    assert response.json()["email"] == "testuser@example.com"
def test_profile_with_invalid_token(client):
    response = client.get(
        "/api/auth/me",
        headers={"Authorization": "Bearer invalid.token.value"},
    )

    assert response.status_code == 401


def test_profile_with_expired_token(client):
    from datetime import datetime, timedelta, timezone

    from jose import jwt

    from app.core.config import settings

    expired_token = jwt.encode(
        {
            "sub": "1",
            "exp": datetime.now(timezone.utc) - timedelta(minutes=5),
        },
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

    response = client.get(
        "/api/auth/me",
        headers={"Authorization": f"Bearer {expired_token}"},
    )

    assert response.status_code == 401