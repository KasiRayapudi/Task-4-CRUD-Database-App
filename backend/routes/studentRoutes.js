
const express = require("express");
const router = express.Router();

const Student = require("../models/Student");
const authMiddleware = require("../middleware/authMiddleware");

// Protect every route below this point
router.use(authMiddleware);

// GET: Fetch only the logged-in user's students
router.get("/", async (req, res) => {
    try {
        const students = await Student.find({
            user: req.user.userId
        });

        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET: Fetch a specific student belonging to the logged-in user
router.get("/:id", async (req, res) => {
    try {
        const student = await Student.findOne({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});

// POST: Add a student to the logged-in user's account
router.post("/", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        const student = new Student({
            name,
            email,
            course,
            user: req.user.userId
        });

        const savedStudent = await student.save();

        res.status(201).json(savedStudent);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// PUT: Update only the logged-in user's student
router.put("/:id", async (req, res) => {
    try {
        const { name, email, course } = req.body;

        const updatedStudent = await Student.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.userId
            },
            {
                $set: { name, email, course }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(updatedStudent);
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// DELETE: Delete only the logged-in user's student
router.delete("/:id", async (req, res) => {
    try {
        const deletedStudent = await Student.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!deletedStudent) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(400).json({
            message: "Invalid student ID"
        });
    }
});

module.exports = router;
