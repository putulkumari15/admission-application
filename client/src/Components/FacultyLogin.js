import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/FacultyLogin.css";

const FacultyLogin = () => {
  const [email, setEmail] = useState(""); // State for email
  const [password, setPassword] = useState(""); // State for password
  const [errorMessage, setErrorMessage] = useState(""); // State for error messages
  const [loading, setLoading] = useState(false); // State to track loading status
  const navigate = useNavigate();

  // Handle Faculty Login
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true); // Start loading

    try {
      const response = await axios.post("http://localhost:5000/api/faculty-login", {
        email,
        password,
      });

      // On successful login, save the token and navigate
      localStorage.setItem("facultyToken", response.data.token);
      setErrorMessage(""); // Clear error message
      navigate("/faculty-dashboard"); // Redirect to the faculty dashboard
    } catch (error) {
      setErrorMessage(
        error.response?.data?.error || "An error occurred during login."
      );
    } finally {
      setLoading(false); // Stop loading
    }
  };

  return (
    <div className="faculty-login-container">
      <h1>Faculty Login</h1>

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

export default FacultyLogin;