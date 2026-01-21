// Grab elements
const noteInput = document.getElementById("noteInput");
const saveBtn = document.getElementById("saveBtn");
const deleteBtn = document.getElementById("deleteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = [];
let editIndex = null;

// Render notes to container
function renderNotes() {
  notesContainer.innerHTML = ""; // Clear existing notes

  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.className = "note-card";
    card.style.display = "flex";
    card.style.justifyContent = "space-between";
    card.style.alignItems = "center";
    card.style.padding = "6px 10px";
    card.style.border = "1px solid #ddd";
    card.style.borderRadius = "8px";
    card.style.background = "#f9f9f9";

    const textDiv = document.createElement("div");
    textDiv.textContent = note;
    textDiv.style.flex = "1";
    textDiv.style.marginRight = "10px";
    textDiv.style.wordBreak = "break-word";

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.innerHTML = "✏️";
    editBtn.title = "Edit Note";
    editBtn.style.cursor = "pointer";
    editBtn.addEventListener("click", () => {
      noteInput.value = note;
      editIndex = index;
      noteInput.focus();
    });

    // Delete button
    const deleteBtnCard = document.createElement("button");
    deleteBtnCard.innerHTML = "🗑️";
    deleteBtnCard.title = "Delete Note";
    deleteBtnCard.style.cursor = "pointer";
    deleteBtnCard.style.marginLeft = "5px";
    deleteBtnCard.addEventListener("click", () => {
      notes.splice(index, 1);
      if (editIndex === index) editIndex = null;
      renderNotes();
    });

    card.appendChild(textDiv);
    card.appendChild(editBtn);
    card.appendChild(deleteBtnCard);

    notesContainer.appendChild(card);
  });
}

// Save or update note
saveBtn.addEventListener("click", () => {
  const text = noteInput.value.trim();
  if (!text) {
    alert("Please type something before saving.");
    return;
  }

  if (editIndex !== null) {
    notes[editIndex] = text; // Update existing note
    editIndex = null;
  } else {
    notes.push(text); // Add new note
  }

  noteInput.value = "";
  renderNotes();
});

// Clear input without saving
deleteBtn.addEventListener("click", () => {
  noteInput.value = "";
  editIndex = null;
});

// Optional: Press Enter + Ctrl to save note
noteInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.ctrlKey) {
    saveBtn.click();
  }
});
