const API_URL = '/api/notes';

// DOM Elements
const noteForm = document.getElementById('note-form');
const formHeading = document.getElementById('form-heading');
const noteIdInput = document.getElementById('note-id');
const noteTitleInput = document.getElementById('note-title');
const noteContentInput = document.getElementById('note-content');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const searchInput = document.getElementById('search-input');
const notesGrid = document.getElementById('notes-grid');
const notesCount = document.getElementById('notes-count');
const loadingIndicator = document.getElementById('loading-indicator');
const emptyState = document.getElementById('empty-state');
const statusBanner = document.getElementById('status-banner');

let bannerTimeout = null;
let searchTimeout = null;

// Show a temporary success or error message
function showStatus(message, type = 'success') {
  statusBanner.textContent = message;
  statusBanner.className = `status-banner ${type}`;

  if (bannerTimeout) {
    clearTimeout(bannerTimeout);
  }

  bannerTimeout = setTimeout(() => {
    statusBanner.classList.add('hidden');
  }, 4000);
}

// Toggle loading indicator
function setLoading(isLoading) {
  if (isLoading) {
    loadingIndicator.classList.remove('hidden');
  } else {
    loadingIndicator.classList.add('hidden');
  }
}

// Format SQLite UTC timestamp into a readable local date & time
function formatTimestamp(timestamp) {
  if (!timestamp) return '';
  // SQLite CURRENT_TIMESTAMP is "YYYY-MM-DD HH:MM:SS" in UTC
  const isoString = timestamp.includes('T') ? timestamp : timestamp.replace(' ', 'T') + 'Z';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return timestamp;
  return date.toLocaleString();
}

// Fetch and render notes from the backend
async function loadNotes(searchQuery = '') {
  setLoading(true);
  try {
    const url = searchQuery
      ? `${API_URL}?search=${encodeURIComponent(searchQuery)}`
      : API_URL;

    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to load notes.');
    }

    renderNotes(data);
  } catch (error) {
    showStatus(error.message || 'Could not load notes.', 'error');
  } finally {
    setLoading(false);
  }
}

// Render note cards into the grid
function renderNotes(notes) {
  notesGrid.innerHTML = '';
  notesCount.textContent = `${notes.length} ${notes.length === 1 ? 'note' : 'notes'}`;

  if (notes.length === 0) {
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');

  notes.forEach((note) => {
    const card = document.createElement('article');
    card.className = 'card note-card';

    const body = document.createElement('div');
    const titleEl = document.createElement('h3');
    titleEl.className = 'note-title';
    titleEl.textContent = note.title;

    const contentEl = document.createElement('p');
    contentEl.className = 'note-content';
    contentEl.textContent = note.content;

    body.appendChild(titleEl);
    body.appendChild(contentEl);

    const footer = document.createElement('div');
    const metaEl = document.createElement('div');
    metaEl.className = 'note-meta';

    const createdEl = document.createElement('span');
    createdEl.textContent = `Created: ${formatTimestamp(note.created_at)}`;
    metaEl.appendChild(createdEl);

    if (note.updated_at && note.updated_at !== note.created_at) {
      const updatedEl = document.createElement('span');
      updatedEl.textContent = `Updated: ${formatTimestamp(note.updated_at)}`;
      metaEl.appendChild(updatedEl);
    }

    const actionsEl = document.createElement('div');
    actionsEl.className = 'note-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-secondary btn-sm';
    editBtn.textContent = 'Edit';
    editBtn.addEventListener('click', () => startEditNote(note));

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'btn btn-danger btn-sm';
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => deleteNote(note.id));

    actionsEl.appendChild(editBtn);
    actionsEl.appendChild(deleteBtn);

    footer.appendChild(metaEl);
    footer.appendChild(actionsEl);

    card.appendChild(body);
    card.appendChild(footer);
    notesGrid.appendChild(card);
  });
}

// Populate form to edit an existing note
function startEditNote(note) {
  noteIdInput.value = note.id;
  noteTitleInput.value = note.title;
  noteContentInput.value = note.content;
  formHeading.textContent = 'Edit Note';
  submitBtn.textContent = 'Update Note';
  cancelBtn.classList.remove('hidden');
  noteTitleInput.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Reset form back to create mode
function resetForm() {
  noteForm.reset();
  noteIdInput.value = '';
  formHeading.textContent = 'Create a New Note';
  submitBtn.textContent = 'Save Note';
  cancelBtn.classList.add('hidden');
}

// Handle form submission (create or update)
noteForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const id = noteIdInput.value.trim();
  const title = noteTitleInput.value.trim();
  const content = noteContentInput.value.trim();

  if (!title || !content) {
    showStatus('Please enter both a title and a description.', 'error');
    return;
  }

  submitBtn.disabled = true;
  setLoading(true);

  try {
    const isEditing = Boolean(id);
    const url = isEditing ? `${API_URL}/${id}` : API_URL;
    const method = isEditing ? 'PUT' : 'POST';

    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, content }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to save note.');
    }

    showStatus(
      isEditing ? 'Note updated successfully!' : 'Note saved successfully!',
      'success'
    );
    resetForm();
    await loadNotes(searchInput.value.trim());
  } catch (error) {
    showStatus(error.message || 'An error occurred while saving.', 'error');
  } finally {
    submitBtn.disabled = false;
    setLoading(false);
  }
});

// Cancel editing
cancelBtn.addEventListener('click', () => {
  resetForm();
});

// Delete a note with confirmation
async function deleteNote(id) {
  const confirmed = window.confirm('Are you sure you want to delete this note?');
  if (!confirmed) return;

  setLoading(true);
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'DELETE',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to delete note.');
    }

    if (noteIdInput.value === String(id)) {
      resetForm();
    }

    showStatus('Note deleted successfully.', 'success');
    await loadNotes(searchInput.value.trim());
  } catch (error) {
    showStatus(error.message || 'Could not delete note.', 'error');
  } finally {
    setLoading(false);
  }
}

// Live search with a short debounce
searchInput.addEventListener('input', () => {
  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }
  searchTimeout = setTimeout(() => {
    loadNotes(searchInput.value.trim());
  }, 250);
});

// Initial load when the page opens
document.addEventListener('DOMContentLoaded', () => {
  loadNotes();
});
