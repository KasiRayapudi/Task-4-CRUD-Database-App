# Student Management CRUD Application

A full-stack Student Management System built using HTML, CSS, JavaScript, Node.js, Express.js, and MongoDB.

## Project Overview

This application allows users to manage student records through a web interface. It supports creating, viewing, updating, and deleting student information with MongoDB as the database.

## Technologies Used

**Frontend**
- HTML5
- CSS3
- JavaScript

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

## Features

- Add new student records.
- View all registered students.
- Edit existing student details.
- Delete student records.
- Validate student information.
- Store records permanently in MongoDB.
- Responsive user interface.
- REST API integration.

## Student Data Schema

| Field | Description |
|---|---|
| name | Student name (minimum 3 characters) |
| email | Valid and unique email address |
| course | Student course |
| createdAt | Record creation date |

## Project Structure

```text
Task-4-CRUD-Database-App/
├── backend/
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/KasiRayapudi/Task-4-CRUD-Database-App.git
```

### 2. Navigate to the backend folder

```bash
cd Task-4-CRUD-Database-App/backend
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your own MongoDB connection string. Never upload your actual `.env` file or database credentials to GitHub.

### 5. Start the backend server

```bash
npm start
```

The server runs at:

`http://localhost:5000`

### 6. Open the frontend

Open `frontend/index.html` in your browser, or use the VS Code Live Server extension.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get student by ID |
| POST | `/api/students` | Add a student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Testing

The application was tested for:

- Adding student records.
- Displaying records from MongoDB.
- Updating student details.
- Deleting student records.
- Validating input fields.
- Retaining records after browser refresh.
- Retaining records after restarting the backend server.

## Developer

**Rayapudi Kasi**

GitHub: [KasiRayapudi]