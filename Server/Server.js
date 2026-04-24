const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");
const authController = require("./Controllers/StudentController");
const facultyController = require("./Controllers/FacultyController");
const adminController = require("./Controllers/AdminController");
const editprofileRoutes = require('./Routes/editprofileRoutes');
const verifyToken = require("./Controllers/authMiddleware");
const { createEnquiry, getEnquiries, deleteEnquiry } = require("./Controllers/enquiryController");
const feeRoutes = require('./Routes/feesRoutes');
const regUserRoutes = require("./Routes/regUserRoutes");
const admissionRoutes = require('./Routes/admissionRoutes');
const courseRoutes = require("./Routes/courseRoutes");
const ScheduleInterviewRoutes = require("./Routes/ScheduleInterviewRoutes");
const ManageInterviewRoutes = require("./Routes/ManageInterviewRoutes");
const { submitResult, getResults } = require("./Controllers/sendresultsController");
dotenv.config(); 
require('dotenv').config(); 
const app = express();
app.use(express.json()); 
app.use(cors());
app.use(express.urlencoded({ extended: true }));
// Use admission routes
app.use('/api', admissionRoutes);
app.use('/uploads', express.static(path.join(__dirname, 'uploads'))); 
// Student Routes
app.post("/api/register", authController.register);
app.post("/api/login", authController.login);
app.post("/api/change-password", authController.changePassword);
app.use("/api", editprofileRoutes);
app.use("/api", feeRoutes);
// Faculty Routes
app.post("/api/faculty-login", facultyController.facultyLogin);
app.post("/api/interview/result", submitResult);
app.get("/api/interview/results", getResults);

// Admin Route
app.post("/api/admin-login", adminController.login);
app.use("/api/admin", regUserRoutes);
app.post("/api/enquiries", createEnquiry);  
app.get("/api/enquiries", getEnquiries);    
app.delete("/api/enquiries/:id", deleteEnquiry); 
app.get("/api/admissions", adminController.getAllAdmissions); 
app.get("/api/reports", adminController.getReports);
//Course and interview
app.use("/api", courseRoutes);
app.use("/api",ScheduleInterviewRoutes); 
app.use("/api/interviews", ManageInterviewRoutes);

//  Add Missing Dashboard Stats Route
app.get("/api/dashboard-stats", (req, res) => {
  res.json({
    totalStudents: 100,
    totalFaculty: 20,
    upcomingInterviews: 5,
  });
});
// Catch-all Route for Undefined Routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});
// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
