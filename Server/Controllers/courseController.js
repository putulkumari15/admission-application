const db = require("../db");

// Get all courses
exports.getCourses = (req, res) => {
  const sql = "SELECT * FROM courses";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(200).json(results);
  });
};

// Add a course
exports.addCourse = (req, res) => {
  const { courseName, description } = req.body;
  if (!courseName) {
    return res.status(400).json({ message: "Course Name is required" });
  }

  const sql = "INSERT INTO courses (courseName, description) VALUES (?, ?)";
  db.query(sql, [courseName, description], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json({ id: result.insertId, courseName, description });
  });
};

// Update a course
exports.updateCourse = (req, res) => {
  const { id } = req.params;
  const { courseName, description } = req.body;

  if (!courseName) {
    return res.status(400).json({ message: "Course Name is required" });
  }

  const sql = "UPDATE courses SET courseName = ?, description = ? WHERE id = ?";
  db.query(sql, [courseName, description, id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json({ message: "Course updated successfully" });
  });
};

// Delete a course
exports.deleteCourse = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM courses WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json({ message: "Course deleted successfully" });
  });
};
