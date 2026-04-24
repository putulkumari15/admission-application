const db = require("../db");

// Get user profile by email
exports.getUserProfile = (req, res) => {
  const email = req.params.email;
  const query = "SELECT name, email, phone FROM users WHERE email = ?";
  
  db.query(query, [email], (err, result) => {
    if (err) {
      console.error("Error fetching user profile:", err);
      res.status(500).json({ error: "Server error" });
    } else if (result.length === 0) {
      res.status(404).json({ error: "User not found" });
    } else {
      res.json(result[0]);
    }
  });
};

// Update user profile
exports.updateUserProfile = (req, res) => {
  const { email, name, phone, password } = req.body;
  const query = password 
    ? "UPDATE users SET name = ?, phone = ?, password = ? WHERE email = ?"
    : "UPDATE users SET name = ?, phone = ? WHERE email = ?";
  
  const params = password 
    ? [name, phone, password, email]
    : [name, phone, email];

  db.query(query, params, (err, result) => {
    if (err) {
      console.error("Error updating profile:", err);
      res.status(500).json({ error: "Server error" });
    } else if (result.affectedRows === 0) {
      res.status(404).json({ error: "User not found" });
    } else {
      res.json({ message: "Profile updated successfully" });
    }
  });
};
