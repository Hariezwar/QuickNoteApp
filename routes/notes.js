const express = require('express');
const db = require('../database/db');

const router = express.Router();

// Helper to validate that a route :id parameter is a positive integer
function parseNoteId(idParam) {
  const id = Number(idParam);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

// GET /api/notes - Retrieve all notes (optionally filtered by ?search=...)
router.get('/', (req, res) => {
  try {
    const search = typeof req.query.search === 'string' ? req.query.search.trim() : '';

    if (search) {
      const pattern = `%${search}%`;
      const stmt = db.prepare(`
        SELECT id, title, content, created_at, updated_at
        FROM notes
        WHERE title LIKE ? OR content LIKE ?
        ORDER BY updated_at DESC, id DESC
      `);
      const notes = stmt.all(pattern, pattern);
      return res.status(200).json(notes);
    }

    const stmt = db.prepare(`
      SELECT id, title, content, created_at, updated_at
      FROM notes
      ORDER BY updated_at DESC, id DESC
    `);
    const notes = stmt.all();
    return res.status(200).json(notes);
  } catch (error) {
    console.error('Error fetching notes:', error);
    return res.status(500).json({ error: 'Failed to retrieve notes from the database.' });
  }
});

// GET /api/notes/:id - Retrieve a single note by ID
router.get('/:id', (req, res) => {
  const id = parseNoteId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid note ID.' });
  }

  try {
    const stmt = db.prepare(`
      SELECT id, title, content, created_at, updated_at
      FROM notes
      WHERE id = ?
    `);
    const note = stmt.get(id);

    if (!note) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    return res.status(200).json(note);
  } catch (error) {
    console.error('Error fetching note:', error);
    return res.status(500).json({ error: 'Failed to retrieve the note.' });
  }
});

// POST /api/notes - Create a new note
router.post('/', (req, res) => {
  const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
  const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

  if (!title || !content) {
    return res.status(400).json({ error: 'Both title and content are required.' });
  }

  try {
    const insertStmt = db.prepare(`
      INSERT INTO notes (title, content, created_at, updated_at)
      VALUES (?, ?, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)
    `);
    const result = insertStmt.run(title, content);

    const selectStmt = db.prepare(`
      SELECT id, title, content, created_at, updated_at
      FROM notes
      WHERE id = ?
    `);
    const createdNote = selectStmt.get(result.lastInsertRowid);

    return res.status(201).json(createdNote);
  } catch (error) {
    console.error('Error creating note:', error);
    return res.status(500).json({ error: 'Failed to save the note.' });
  }
});

// PUT /api/notes/:id - Update an existing note
router.put('/:id', (req, res) => {
  const id = parseNoteId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid note ID.' });
  }

  const title = typeof req.body.title === 'string' ? req.body.title.trim() : '';
  const content = typeof req.body.content === 'string' ? req.body.content.trim() : '';

  if (!title || !content) {
    return res.status(400).json({ error: 'Both title and content are required.' });
  }

  try {
    const updateStmt = db.prepare(`
      UPDATE notes
      SET title = ?, content = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `);
    const result = updateStmt.run(title, content, id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    const selectStmt = db.prepare(`
      SELECT id, title, content, created_at, updated_at
      FROM notes
      WHERE id = ?
    `);
    const updatedNote = selectStmt.get(id);

    return res.status(200).json(updatedNote);
  } catch (error) {
    console.error('Error updating note:', error);
    return res.status(500).json({ error: 'Failed to update the note.' });
  }
});

// DELETE /api/notes/:id - Delete a note
router.delete('/:id', (req, res) => {
  const id = parseNoteId(req.params.id);
  if (!id) {
    return res.status(400).json({ error: 'Invalid note ID.' });
  }

  try {
    const deleteStmt = db.prepare('DELETE FROM notes WHERE id = ?');
    const result = deleteStmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Note not found.' });
    }

    return res.status(200).json({ message: 'Note deleted successfully.' });
  } catch (error) {
    console.error('Error deleting note:', error);
    return res.status(500).json({ error: 'Failed to delete the note.' });
  }
});

module.exports = router;
