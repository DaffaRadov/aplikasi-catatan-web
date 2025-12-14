let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
    const notesDiv = document.getElementById("notes");
    notesDiv.innerHTML = "";

    notes.forEach((note, index) => {
        notesDiv.innerHTML += `
            <div class="note">
                <h3>${note.title}</h3>
                <p>${note.content}</p>
                <button onclick="editNote(${index})">Edit</button>
                <button onclick="deleteNote(${index})">Hapus</button>
            </div>
        `;
    });
}

function addNote() {
    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    if (title === "" || content === "") {
        alert("Jangan Kosong");
        return;
    }

    notes.push({ title, content });
    saveNotes();
    renderNotes();

    document.getElementById("title").value = "";
    document.getElementById("content").value = "";
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    renderNotes();
}

function editNote(index) {
    const note = notes[index];
    document.getElementById("title").value = note.title;
    document.getElementById("content").value = note.content;

    deleteNote(index);
}

renderNotes();
