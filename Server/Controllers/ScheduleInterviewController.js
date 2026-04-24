const db = require("../db");

// ✅ Schedule an interview (Admin Only)
exports.scheduleInterview = (req, res) => {
    const { applicantId, fullName, email, phone, interviewDate, interviewTime, mode, course } = req.body;

    if (!applicantId || !fullName || !email || !phone || !interviewDate || !interviewTime || !mode || !course) {
        return res.status(400).json({ error: "All fields are required" });
    }

    const sql = "INSERT INTO interviews (applicantId, fullName, email, phone, interviewDate, interviewTime, mode, course) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
    db.query(sql, [applicantId, fullName, email, phone, interviewDate, interviewTime, mode, course], (err, result) => {
        if (err) {
            console.error("❌ Database Insert Error:", err);
            return res.status(500).json({ error: "Failed to schedule interview" });
        }
        res.json({ message: "✅ Interview scheduled successfully" });
    });
};
// ✅ Get all scheduled interviews for faculty
exports.getAllInterviews = (req, res) => {
    const sql = "SELECT * FROM interviews ORDER BY interviewDate ASC";
    db.query(sql, (err, results) => {
        if (err) {
            console.error("❌ Database Fetch Error:", err);
            return res.status(500).json({ error: "Failed to fetch interviews" });
        }
        res.json(results);
    });
};