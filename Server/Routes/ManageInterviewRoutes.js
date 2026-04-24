const express = require("express");
const router = express.Router();
const {
  getAllInterviews,
  updateInterviewStatus,
  deleteInterview
} = require("../Controllers/ManageInterviewController");

// Get all scheduled interviews
router.get("/all", getAllInterviews);

// Update interview status
router.put("/update/:id", updateInterviewStatus);

// Delete an interview
router.delete("/delete/:id", deleteInterview);

module.exports = router;
