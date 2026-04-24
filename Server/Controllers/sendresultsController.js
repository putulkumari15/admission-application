const db = require("../db");

// Submit interview result
exports.submitResult = (req, res) => {
  const { applicantId, fullName, email, phone, result } = req.body;

  if (!applicantId || !result) {
    return res.status(400).json({ error: "Application ID and result are required." });
  }

  const query = "INSERT INTO results (applicantId, fullName, email, phone, result) VALUES (?, ?, ?, ?, ?)";
  const values = [applicantId, fullName, email, phone, result];

  db.query(query, values, (err, result) => {
    if (err) {
      console.error("Database Insert Error: ", err);
      return res.status(500).json({ error: "Server error. Unable to save result." });
    }
    res.status(201).json({ message: "Result submitted successfully." });
  });
};

// Fetch all interview results for admin
exports.getResults = (req, res) => {
  const query = "SELECT * FROM results";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Database Fetch Error: ", err);
      return res.status(500).json({ error: "Server error. Unable to fetch results." });
    }
    res.status(200).json(results);
  });
};
