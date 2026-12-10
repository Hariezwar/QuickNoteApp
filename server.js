const express = require('express');
const path = require('path');
const notesRouter = require('./routes/notes');
const contractNotesRouter = require('./routes/contractNotes');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Handle malformed JSON bodies cleanly with 400
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Send JSON like {"text": "..."}' });
  }
  return next(err);
});

// Serve static frontend files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// Mount REST API routes for notes
app.use('/api/notes', notesRouter);
app.use('/notes', contractNotesRouter);

// Fallback for unknown API routes
app.use('/api', (req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.listen(PORT, () => {
  console.log(`QuickNoteApp server running at http://localhost:${PORT}`);
});
