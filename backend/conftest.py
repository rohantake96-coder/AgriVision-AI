"""Use isolated, non-production settings for the backend test suite."""

import os

os.environ["DATABASE_URL"] = "sqlite:///./test.db"
os.environ["SECRET_KEY"] = "test-only-secret-key-not-for-real-deployments"
os.environ["ALGORITHM"] = "HS256"
