const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../db");

// Register a new user
exports.register = (req, res) => {
  const { name, email, phone, password } = req.body;

  const checkQuery = "SELECT * FROM users WHERE email = ?";
  db.query(checkQuery, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    if (results.length > 0) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const insertQuery = "INSERT INTO users (name, email, phone, password) VALUES (?, ?, ?, ?)";
    db.query(insertQuery, [name, email, phone, hashedPassword], (err) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.status(201).json({ message: "Registration successful" });
    });
  });
};

// Login a user
exports.login = (req, res) => {
  const { email, password } = req.body;
  const query = "SELECT * FROM users WHERE email = ?";
  db.query(query, [email], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(400).json({ error: "Invalid email or password" });

    const user = results[0];
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(400).json({ error: "Invalid email or password" });

    const token = jwt.sign({ id: user.id }, "secretKey", { expiresIn: "1h" });
    res.status(200).json({ message: "Login successful", token });
  });
};

// Change password
exports.changePassword = (req, res) => {
  const { userId, currentPassword, newPassword } = req.body;
  if (!userId || !currentPassword || !newPassword) return res.status(400).json({ error: "All fields are required" });

  const query = "SELECT * FROM users WHERE id = ?";
  db.query(query, [userId], async (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (results.length === 0) return res.status(400).json({ error: "User not found" });

    const user = results[0];
    const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
    if (!isPasswordValid) return res.status(400).json({ error: "Current password is incorrect" });

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);
    const updateQuery = "UPDATE users SET password = ? WHERE id = ?";
    db.query(updateQuery, [hashedNewPassword, userId], (err) => {
      if (err) return res.status(500).json({ error: "Database error" });
      res.status(200).json({ success: true, message: "Password changed successfully" });
    });
  });
};
