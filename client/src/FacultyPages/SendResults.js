import React, { useState } from "react";
import "../Styles/SendResults.css"; // Ensure CSS is imported correctly

const SendResults = () => {
  const [formData, setFormData] = useState({
    applicantId: "",
    fullName: "",
    email: "",
    phone: "",
    result: "",
  });
  const [message, setMessage] = useState("");

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit the result to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.applicantId || !formData.result) {
      setMessage("Please enter Application ID and select a result.");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/interview/result", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (response.ok) {
        setMessage("Result sent to admin successfully!");
        setFormData({ applicantId: "", fullName: "", email: "", phone: "", result: "" });
      } else {
        setMessage(data.error || "Failed to send result.");
      }
    } catch (error) {
      setMessage("Error sending result. Check your connection.");
    }
  };

  return (
    <div className="send-results-container">
      <h2 className="send-results-title">Send Interview Result to Admin</h2>
      {message && <p className="send-results-message">{message}</p>}
      <form className="send-results-form" onSubmit={handleSubmit}>
        <label>Application No:</label>
        <input type="text" name="applicantId" value={formData.applicantId} onChange={handleChange} required />

        <label>Full Name:</label>
        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange} />

        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />

        <label>Phone:</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} />

        <label>Result:</label>
        <select name="result" value={formData.result} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit" className="submit-result-btn">Send to Admin</button>
      </form>
    </div>
  );
};

export default SendResults