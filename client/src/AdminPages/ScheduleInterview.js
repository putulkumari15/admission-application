import React, { useState } from "react";
import "../Styles/ScheduleInterview.css";

const ScheduleInterview = () => {
  const [formData, setFormData] = useState({
    applicantId: "",
    fullName: "",
    email: "",
    phone: "",
    interviewDate: "",
    interviewTime: "",
    mode: "Online",
    course: "MCA",
  });

  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validate form before submission
  const validateForm = () => {
    const { applicantId, fullName, email, phone, interviewDate, interviewTime, mode, course } = formData;
    if (!applicantId || !fullName || !email || !phone || !interviewDate || !interviewTime || !mode || !course) {
      return "All fields are required!";
    }
    if (!/^\d{10}$/.test(phone)) {
      return "Invalid phone number!";
    }
    return null;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      setMessage(error);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/schedule-interview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Interview Scheduled Successfully!");
        setFormData({ applicantId: "", fullName: "", email: "", phone: "", interviewDate: "", interviewTime: "", mode: "Online", course: "MCA" });
      } else {
        setMessage(data.error || "Failed to schedule the interview.");
      }
    } catch (error) {
      setMessage("Failed to connect to server.");
    }
  };

  return (
    <div className="schedule-container">
      <h2>Schedule Interview</h2>
      {message && <p className="message">{message}</p>}
      <form onSubmit={handleSubmit}>
        <input type="text" name="applicantId" placeholder="Applicant ID" value={formData.applicantId} onChange={handleChange} required />
        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullName} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required />
        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
        <input type="date" name="interviewDate" value={formData.interviewDate} onChange={handleChange} required />
        <input type="time" name="interviewTime" value={formData.interviewTime} onChange={handleChange} required />
        <select name="mode" value={formData.mode} onChange={handleChange}>
          <option value="Online">Online</option>
          <option value="Offline">Offline</option>
        </select>
        <select name="course" value={formData.course} onChange={handleChange}>
          <option value="MCA">MCA</option>
          <option value="MBA">MBA</option>
          <option value="MSc">MSc</option>
        </select>
        <button type="submit">Schedule Interview</button>
      </form>
    </div>
  );
};

export default ScheduleInterview;