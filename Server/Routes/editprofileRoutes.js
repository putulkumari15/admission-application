const express = require("express");
const router = express.Router();
const {
  getUserProfile,
  updateUserProfile
} = require("../Controllers/EditProfileController");

// Route to get user profile by email
router.get("/profile/:email", getUserProfile);

// Route to update user profile
router.put("/update-profile", updateUserProfile);

module.exports = router;
