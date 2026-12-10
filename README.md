# QuickNoteApp

A simple, modern, responsive full-stack note-taking web application built with **Node.js**, **Express.js**, **SQLite (`better-sqlite3`)**, and **Vanilla HTML/CSS/JavaScript** for the VirtualWorks internship.

## Features

- Create, view, edit, and delete notes on a single dashboard page
- Permanent local storage in SQLite (`database/quicknotes.db`)
- Live search by note title or description
- Created and updated timestamps on every note
- Client-side and server-side input validation (prevents empty notes)
- Loading indicator, empty-state message, and success/error feedback banners
- Responsive layout for desktop and mobile screens

## Technologies Used

- **Frontend:** HTML5, CSS3, Vanilla JavaScript (Fetch API)
- **Backend:** Node.js, Express.js
- **Database:** SQLite with `better-sqlite3`
- **Dev Tooling:** `nodemon`

## Project Folder Structure

```text
QuickNoteApp/
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── database/
│   ├── db.js
│   └── quicknotes.db   (created automatically on startup)
├── routes/
│   └── notes.js
├── server.js
├── package.json
├── .gitignore
└── README.md
```

## Installation

1. Clone or download the repository.
2. Open a terminal in the `QuickNoteApp` folder.
3. Install dependencies:

```bash
npm install
```

## How SQLite Storage Works

When the server starts, `database/db.js` automatically:
1. Ensures the `database/` folder exists.
2. Creates/opens `database/quicknotes.db`.
3. Creates the `notes` table (`id`, `title`, `content`, `created_at`, `updated_at`) if it does not already exist.

All queries use prepared statements via `better-sqlite3`, so notes persist across server restarts and browser refreshes.

## Running the Application

Start the development server with automatic restarts:

```bash
npm run dev
```

Or run in standard mode:

```bash
npm start
```

Then open your browser and visit:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/notes` | Retrieve all notes (supports `?search=keyword`) |
| `GET` | `/api/notes/:id` | Retrieve a single note by ID |
| `POST` | `/api/notes` | Create a new note (`{ title, content }`) |
| `PUT` | `/api/notes/:id` | Update an existing note (`{ title, content }`) |
| `DELETE` | `/api/notes/:id` | Delete a note by ID |

## Screenshots

*(Add screenshots of your running QuickNoteApp dashboard here before submitting.)*

## GitHub Upload Instructions

1. Initialize Git in `QuickNoteApp`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: QuickNoteApp"
   ```
2. Create a new repository on GitHub (do not initialize it with a README).
3. Link your local folder to GitHub and push:
   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/QuickNoteApp.git
   git push -u origin main
   ```
4. Copy the repository URL from your browser's address bar for your internship submission.
