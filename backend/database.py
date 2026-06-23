import json
import sqlite3
from pathlib import Path
from typing import Any

from schemas import ExplainerResponse, HistoryItem


BASE_DIR = Path(__file__).resolve().parent
DATABASE_PATH = BASE_DIR / "explainmotion.db"


def get_connection() -> sqlite3.Connection:
    """Create a SQLite connection with dictionary-like rows."""

    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    """Create the history table when the API server starts."""

    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS explainers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                topic TEXT NOT NULL,
                response_json TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
            """
        )
        connection.commit()


def save_explainer(explainer: ExplainerResponse) -> int:
    """Persist a generated explainer and return its database id."""

    payload = explainer.model_dump()
    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO explainers (topic, response_json)
            VALUES (?, ?)
            """,
            (explainer.topic, json.dumps(payload)),
        )
        connection.commit()
        return int(cursor.lastrowid)


def list_history(limit: int = 20) -> list[HistoryItem]:
    """Return the newest generated explainers for the sidebar."""

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT id, response_json, created_at
            FROM explainers
            ORDER BY id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()

    history: list[HistoryItem] = []
    for row in rows:
        response_data: dict[str, Any] = json.loads(row["response_json"])
        history.append(
            HistoryItem(
                id=row["id"],
                created_at=row["created_at"],
                explainer=ExplainerResponse.model_validate(response_data),
            )
        )
    return history
