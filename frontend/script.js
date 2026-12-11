
const API_URL = "http://localhost:5000/api/students";

const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const studentId = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const message = document.getElementById("message");

// Display messages
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Fetch all students
async function fetchStudents() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch students");
        }

        const students = await response.json();

        studentList.innerHTML = "";

        if (students.length === 0) {
            studentList.innerHTML =
                '<tr><td colspan="4">No students found.</td></tr>';
            return;
        }

        students.forEach(student => {
            const row = document.createElement("tr");

            const values = [
                student.name,
                student.email,
                student.course
            ];

            values.forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");

            const editBtn = document.createElement("button");
            editBtn.textContent = "Edit";
            editBtn.className = "edit-btn";
            editBtn.addEventListener("click", () => editStudent(student));

            const deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";
            deleteBtn.addEventListener("click", () => deleteStudent(student._id));

            actions.append(editBtn, deleteBtn);
            row.appendChild(actions);

            studentList.appendChild(row);
        });

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Add or update student
studentForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };

    if (student.name.length < 3) {
        showMessage("Name must contain at least 3 characters.", "error");
        return;
    }

    if (!student.email || !student.course || !student.name) {
        showMessage("Please fill in all fields.", "error");
        return;
    }

    const id = studentId.value;

    const url = id ? `${API_URL}/${id}` : API_URL;
    const method = id ? "PUT" : "POST";

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(student)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Operation failed");
        }

        showMessage(
            id ? "Student updated successfully!" : "Student added successfully!",
            "success"
        );

        resetForm();
        await fetchStudents();

    } catch (error) {
        showMessage(error.message, "error");
    }
});

// Load student into form for editing
function editStudent(student) {
    studentId.value = student._id;
    nameInput.value = student.name;
    emailInput.value = student.email;
    courseInput.value = student.course;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({ top: 0, behavior: "smooth" });
}

// Delete student
async function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Delete failed");
        }

        showMessage("Student deleted successfully!", "success");
        await fetchStudents();

    } catch (error) {
        showMessage(error.message, "error");
    }
}

// Reset form
function resetForm() {
    studentForm.reset();
    studentId.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

cancelBtn.addEventListener("click", resetForm);

// Load records when page opens
fetchStudents();
