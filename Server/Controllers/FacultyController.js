const jwt = require("jsonwebtoken");
const db = require("../db"); // Database connection

// Faculty Login
exports.facultyLogin = async (req, res) => {
  const { email, password } = req.body;

  // Check if email and password are provided
  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  db.query("SELECT * FROM faculty WHERE email = ?", [email], (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (results.length === 0) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    const faculty = results[0];

    // Directly compare plain text password (consider hashing for security)
    if (password !== faculty.password) {
      return res.status(400).json({ error: "Invalid email or password" });
    }

    // Generate JWT token (Use an environment variable for security)
    const token = jwt.sign(
      { email: faculty.email },
      process.env.JWT_SECRET || "defaultSecretKey",
      { expiresIn: "1h" }
    );

    res.status(200).json({ message: "Login successful", token });
  });
};
