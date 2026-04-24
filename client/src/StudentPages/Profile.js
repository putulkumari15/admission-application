import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa"; 
import "../Styles/EditProfile.css";

const EditProfile = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate();
  const storedEmail = localStorage.getItem("email");

  // Fetch user data on component mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/profile/${storedEmail}`);
        const userData = response.data;
        setName(userData.name);
        setEmail(userData.email);
        setPhone(userData.phone);
      } catch (error) {
        setErrorMessage("Failed to load user data.");
      }
    };

    if (storedEmail) {
      fetchUserData();
    }
  }, [storedEmail]);

  // Handle profile update
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await axios.put("http://localhost:5000/api/update-profile", {
        email,
        name,
        phone,
        password,
      });

      setSuccessMessage("Profile updated successfully.");
      setErrorMessage("");
      setPassword("");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.error || "An error occurred while updating the profile."
      );
    }
  };

  return (
    <div className="edit-profile-container">
      <h1 className="profile-title">✏️ Edit Your Profile</h1>

      {/* Success Message */}
      {successMessage && <div className="success-message">{successMessage}</div>}

      {/* Error Message */}
      {errorMessage && <div className="error-message">{errorMessage}</div>}

      <div className="profile-card">
        <form onSubmit={handleUpdate} className="edit-profile-form">
          <div className="form-group">
            <label htmlFor="name"><FaUser /> Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="email"><FaEnvelope /> Email:</label>
            <input
              type="email"
              id="email"
              value={email}
              disabled
            />
          </div>
          <div className="form-group">
            <label htmlFor="phone"><FaPhone /> Phone Number:</label>
            <input
              type="tel"
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password"><FaLock /> New Password (optional):</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {/* Degree section removed */}
          <button type="submit" className="update-btn">Update Profile</button>
          <button type="button" className="cancel-btn" onClick={() => navigate("/student-dashboard")}>
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
