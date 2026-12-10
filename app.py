"""Quick Notes Flask + SQLite application."""
import os
import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, jsonify, request

DB_PATH = Path(__file__).with_name("notes.db")
MAX_LENGTH = 1000

app = Flask(__name__)


def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with closing(get_db()) as conn, conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS notes (
                id INTEGER PRIMARY KEY,
                text TEXT NOT NULL,
                created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
            """
        )


@app.get("/")
def home():
    return app.send_static_file("index.html")


@app.get("/notes")
def list_notes():
    search = request.args.get("search", "").strip()
    with closing(get_db()) as conn:
        if search:
            pattern = f"%{search}%"
            rows = conn.execute(
                "SELECT id, text, created_at FROM notes WHERE text LIKE ? ORDER BY created_at DESC, id DESC",
                (pattern,),
            ).fetchall()
        else:
            rows = conn.execute(
                "SELECT id, text, created_at FROM notes ORDER BY created_at DESC, id DESC"
            ).fetchall()
    return jsonify([dict(row) for row in rows]), 200


@app.post("/notes")
def add_note():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": 'Send JSON like {"text": "..."}'}), 400

    raw_text = data.get("text")
    if not isinstance(raw_text, str):
        return jsonify({"error": "Write something before saving."}), 400

    text = raw_text.strip()
    if not text:
        return jsonify({"error": "Write something before saving."}), 400

    if len(text) > MAX_LENGTH:
        return jsonify({"error": f"Notes can be at most {MAX_LENGTH} characters."}), 400

    with closing(get_db()) as conn, conn:
        cursor = conn.execute("INSERT INTO notes (text) VALUES (?)", (text,))
        row = conn.execute(
            "SELECT id, text, created_at FROM notes WHERE id = ?",
            (cursor.lastrowid,),
        ).fetchone()

    return jsonify(dict(row)), 201


@app.put("/notes/<int:note_id>")
def update_note(note_id):
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"error": 'Send JSON like {"text": "..."}'}), 400

    raw_text = data.get("text")
    if not isinstance(raw_text, str) or not raw_text.strip():
        return jsonify({"error": "Write something before saving."}), 400

    text = raw_text.strip()
    if len(text) > MAX_LENGTH:
        return jsonify({"error": f"Notes can be at most {MAX_LENGTH} characters."}), 400

    with closing(get_db()) as conn, conn:
        cursor = conn.execute("UPDATE notes SET text = ? WHERE id = ?", (text, note_id))
        if cursor.rowcount == 0:
            return jsonify({"error": "Note not found."}), 404
        row = conn.execute(
            "SELECT id, text, created_at FROM notes WHERE id = ?",
            (note_id,),
        ).fetchone()

    return jsonify(dict(row)), 200


@app.delete("/notes/<int:note_id>")
def delete_note(note_id):
    with closing(get_db()) as conn, conn:
        cursor = conn.execute("DELETE FROM notes WHERE id = ?", (note_id,))
        if cursor.rowcount == 0:
            return jsonify({"error": "Note not found."}), 404

    return jsonify({"message": "Note deleted."}), 200


init_db()

if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=False, port=int(os.environ.get("PORT", "5000")))
