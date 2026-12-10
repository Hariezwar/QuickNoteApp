const express = require('express');
const db = require('../database/db');

const router = express.Router();

// GET /notes - Official API contract: return all notes, newest first
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT id, content AS text, created_at
      FROM notes
      ORDER BY created_at DESC, id DESC
    `);
    const notes = stmt.all();
    return res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching /notes:', error);
    return res.status(500).json({ error: 'Failed to retrieve notes.' });
  }
});

// POST /notes - Official API contract: create a note with {"text": "..."}
router.post('/', (req, res) => {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({ error: 'Send JSON like {"text": "..."}' });
  }

  const rawText = req.body.text;
  if (typeof rawText !== 'string') {
    return res.status(400).json({ error: 'Write something before saving.' });
  }

  const text = rawText.trim();
  if (!text) {
    return res.status(400).json({ error: 'Write something before saving.' });
  }

  if (text.length > 1000) {
    return res.status(400).json({ error: 'Notes can be at most 1000 characters.' });
  }

  try {
    const title = text.length > 60 ? `${text.slice(0, 57)}...` : text;
    const insertStmt = db.prepare(`
      INSERT INTO notes (title, content, created_at, updated_at)
      VALUES (?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `);
    const result = insertStmt.run(title, text);

    const selectStmt = db.prepare(`
      SELECT id, content AS text, created_at
      FROM notes
      WHERE id = ?
    `);
    const createdNote = selectStmt.get(result.lastInsertRowid);

    return res.status(201).json(createdNote);
  } catch (error) {
    console.error('Error creating /notes:', error);
    return res.status(500).json({ error: 'Failed to save the note.' });
  }
});

module.exports = router;
