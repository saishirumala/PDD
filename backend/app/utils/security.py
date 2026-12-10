from datetime import datetime, timedelta, timezone
from typing import Union, Any
import hashlib
import hmac
import secrets
import bcrypt
# Prevent passlib from raising a trapped AttributeError on bcrypt 4.x
if not hasattr(bcrypt, "__about__"):
    bcrypt.__about__ = type("about", (), {"__version__": getattr(bcrypt, "__version__", "4.0.0")})
from jose import jwt, JWTError
from passlib.context import CryptContext
from app.config import settings

# Setup password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password: str) -> str:
    return pwd_context.hash(password)

def create_access_token(subject: Union[str, Any], expires_delta: timedelta = None) -> str:
    now = datetime.now(timezone.utc)
    if expires_delta:
        expire = now + expires_delta
    else:
        expire = now + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode = {"exp": int(expire.timestamp()), "sub": str(subject)}
    encoded_jwt = jwt.encode(to_encode, settings.SECRET_KEY, algorithm="HS256")
    return encoded_jwt


def create_password_reset_token(email: str, current_password_hash: str, expires_minutes: int = 15) -> str:
    """Generates a single-use, short-lived signed JWT bound to the user's current password hash."""
    now = datetime.now(timezone.utc)
    expire = now + timedelta(minutes=expires_minutes)
    fp = hashlib.sha256(current_password_hash.encode("utf-8")).hexdigest()[:16]
    payload = {
        "exp": int(expire.timestamp()),
        "sub": email.strip().lower(),
        "purpose": "password_reset",
        "fp": fp,
        "jti": secrets.token_hex(8),
    }
    return jwt.encode(payload, settings.SECRET_KEY, algorithm="HS256")


def verify_password_reset_token(token: str, expected_email: str, current_password_hash: str) -> bool:
    """Validates signature, expiration, purpose, email subject, and single-use hash fingerprint."""
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
    except JWTError:
        return False

    if payload.get("purpose") != "password_reset":
        return False
    if (payload.get("sub") or "").lower() != expected_email.strip().lower():
        return False

    expected_fp = hashlib.sha256(current_password_hash.encode("utf-8")).hexdigest()[:16]
    token_fp = payload.get("fp") or ""
    return hmac.compare_digest(token_fp, expected_fp)
