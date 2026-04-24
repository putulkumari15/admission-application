const jwt = require('jsonwebtoken');
const db = require('../db'); // Database connection

// Admin Login
const login = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  db.query("SELECT * FROM admin WHERE email = ?", [email], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const admin = results[0];

    if (password !== admin.password) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Generate JWT token
    const token = jwt.sign(
      { email: admin.email },
      process.env.JWT_SECRET || 'defaultSecretKey',
      { expiresIn: '1h' }
    );

    res.status(200).json({ message: 'Login successful', token });
  });
};

// Fetch All Admissions
const getAllAdmissions = (req, res) => {
  const query = "SELECT * FROM admission";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Error fetching admissions:", err);
      return res.status(500).json({ message: "Error fetching admissions" });
    }
    
    res.status(200).json(results);
  });
};

// Fetch reports based on date range
const getReports = (req, res) => {
  const { fromDate, toDate } = req.query;

  if (!fromDate || !toDate) {
    return res.status(400).json({ error: "From Date and To Date are required" });
  }

  const query = `
    SELECT * FROM admission 
    WHERE createdAt BETWEEN ? AND ?
  `;

  db.query(query, [fromDate, toDate], (err, results) => {
    if (err) {
      console.error("Error fetching reports:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.status(200).json(results);
  });
};

// ✅ Correctly Export Functions
module.exports = {
  login,
  getAllAdmissions,
  getReports,
};
