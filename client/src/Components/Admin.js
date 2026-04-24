import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/Admin.css";

const AdminLogin = () => {
  const [email, setEmail] = useState(""); // State for email
  const [password, setPassword] = useState(""); // State for password
  const [errorMessage, setErrorMessage] = useState(""); // State for error messages
  const [loading, setLoading] = useState(false); // State to track loading status
  const navigate = useNavigate();

  // Handle Admin Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading

    try {
      const response = await axios.post(
        "http://localhost:5000/api/admin-login",
        {
          email,
          password,
        }
      );

      // On successful login, save the token and navigate
      localStorage.setItem("adminToken", response.data.token);
      setErrorMessage(""); // Clear error message
      navigate("/admin-dashboard"); // Redirect to the admin dashboard
    } catch (error) {
      const errorMsg =
        error.response?.data?.error || "An error occurred during login.";
      setErrorMessage(errorMsg); // Set error message from backend
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="admin-login-container">
      <h1>Admin Login</h1>

      {/* Error Message */}
      {errorMessage && <div className="error-message">{errorMessage}</div>}

      {/* Login Form */}
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor="email">Enter Email Id:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Enter Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        <button type="submit" className="login-btn" disabled={loading}>
          {loading ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;
