async function api(method, url, body) {
  const options = { method, headers: {} };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }
  try {
    const res = await fetch(url, options);
    const data = await res.json().catch(() => null);
    return { ok: res.ok, status: res.status, data };
  } catch (err) {
    return { ok: false, status: 0, data: { error: "Cannot reach the server. Is it running?" } };
  }
}

function errorText(data) {
  if (data && typeof data.error === "string") return data.error;
  if (data && data.errors && typeof data.errors === "object") return Object.values(data.errors).join(" ");
  return "Something went wrong. Please try again.";
}

const form = document.getElementById("note-form");
const formHeading = document.getElementById("form-heading");
const noteIdInput = document.getElementById("note-id");
const textBox = document.getElementById("note-text");
const charCount = document.getElementById("char-count");
const saveButton = document.getElementById("save");
const cancelBtn = document.getElementById("cancel-btn");
const searchInput = document.getElementById("search-input");
const message = document.getElementById("message");
const list = document.getElementById("notes");
const notesCount = document.getElementById("notes-count");
const loadingIndicator = document.getElementById("loading-indicator");
const empty = document.getElementById("empty");

let messageTimer = null;
let searchTimer = null;

function showMessage(text, isError) {
  message.textContent = text;
  message.className = `status-banner ${isError ? "error" : "success"}`;
  if (messageTimer) clearTimeout(messageTimer);
  messageTimer = setTimeout(() => {
    message.classList.add("hidden");
  }, 4000);
}

function setLoading(isLoading) {
  loadingIndicator.classList.toggle("hidden", !isLoading);
}

function formatTimestamp(timestamp) {
  if (!timestamp) return "";
  const iso = timestamp.includes("T") ? timestamp : `${timestamp.replace(" ", "T")}Z`;
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? timestamp : date.toLocaleString();
}

function updateCharCount() {
  charCount.textContent = `${textBox.value.length} / 1000`;
}

function startEdit(note) {
  noteIdInput.value = note.id;
  textBox.value = note.text;
  updateCharCount();
  formHeading.textContent = "Edit Note";
  saveButton.textContent = "Update Note";
  cancelBtn.classList.remove("hidden");
  textBox.focus();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function resetForm() {
  form.reset();
  noteIdInput.value = "";
  updateCharCount();
  formHeading.textContent = "Create a New Note";
  saveButton.textContent = "Save Note";
  cancelBtn.classList.add("hidden");
}

function renderNotes(notes) {
  list.replaceChildren();
  notesCount.textContent = `${notes.length} ${notes.length === 1 ? "note" : "notes"}`;
  empty.classList.toggle("hidden", notes.length > 0);

  for (const note of notes) {
    const li = document.createElement("li");
    li.className = "card note-card";

    const textEl = document.createElement("p");
    textEl.className = "note-text";
    textEl.textContent = note.text;

    const footer = document.createElement("div");
    const metaEl = document.createElement("div");
    metaEl.className = "note-meta";
    metaEl.textContent = `Created: ${formatTimestamp(note.created_at)}`;

    const actions = document.createElement("div");
    actions.className = "note-actions";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-secondary btn-sm";
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () => startEdit(note));

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger btn-sm";
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteNote(note.id));

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    footer.appendChild(metaEl);
    footer.appendChild(actions);

    li.appendChild(textEl);
    li.appendChild(footer);
    list.appendChild(li);
  }
}

async function loadNotes(searchQuery = "") {
  setLoading(true);
  const url = searchQuery
    ? `/notes?search=${encodeURIComponent(searchQuery)}`
    : "/notes";
  const result = await api("GET", url);
  setLoading(false);

  if (result.ok) {
    renderNotes(result.data);
  } else {
    showMessage(errorText(result.data), true);
  }
}

async function deleteNote(id) {
  if (!window.confirm("Are you sure you want to delete this note?")) return;
  setLoading(true);
  const result = await api("DELETE", `/notes/${id}`);
  setLoading(false);

  if (result.ok) {
    if (noteIdInput.value === String(id)) resetForm();
    showMessage("Note deleted.", false);
    await loadNotes(searchInput.value.trim());
  } else {
    showMessage(errorText(result.data), true);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  saveButton.disabled = true;

  const id = noteIdInput.value.trim();
  const isEditing = Boolean(id);
  const result = await api(
    isEditing ? "PUT" : "POST",
    isEditing ? `/notes/${id}` : "/notes",
    { text: textBox.value }
  );

  if (result.ok) {
    resetForm();
    showMessage(isEditing ? "Note updated!" : "Note saved!", false);
    await loadNotes(searchInput.value.trim());
  } else {
    showMessage(errorText(result.data), true);
  }

  saveButton.disabled = false;
});

cancelBtn.addEventListener("click", resetForm);
textBox.addEventListener("input", updateCharCount);
searchInput.addEventListener("input", () => {
  if (searchTimer) clearTimeout(searchTimer);
  searchTimer = setTimeout(() => {
    loadNotes(searchInput.value.trim());
  }, 250);
});

updateCharCount();
loadNotes();
