import json
import sqlite3
from pathlib import Path
from typing import List

from schemas import Explainer, StoredExplainer


DATABASE_PATH = Path(__file__).with_name("explainmotion.db")


def get_connection() -> sqlite3.Connection:
    """Create a SQLite connection with rows accessible by column name."""

    connection = sqlite3.connect(DATABASE_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    """Create the history table the first time the backend starts."""

    with get_connection() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS video_explainers (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                topic TEXT NOT NULL,
                definition TEXT NOT NULL,
                business_use_case TEXT NOT NULL,
                scenes_json TEXT NOT NULL,
                final_takeaway TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
            """
        )


def save_explainer(explainer: Explainer) -> StoredExplainer:
    """Persist one generated explainer and return it with database metadata."""

    scenes_json = json.dumps([scene.model_dump() for scene in explainer.scenes])

    with get_connection() as connection:
        cursor = connection.execute(
            """
            INSERT INTO video_explainers (
                topic,
                definition,
                business_use_case,
                scenes_json,
                final_takeaway
            )
            VALUES (?, ?, ?, ?, ?)
            """,
            (
                explainer.topic,
                explainer.definition,
                explainer.business_use_case,
                scenes_json,
                explainer.final_takeaway,
            ),
        )
        row = connection.execute(
            "SELECT * FROM video_explainers WHERE id = ?",
            (cursor.lastrowid,),
        ).fetchone()

    return row_to_explainer(row)


def list_history(limit: int = 20) -> List[StoredExplainer]:
    """Return recent explainers so the frontend can render a history sidebar."""

    with get_connection() as connection:
        rows = connection.execute(
            """
            SELECT *
            FROM video_explainers
            ORDER BY datetime(created_at) DESC, id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()

    return [row_to_explainer(row) for row in rows]


def row_to_explainer(row: sqlite3.Row) -> StoredExplainer:
    """Convert one SQLite row back into the API response model."""

    scenes = json.loads(row["scenes_json"])
    return StoredExplainer(
        id=row["id"],
        topic=row["topic"],
        definition=row["definition"],
        business_use_case=row["business_use_case"],
        scenes=scenes,
        final_takeaway=row["final_takeaway"],
        created_at=row["created_at"],
    )
