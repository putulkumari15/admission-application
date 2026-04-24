const db = require("../db");

// Fetch all interviews
exports.getAllInterviews = (req, res) => {
  const sql = "SELECT id, fullName, course, interviewDate, interviewTime, mode, status FROM interviews ORDER BY interviewDate DESC";
  db.query(sql, (err, results) => {
    if (err) {
      console.error("Error fetching interviews:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

// Update interview status
exports.updateInterviewStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const sql = "UPDATE interviews SET status = ? WHERE id = ?";
  
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating interview:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "Interview status updated successfully" });
  });
};

// Delete an interview
exports.deleteInterview = (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM interviews WHERE id = ?";
  
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error("Error deleting interview:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json({ message: "Interview deleted successfully" });
  });
};
