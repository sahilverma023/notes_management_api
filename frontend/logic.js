
/* =====================================
   1. DOM ELEMENTS
===================================== */

const notesGrid = document.getElementById("notesGrid");
const noteModal = document.getElementById("noteModal");
const noteForm = document.getElementById("noteForm");

const noteTitle = document.getElementById("noteTitle");
const noteContent = document.getElementById("noteContent");
const noteCategory = document.getElementById("noteCategory");

const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");

const emptyState = document.getElementById("emptyState");
const modalTitle = document.getElementById("modalTitle");

const toast = document.getElementById("toast");


/* =====================================
   2. APPLICATION STATE
===================================== */

// Load notes from Local Storage
let notes = JSON.parse(localStorage.getItem("notes")) || [];

// Currently editing note ID
let editingNoteId = null;

// Current filter
let currentFilter = "all";

// Current category
let currentCategory = null;


/* =====================================
   3. SAVE NOTES
===================================== */

function saveNotes() {

    localStorage.setItem("notes", JSON.stringify(notes));

}


/* =====================================
   4. SHOW NOTIFICATION
===================================== */

let toastTimer;

function showToast(message) {

    toast.textContent = message;

    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2500);

}


/* =====================================
   5. FORMAT DATE
===================================== */

function formatDate(date) {

    return new Date(date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

}


/* =====================================
   6. RENDER NOTES
===================================== */

function renderNotes() {

    let filteredNotes = [...notes];

    // Filter pinned notes
    if (currentFilter === "pinned") {

        filteredNotes = filteredNotes.filter(
            note => note.isPinned
        );

    }

    // Filter by category
    if (currentCategory) {

        filteredNotes = filteredNotes.filter(
            note => note.category === currentCategory
        );

    }

    // Search notes
    const searchTerm = searchInput.value.trim().toLowerCase();

    if (searchTerm) {

        filteredNotes = filteredNotes.filter(note =>

            note.title.toLowerCase().includes(searchTerm) ||

            note.content.toLowerCase().includes(searchTerm) ||

            note.category.toLowerCase().includes(searchTerm)

        );

    }

    // Sorting
    const sortType = sortSelect.value;

    if (sortType === "newest") {

        filteredNotes.sort(
            (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
        );

    } else if (sortType === "oldest") {

        filteredNotes.sort(
            (a, b) => new Date(a.updatedAt) - new Date(b.updatedAt)
        );

    } else if (sortType === "az") {

        filteredNotes.sort(
            (a, b) => a.title.localeCompare(b.title)
        );

    }

    // Update statistics
    document.getElementById("totalStat").textContent = notes.length;

    document.getElementById("pinnedStat").textContent =
        notes.filter(note => note.isPinned).length;

    document.getElementById("categoryStat").textContent =
        new Set(notes.map(note => note.category)).size;

    document.getElementById("allCount").textContent = notes.length;

    // Clear previous notes
    notesGrid.innerHTML = "";

    // Empty state
    emptyState.hidden = filteredNotes.length !== 0;

    if (filteredNotes.length === 0) {
        return;
    }

    // Create note cards
    filteredNotes.forEach(note => {

        const card = document.createElement("article");

        card.className = "note-card";

        // Use textContent to safely display user-entered content
        const top = document.createElement("div");
        top.className = "note-top";

        const category = document.createElement("span");
        category.className = "note-category";
        category.textContent = note.category;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const pinBtn = document.createElement("button");
        pinBtn.type = "button";
        pinBtn.textContent = note.isPinned ? "★" : "☆";
        pinBtn.title = note.isPinned ? "Unpin note" : "Pin note";
        pinBtn.setAttribute("aria-label", pinBtn.title);

        pinBtn.addEventListener("click", () => {
            togglePin(note.id);
        });

        const editBtn = document.createElement("button");
        editBtn.type = "button";
        editBtn.textContent = "✎";
        editBtn.title = "Edit note";
        editBtn.setAttribute("aria-label", "Edit note");

        editBtn.addEventListener("click", () => {
            openEditModal(note.id);
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.type = "button";
        deleteBtn.textContent = "×";
        deleteBtn.title = "Delete note";
        deleteBtn.setAttribute("aria-label", "Delete note");

        deleteBtn.addEventListener("click", () => {
            deleteNote(note.id);
        });

        actions.append(pinBtn, editBtn, deleteBtn);
        top.append(category, actions);

        const title = document.createElement("h3");
        title.textContent = note.title;

        const content = document.createElement("p");
        content.className = "note-content";
        content.textContent = note.content;

        const date = document.createElement("div");
        date.className = "note-date";
        date.textContent = "Updated " + formatDate(note.updatedAt);

        card.append(top, title, content, date);

        notesGrid.appendChild(card);

    });

}


/* =====================================
   7. OPEN CREATE NOTE MODAL
===================================== */

function openCreateModal() {

    editingNoteId = null;

    noteForm.reset();

    modalTitle.textContent = "Create a Note";

    document.getElementById("saveBtn").textContent = "Save Note";

    noteModal.hidden = false;

    noteTitle.focus();

}


/* =====================================
   8. CREATE / UPDATE NOTE
===================================== */

noteForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = noteTitle.value.trim();

    const content = noteContent.value.trim();

    const category = noteCategory.value;

    if (!title || !content) {

        showToast("Please fill in all fields.");

        return;

    }

    const now = new Date().toISOString();

    if (editingNoteId !== null) {

        // Update existing note

        const note = notes.find(
            item => item.id === editingNoteId
        );

        if (note) {

            note.title = title;
            note.content = content;
            note.category = category;
            note.updatedAt = now;

            showToast("Note updated successfully!");

        }

    } else {

        // Create new note

        const newNote = {

            id: crypto.randomUUID(),

            title: title,

            content: content,

            category: category,

            isPinned: false,

            createdAt: now,

            updatedAt: now

        };

        notes.unshift(newNote);

        showToast("Note created successfully!");

    }

    saveNotes();

    renderNotes();

    closeModal();

});


/* =====================================
   9. EDIT NOTE
===================================== */

function openEditModal(id) {

    const note = notes.find(
        item => item.id === id
    );

    if (!note) return;

    editingNoteId = id;

    noteTitle.value = note.title;

    noteContent.value = note.content;

    noteCategory.value = note.category;

    modalTitle.textContent = "Edit Note";

    document.getElementById("saveBtn").textContent = "Update Note";

    noteModal.hidden = false;

    noteTitle.focus();

}


/* =====================================
   10. DELETE NOTE
===================================== */

function deleteNote(id) {

    const confirmed = confirm(
        "Are you sure you want to delete this note?"
    );

    if (!confirmed) return;

    notes = notes.filter(
        note => note.id !== id
    );

    saveNotes();

    renderNotes();

    showToast("Note deleted successfully!");

}


/* =====================================
   11. PIN / UNPIN NOTE
===================================== */

function togglePin(id) {

    const note = notes.find(
        item => item.id === id
    );

    if (!note) return;

    note.isPinned = !note.isPinned;

    note.updatedAt = new Date().toISOString();

    saveNotes();

    renderNotes();

    showToast(
        note.isPinned ? "Note pinned!" : "Note unpinned!"
    );

}


/* =====================================
   12. CLOSE MODAL
===================================== */

function closeModal() {

    noteModal.hidden = true;

    noteForm.reset();

    editingNoteId = null;

}

document.getElementById("closeModal")
    .addEventListener("click", closeModal);

document.getElementById("cancelBtn")
    .addEventListener("click", closeModal);

// Close when clicking outside modal
noteModal.addEventListener("click", event => {

    if (event.target === noteModal) {
        closeModal();
    }

});

// Close using Escape key
document.addEventListener("keydown", event => {

    if (event.key === "Escape" && !noteModal.hidden) {
        closeModal();
    }

});


/* =====================================
   13. CREATE BUTTON EVENTS
===================================== */

document.getElementById("createBtn")
    .addEventListener("click", openCreateModal);

document.getElementById("newNoteBtn")
    .addEventListener("click", openCreateModal);

document.getElementById("emptyCreateBtn")
    .addEventListener("click", openCreateModal);


/* =====================================
   14. SEARCH NOTES
===================================== */

searchInput.addEventListener("input", renderNotes);


/* =====================================
   15. SORT NOTES
===================================== */

sortSelect.addEventListener("change", renderNotes);


/* =====================================
   16. SIDEBAR FILTERS
===================================== */

document.querySelectorAll("[data-filter]").forEach(button => {

    button.addEventListener("click", () => {

        currentFilter = button.dataset.filter;

        currentCategory = null;

        updateActiveNav(button);

        document.getElementById("heading").textContent =
            currentFilter === "pinned" ? "Pinned Notes" : "All Notes";

        document.getElementById("pageTitle").textContent =
            currentFilter === "pinned" ? "Pinned Notes" : "All Notes";

        renderNotes();

    });

});


/* =====================================
   17. CATEGORY FILTERS
===================================== */

document.querySelectorAll("[data-category]").forEach(button => {

    button.addEventListener("click", () => {

        currentCategory = button.dataset.category;

        currentFilter = "all";

        updateActiveNav(button);

        document.getElementById("heading").textContent =
            currentCategory + " Notes";

        document.getElementById("pageTitle").textContent =
            currentCategory;

        renderNotes();

    });

});


function updateActiveNav(activeButton) {

    document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.remove("active");

    });

    activeButton.classList.add("active");

}


/* =====================================
   18. DARK MODE
===================================== */

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {

    document.body.classList.toggle("dark", theme === "dark");

    document.getElementById("themeIcon").textContent =
        theme === "dark" ? "☀" : "☾";

}

const savedTheme = localStorage.getItem("notesTheme") || "light";

applyTheme(savedTheme);

themeBtn.addEventListener("click", () => {

    const newTheme = document.body.classList.contains("dark")
        ? "light"
        : "dark";

    localStorage.setItem("notesTheme", newTheme);

    applyTheme(newTheme);

});


/* =====================================
   19. MOBILE SIDEBAR
===================================== */

const sidebar = document.getElementById("sidebar");

document.getElementById("menuBtn").addEventListener("click", () => {

    sidebar.classList.toggle("open");

});


/* =====================================
   20. SEARCH KEYBOARD SHORTCUT
===================================== */

document.addEventListener("keydown", event => {

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {

        event.preventDefault();

        searchInput.focus();

    }

});


/* =====================================
   21. INITIALIZE APPLICATION
===================================== */

renderNotes();

console.log("NotesHub application initialized successfully!");
