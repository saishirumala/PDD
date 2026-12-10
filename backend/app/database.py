import logging
from sqlalchemy import create_engine, event
from sqlalchemy.orm import declarative_base, sessionmaker
from app.config import settings

logger = logging.getLogger("nutriguide.database")

db_url = settings.effective_db_url

if db_url.startswith("postgres://"):
    db_url = db_url.replace("postgres://", "postgresql://", 1)

connect_args = {}
engine_kwargs = {}

if db_url.startswith("sqlite"):
    connect_args = {"check_same_thread": False, "timeout": 30}
    if db_url not in ("sqlite://", "sqlite:///:memory:"):
        engine_kwargs["pool_size"] = 50
        engine_kwargs["max_overflow"] = 100
        engine_kwargs["pool_timeout"] = 60
elif db_url.startswith("postgresql"):
    # Supabase PostgreSQL configuration
    engine_kwargs["pool_pre_ping"] = True
    engine_kwargs["pool_recycle"] = 300
    engine_kwargs["pool_size"] = 20
    engine_kwargs["max_overflow"] = 30

try:
    engine = create_engine(db_url, connect_args=connect_args, **engine_kwargs)
except Exception as e:
    logger.error(f"Failed to initialize database engine for {db_url}: {e}")
    # Fallback to local SQLite if primary connection fails
    fallback_url = "sqlite:///./nutriguide.db"
    logger.info(f"Falling back to local database: {fallback_url}")
    db_url = fallback_url
    engine = create_engine(fallback_url, connect_args={"check_same_thread": False, "timeout": 30})

if db_url.startswith("sqlite"):
    @event.listens_for(engine, "connect")
    def _set_sqlite_pragma(dbapi_connection, connection_record):
        cursor = dbapi_connection.cursor()
        cursor.execute("PRAGMA journal_mode=WAL;")
        cursor.execute("PRAGMA synchronous=NORMAL;")
        cursor.execute("PRAGMA busy_timeout=30000;")
        cursor.close()

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

