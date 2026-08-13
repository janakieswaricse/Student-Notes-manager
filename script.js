// ========================================
// CHECK LOGIN
// ========================================

const loggedInUser = localStorage.getItem("loggedInUser");

if (!loggedInUser) {
    window.location.replace("index.html");
}


// ========================================
// SHOW LOGGED-IN USER
// ========================================

const loggedInUserElement =
    document.getElementById("loggedInUser");

if (loggedInUserElement) {
    loggedInUserElement.textContent = loggedInUser;
}


// ========================================
// ADD NOTE
// ========================================

function addNote() {

    const studentName =
        document.getElementById("studentName").value.trim();

    const subject =
        document.getElementById("subject").value.trim();

    const note =
        document.getElementById("note").value.trim();


    if (
        studentName === "" ||
        subject === "" ||
        note === ""
    ) {

        alert("Please fill in all fields!");

        return;
    }


    const newNote = {

        studentName: studentName,

        subject: subject,

        note: note,

        username: loggedInUser

    };


    let notes =
        JSON.parse(
            localStorage.getItem("studentNotes")
        ) || [];


    notes.push(newNote);


    localStorage.setItem(
        "studentNotes",
        JSON.stringify(notes)
    );


    displayNotes();

    updateSubjectFilter();

    updateTotalNotes();


    // Clear input fields

    document.getElementById(
        "studentName"
    ).value = "";

    document.getElementById(
        "subject"
    ).value = "";

    document.getElementById(
        "note"
    ).value = "";
}


// ========================================
// GET CURRENT USER NOTES
// ========================================

function getCurrentUserNotes() {

    const allNotes =
        JSON.parse(
            localStorage.getItem("studentNotes")
        ) || [];


    return allNotes.filter(function (item) {

        return item.username === loggedInUser;

    });
}


// ========================================
// DISPLAY NOTES
// ========================================

function displayNotes() {

    const noteContainer =
        document.getElementById("noteContainer");


    if (!noteContainer) {
        return;
    }


    noteContainer.innerHTML = "";


    const allNotes =
        JSON.parse(
            localStorage.getItem("studentNotes")
        ) || [];


    // Current user's notes மட்டும்

    const userNotes =
        allNotes.filter(function (item) {

            return item.username === loggedInUser;

        });


    const searchInput =
        document.getElementById("searchInput");


    const subjectFilter =
        document.getElementById("subjectFilter");


    const searchText =
        searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";


    const selectedSubject =
        subjectFilter
            ? subjectFilter.value
            : "all";


    userNotes.forEach(function (item, index) {

        const content =
            item.studentName +
            " " +
            item.subject +
            " " +
            item.note;


        const matchesSearch =
            content
                .toLowerCase()
                .includes(searchText);


        const matchesSubject =
            selectedSubject === "all" ||
            item.subject === selectedSubject;


        if (
            matchesSearch &&
            matchesSubject
        ) {

            const noteDiv =
                document.createElement("div");


            noteDiv.className = "note";


            noteDiv.innerHTML = `

                <h3>
                    ${item.subject}
                </h3>

                <p>
                    <strong>Student:</strong>
                    ${item.studentName}
                </p>

                <p>
                    <strong>Note:</strong>
                </p>

                <p>
                    ${item.note}
                </p>

                <button
                    class="edit-btn"
                    type="button"
                    onclick="editNote(${index})"
                >
                    Edit
                </button>

                <button
                    class="delete-btn"
                    type="button"
                    onclick="deleteNote(${index})"
                >
                    Delete
                </button>

            `;


            noteContainer.appendChild(noteDiv);
        }

    });


    // No notes message

    if (noteContainer.innerHTML === "") {

        noteContainer.innerHTML = `
            <p style="text-align:center;">
                No notes found.
            </p>
        `;

    }
}


// ========================================
// EDIT NOTE
// ========================================

function editNote(index) {

    let allNotes =
        JSON.parse(
            localStorage.getItem("studentNotes")
        ) || [];


    const userNoteIndexes = [];


    allNotes.forEach(function (item, i) {

        if (item.username === loggedInUser) {

            userNoteIndexes.push(i);

        }

    });


    const actualIndex =
        userNoteIndexes[index];


    if (actualIndex === undefined) {

        alert("Note not found!");

        return;
    }


    const studentName =
        prompt(
            "Enter Student Name:",
            allNotes[actualIndex].studentName
        );


    if (studentName === null) {
        return;
    }


    const subject =
        prompt(
            "Enter Subject:",
            allNotes[actualIndex].subject
        );


    if (subject === null) {
        return;
    }


    const note =
        prompt(
            "Enter Note:",
            allNotes[actualIndex].note
        );


    if (note === null) {
        return;
    }


    if (
        studentName.trim() === "" ||
        subject.trim() === "" ||
        note.trim() === ""
    ) {

        alert("Please fill in all fields!");

        return;
    }


    allNotes[actualIndex].studentName =
        studentName.trim();


    allNotes[actualIndex].subject =
        subject.trim();


    allNotes[actualIndex].note =
        note.trim();


    localStorage.setItem(
        "studentNotes",
        JSON.stringify(allNotes)
    );


    displayNotes();

    updateSubjectFilter();

    updateTotalNotes();
}


// ========================================
// DELETE NOTE
// ========================================

function deleteNote(index) {

    let allNotes =
        JSON.parse(
            localStorage.getItem("studentNotes")
        ) || [];


    const userNoteIndexes = [];


    allNotes.forEach(function (item, i) {

        if (item.username === loggedInUser) {

            userNoteIndexes.push(i);

        }

    });


    const actualIndex =
        userNoteIndexes[index];


    if (actualIndex === undefined) {

        alert("Note not found!");

        return;
    }


    const confirmDelete =
        confirm(
            "Are you sure you want to delete this note?"
        );


    if (!confirmDelete) {
        return;
    }


    allNotes.splice(actualIndex, 1);


    localStorage.setItem(
        "studentNotes",
        JSON.stringify(allNotes)
    );


    displayNotes();

    updateSubjectFilter();

    updateTotalNotes();
}


// ========================================
// UPDATE SUBJECT FILTER
// ========================================

function updateSubjectFilter() {

    const subjectFilter =
        document.getElementById("subjectFilter");


    if (!subjectFilter) {
        return;
    }


    const userNotes =
        getCurrentUserNotes();


    const currentSubject =
        subjectFilter.value;


    const subjects = [];


    userNotes.forEach(function (item) {

        if (
            !subjects.includes(item.subject)
        ) {

            subjects.push(item.subject);

        }

    });


    subjectFilter.innerHTML = `

        <option value="all">
            All Subjects
        </option>

    `;


    subjects.forEach(function (subject) {

        const option =
            document.createElement("option");


        option.value = subject;

        option.textContent = subject;


        subjectFilter.appendChild(option);

    });


    if (
        subjects.includes(currentSubject)
    ) {

        subjectFilter.value =
            currentSubject;

    }
}


// ========================================
// UPDATE TOTAL NOTES
// ========================================

function updateTotalNotes() {

    const totalNotes =
        document.getElementById("totalNotes");


    if (!totalNotes) {
        return;
    }


    const userNotes =
        getCurrentUserNotes();


    totalNotes.textContent =
        userNotes.length;
}


// ========================================
// SEARCH
// ========================================

const searchInput =
    document.getElementById("searchInput");


if (searchInput) {

    searchInput.addEventListener(
        "input",
        function () {

            displayNotes();

        }
    );

}


// ========================================
// SUBJECT FILTER
// ========================================

const subjectFilter =
    document.getElementById("subjectFilter");


if (subjectFilter) {

    subjectFilter.addEventListener(
        "change",
        function () {

            displayNotes();

        }
    );

}


// ========================================
// LOGOUT
// ========================================

function logout() {

    // Remove only current login session

    localStorage.removeItem(
        "loggedInUser"
    );


    // Go to login page

    window.location.replace(
        "index.html"
    );
}


// ========================================
// INITIAL LOAD
// ========================================

updateSubjectFilter();

displayNotes();

updateTotalNotes();