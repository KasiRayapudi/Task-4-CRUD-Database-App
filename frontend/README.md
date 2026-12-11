# Student Management System

## Project Description
A full-stack Student Management System developed using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.

The application allows users to create, view, update and delete student records through a frontend connected to a REST API.

## Features
- Add new students.
- View all student records.
- Edit existing student details.
- Delete student records.
- Input validation.
- MongoDB database integration.
- Persistent data storage.
- Responsive frontend interface.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose

## Project Structure
- backend/ - Express server and API.
- backend/models/ - Student database schema.
- backend/routes/ - Student CRUD API routes.
- frontend/ - User interface.

## Database Schema

Student fields:
- name: Required, minimum 3 characters.
- email: Required, unique and valid email.
- course: Required.
- createdAt: Automatically generated date.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get student by ID |
| POST | /api/students | Add student |
| PUT | /api/students/:id | Update student |
| DELETE | /api/students/:id | Delete student |

## How to Run

### 1. Clone the repository

git clone YOUR_REPOSITORY_URL

### 2. Install backend dependencies

cd backend
npm install

### 3. Configure environment variables

Create a backend/.env file:

PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

### 4. Start the backend

npm start

### 5. Start the frontend

Open frontend/index.html using VS Code Live Server.

## Testing
The application was tested for all CRUD operations, input validation, frontend integration and database persistence after browser refresh and backend restart.

## Database
MongoDB Atlas is used for persistent student record storage.

## Developer
Rayapudi Kasi