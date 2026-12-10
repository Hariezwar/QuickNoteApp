const path = require('path');
const fs = require('fs');
const Database = require('better-sqlite3');

// Ensure the database directory exists before opening the database file
const dbDir = path.join(__dirname);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const dbPath = path.join(dbDir, 'quicknotes.db');
const db = new Database(dbPath);

// Enable Write-Ahead Logging for better concurrency and reliability
db.pragma('journal_mode = WAL');

// Create the notes table if it does not already exist
db.exec(`
  CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;
