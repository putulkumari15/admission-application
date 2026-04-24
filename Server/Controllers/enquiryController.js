const db = require("../db");

// @desc   Create a new enquiry
// @route  POST /api/enquiries
// @access Public
const createEnquiry = (req, res) => {
  const { name, email, mobile, message } = req.body;

  if (!name || !email || !mobile || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const query = "INSERT INTO enquiries (name, email, mobile, message) VALUES (?, ?, ?, ?)";
  db.query(query, [name, email, mobile, message], (err, result) => {
    if (err) {
      console.error("Error inserting enquiry:", err);
      return res.status(500).json({ error: "Failed to submit enquiry" });
    }
    res.status(201).json({ message: "Enquiry submitted successfully!" });
  });
};

// @desc   Get all enquiries
// @route  GET /api/enquiries
// @access Admin
const getEnquiries = (req, res) => {
  const query = "SELECT * FROM enquiries ORDER BY enquiry_date DESC";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching enquiries:", err);
      return res.status(500).json({ error: "Failed to fetch enquiries" });
    }
    res.json(results);
  });
};

// @desc   Delete an enquiry
// @route  DELETE /api/enquiries/:id
// @access Admin
const deleteEnquiry = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM enquiries WHERE id = ?";

  db.query(query, [id], (err, result) => {
    if (err) {
      console.error("Error deleting enquiry:", err);
      return res.status(500).json({ error: "Failed to delete enquiry" });
    }
    res.json({ message: "Enquiry deleted successfully!" });
  });
};

module.exports = { createEnquiry, getEnquiries, deleteEnquiry };
