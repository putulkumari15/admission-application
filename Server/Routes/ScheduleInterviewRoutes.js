const express = require("express");
const router = express.Router();
const ScheduleInterviewController = require("../Controllers/ScheduleInterviewController");

// ✅ Admin schedules an interview
router.post("/schedule-interview", ScheduleInterviewController.scheduleInterview);


// ✅ Faculty fetches all scheduled interviews
router.get("/interview/faculty", ScheduleInterviewController.getAllInterviews);

module.exports = router