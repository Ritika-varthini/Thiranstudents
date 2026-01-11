const express = require("express");
const Student = require("../models/Student");
const router = express.Router();

// Get all students
router.get("/", async (req, res) => {
  const students = await Student.findAll({
    attributes: ["id", "name", "title", "shortBio"],
  });
  res.json(students);
});

// Get student by ID
router.get("/:id", async (req, res) => {
  const student = await Student.findByPk(req.params.id);
  res.json(student);
});

module.exports = router;
