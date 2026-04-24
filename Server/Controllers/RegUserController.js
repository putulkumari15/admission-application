const db = require("../db");

// Get all registered users
exports.getRegisteredUsers = (req, res) => {
  const query = "SELECT id, name, email, phone FROM users";

  db.query(query, (err, results) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    res.status(200).json(results);
  });
};

// Delete a registered user by ID
exports.deleteUser = (req, res) => {
  const userId = req.params.id;
  
  if (!userId) {
    return res.status(400).json({ error: "User ID is required" });
  }

  const query = "DELETE FROM users WHERE id = ?";

  db.query(query, [userId], (err, result) => {
    if (err) {
      console.error("Database error:", err);
      return res.status(500).json({ error: "Database error" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  });
};