import React, { useState, useEffect } from "react";
import "../Styles/ChangePassword.css"; // Optional: Add CSS for styling
import axios from "axios";
import { jwtDecode } from "jwt-decode"; // Use named import

const ChangePassword = () => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [userId, setUserId] = useState(null);

  useEffect(() => {
    // Retrieve and decode the JWT token from localStorage
    const token = localStorage.getItem("token"); // Assuming you store the JWT token in localStorage
    if (token) {
      try {
        const decoded = jwtDecode(token); // Correct usage of jwtDecode
        setUserId(decoded.id); // Assuming the user ID is stored in the decoded token
      } catch (error) {
        setMessage("Invalid token.");
        console.error("Error decoding token:", error); // For debugging
      }
    } else {
      setMessage("User is not logged in.");
    }
  }, []); // This effect will run once when the component is mounted

  const handleChangePassword = async (e) => {
    e.preventDefault();

    // Check if all required fields are filled
    if (!currentPassword || !newPassword || !confirmPassword) {
      setMessage("All fields are required.");
      return;
    }

    // Check if new password and confirm password match
    if (newPassword !== confirmPassword) {
      setMessage("New password and confirm password do not match.");
      return;
    }

    // Check if the user is logged in (i.e., userId is available)
    if (!userId) {
      setMessage("User not logged in.");
      return;
    }

    // Call the API to change the password
    try {
      const response = await axios.post("http://localhost:5000/api/change-password", {
        userId,
        currentPassword,
        newPassword,
      });

      if (response.data.success) {
        setMessage("Password changed successfully!");

        // Show alert message
        window.alert("Password changed successfully!");

        // Redirect to login page after clicking OK on the alert
        window.location.href = "/student-login"; // Adjust the path as per your routing
      } else {
        setMessage(response.data.message || "Failed to change password.");
      }
    } catch (error) {
      setMessage("An error occurred. Please try again.");
      console.error("Error changing password:", error); // For debugging purposes
    }
  };

  return (
    <div className="change-password-container">
      <h2>Change Password</h2>
      <form onSubmit={handleChangePassword}>
        <div className="form-group">
          <label>Current Password</label>
          <input
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>New Password</label>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn">
          Change Password
        </button>
        {message && <p className="message">{message}</p>}
      </form>
    </div>
  );
};

export default ChangePassword;