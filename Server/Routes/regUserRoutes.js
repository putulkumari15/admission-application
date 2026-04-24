const express = require("express");
const router = express.Router();
const regUserController = require("../Controllers/RegUserController");

// Route to get all registered users
router.get("/registered-users", regUserController.getRegisteredUsers);

// Route to delete a user
router.delete("/delete-user/:id", regUserController.deleteUser);

module.exports = router;