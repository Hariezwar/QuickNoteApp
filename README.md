# 📝 QuickNote – Your Personal Digital Notebook

### Capture Your Thoughts. Save Your Ideas. Never Forget a Thing.

A simple, elegant, and responsive web-based note-taking application developed as part of the **VirtualWorks Full Stack Development Internship – Task 1**.

QuickNote allows users to write, save, view, search, edit, and delete personal notes through a single-page interface. It uses **Python Flask** for backend processing and **SQLite** for permanent database storage.

---

## 🌐 Live Application

<p align="center">
  <a href="https://quicknoteapp-7mi2.onrender.com">
    <img src="https://img.shields.io/badge/🚀_EXPLORE_QUICKNOTE-Live_Demo-6C4CE8?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Explore QuickNote Live Demo"/>
  </a>
</p>

<p align="center">
  <b>✨ Your Thoughts, Beautifully Organized.</b><br/>
  Experience QuickNote live and discover a simpler way to capture, manage, and organize your everyday ideas.
</p>

<p align="center">
  🔗 **Live Website:** <a href="https://quicknoteapp-7mi2.onrender.com">QuickNote – Open Application</a>
</p>

---

## 📌 1. Project Overview

QuickNote is a lightweight digital notebook designed to help users capture and manage their everyday thoughts, ideas, and reminders.

Users can enter a note, save it to the database, and instantly view their saved notes without refreshing the webpage.

The application demonstrates the integration of frontend technologies with a Python backend, REST API communication, and SQLite database management.

## 🎯 2. Project Objectives

- Develop a simple, user-friendly, one-page note-taking application.
- Implement a Python backend using Flask.
- Store notes permanently using an SQLite database.
- Create API routes to save and retrieve notes.
- Display saved notes dynamically without reloading the webpage.
- Display the newest notes first.
- Implement server-side validation to reject empty notes.
- Provide clear setup and execution instructions.

## ✨ 3. Key Features

- **Create Notes:** Write and save personal notes easily.
- **View Notes:** Display all previously saved notes.
- **Edit Notes:** Modify existing notes.
- **Delete Notes:** Remove unwanted notes with confirmation.
- **Live Search:** Find notes using keywords.
- **Persistent Storage:** Keep notes saved even after restarting the server.
- **Newest First:** Display the latest notes at the top.
- **Input Validation:** Prevent empty notes from being saved.
- **Responsive Interface:** Access the application on desktop and mobile devices.
- **Instant Updates:** Display changes without refreshing the webpage.

## 🛠️ 4. Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and API development |
| SQLite | Permanent database storage |
| HTML5 | Webpage structure |
| CSS3 | Styling and responsive design |
| JavaScript | Fetch API and dynamic updates |
| JSON | Frontend-backend data exchange |

## 📂 5. Project Folder Structure

```text
QuickNoteApp/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── static/
│   ├── index.html
│   ├── app.js
│   └── style.css
│
└── notes.db
```

**Note:** The `notes.db` SQLite database is automatically created when the application starts for the first time.

## ⚙️ 6. Installation and Setup

### Prerequisites

- Python 3.x
- pip (Python package manager)
- Antigravity IDE or any code editor
- A modern web browser

### Step 1: Clone the Repository

Open your terminal and execute:

```bash
git clone https://github.com/Hariezwar/QuickNoteApp.git
```

Navigate into the project directory:

```bash
cd QuickNoteApp
```

### Step 2: Install Dependencies

Install the required Python packages:

```bash
pip install -r requirements.txt
```

Alternatively:

```bash
pip install flask
```

### Step 3: Run the Application

Start the Flask development server:

```bash
python app.py
```

### Step 4: Open the Application

Open your browser and visit:

```text
http://127.0.0.1:5000
```

The QuickNote application will now be available.

## 🗄️ 7. Database Design

The application uses SQLite, a lightweight relational database that stores information locally in a single database file.

**Database Name:** `notes.db`

**Table Name:** `notes`

| Column | Data Type | Description |
|---|---|---|
| id | INTEGER | Primary key |
| text | TEXT | Stores the note content |
| created_at | TEXT | Stores the creation date and time |

### Database Operations

- Creates the database automatically when the application starts.
- Creates the notes table if it does not already exist.
- Uses parameterized SQL queries.
- Stores notes permanently.
- Retrieves notes in descending order of creation time.

## 🔗 8. API Documentation

The application uses Flask API routes to communicate between the frontend and backend.

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/notes` | Retrieves all saved notes |
| POST | `/notes` | Saves a new note |
| PUT | `/notes/<id>` | Updates an existing note |
| DELETE | `/notes/<id>` | Deletes a note |

### POST – Save a Note

**Endpoint:** `/notes`

**Request Body:**

```json
{
  "text": "Complete my internship project"
}
```

**Successful Response:**

```json
{
  "id": 1,
  "text": "Complete my internship project",
  "created_at": "2026-12-12 10:30:00"
}
```

**HTTP Status:** `201 Created`

### GET – Retrieve Notes

**Endpoint:** `/notes`

Returns all saved notes in JSON format, with the newest notes displayed first.

**HTTP Status:** `200 OK`

### Empty Note Validation

If the user attempts to save an empty note, the backend rejects the request.

**Example Response:**

```json
{
  "error": "Write something before saving."
}
```

**HTTP Status:** `400 Bad Request`

The backend performs this validation independently of browser-side validation.

## 🔄 9. Application Workflow

1. The user opens the QuickNote application.
2. The user enters a note in the text area.
3. The user clicks the Save Note button.
4. JavaScript sends a POST request using the Fetch API.
5. The Flask backend validates the submitted note.
6. The note is stored in the SQLite database.
7. The frontend retrieves the updated notes using a GET request.
8. The saved note appears on the same webpage without a page reload.

## 🧪 10. Testing and Validation

The following checks should be performed before submission:

| Test Case | Expected Result |
|---|---|
| Save a valid note | Note saved successfully |
| Retrieve saved notes | Notes displayed correctly |
| Submit an empty note | HTTP 400 response |
| Refresh the browser | Previously saved notes remain |
| Restart the server | Previously saved notes remain |
| Search for a note | Matching notes displayed |
| Edit a note | Updated content displayed |
| Delete a note | Selected note removed |

If the official `check_notes.py` checker is supplied separately, run:

```bash
python check_notes.py
```

After restarting the server, run:

```bash
python check_notes.py --after-restart
```

## 📸 11. Application Screenshots

### Screenshot 1 – Application Homepage

Displays the QuickNote homepage with its attractive interface, welcome section, search bar, and note creation area.

<img width="100%" alt="QuickNote Application Homepage" src="https://github.com/user-attachments/assets/29a92df7-8ed0-48b3-9b1c-0d2be1fda20d" />

---

### Screenshot 2 – Saving a Note

Demonstrates entering a note and successfully saving it to the application.

<img width="100%" alt="QuickNote Saving a Note" src="https://github.com/user-attachments/assets/a6e996e3-c105-4f05-8f03-f4a9fbd17cdf" />

---

### Screenshot 3 – Editing an Existing Note

Shows the editing interface where users can modify previously saved notes.

<img width="100%" alt="QuickNote Edit Note" src="https://github.com/user-attachments/assets/cb2c311d-0070-41d2-94eb-9969fb3abca9" />

---

### Screenshot 4 – Updating a Note

Demonstrates successfully updating an existing note and displaying the updated content.

<img width="100%" alt="QuickNote Updated Note" src="https://github.com/user-attachments/assets/ac073196-a9b3-4abb-984d-0722eedaa66b" />

---

### Screenshot 5 – Deleting a Note

Displays the successful deletion of a selected note from the saved notes section.

<img width="100%" alt="QuickNote Delete Note" src="https://github.com/user-attachments/assets/e218ebc9-9247-45d6-a49c-868ed0e113e5" />

---

## 🚀 12. Future Enhancements

- User authentication and personal accounts.
- Note categories and tags.
- Pinning important notes.
- Dark mode.
- Export notes as PDF.
- Cloud synchronization.

## 🎓 13. Internship Information

| Details | Information |
|---|---|
| Organization | VirtualWorks |
| Internship | Full Stack Development |
| Task Number | Task 1 |
| Project Title | Quick Note Application |
| Backend | Python Flask |
| Database | SQLite |
| Project Type | Full Stack Web Development |

## 🏁 14. Conclusion

The QuickNote Application demonstrates the development of a simple full-stack web application using Python Flask and SQLite.

It provides practical experience in backend development, REST API implementation, database operations, JSON communication, and dynamic frontend updates.

The project fulfills the core objectives of the VirtualWorks Full Stack Development Internship – Task 1 by providing a functional note-taking application with permanent storage and server-side validation.

---

<p align="center">
  <b>Developed with dedication as part of the VirtualWorks Full Stack Development Internship.</b>
</p>

<p align="center">
  ✨ <b>QuickNote – Your thoughts, always within reach.</b> ✨
</p>

<p align="center">
  <a href="https://quicknoteapp-7mi2.onrender.com">🚀 Visit QuickNote Live Application</a>
</p>
