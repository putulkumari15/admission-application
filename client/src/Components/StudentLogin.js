import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/StudentLogin.css";

const StudentLogin = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  // VALIDATION FUNCTIONS
  const validatePhone = (phone) => /^[0-9]{10}$/.test(phone);

  const validatePassword = (password) => {
    // at least 1 letter, 1 number, 1 special char
    const pattern = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&]).{6,}$/;
    return pattern.test(password);
  };

  // Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:5000/api/login", {
        email,
        password,
      });

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("email", email);

      setErrorMessage("");
      navigate("/student-dashboard");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.error || "An error occurred during login."
      );
    }
  };

  // Handle Registration
  const handleRegister = async (e) => {
    e.preventDefault();

    //  PHONE CHECK
    if (!validatePhone(phone)) {
      setErrorMessage("Phone number must be exactly 10 digits.");
      return;
    }

    //  PASSWORD CHECK
    if (!validatePassword(password)) {
      setErrorMessage(
        "Password must contain 1 letter, 1 number, and 1 special character."
      );
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/register", {
        name,
        email,
        phone,
        password,
      });

      setSuccessMessage("Registration successful. Please log in.");
      setErrorMessage("");
      setIsLogin(true);

      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } catch (error) {
      setErrorMessage(
        error.response?.data?.error || "An error occurred during registration."
      );
    }
  };

  return (
    <div className="student-login-container">
      <h1>{isLogin ? "Student Login" : "Register"}</h1>

      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}

      {errorMessage && <div className="error-message">{errorMessage}</div>}

      {isLogin ? (
        // LOGIN FORM
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Enter Email Id:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Enter Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-btn">
            Sign in
          </button>

          <p>
            Don't have an account?{" "}
            <span onClick={() => setIsLogin(false)} className="toggle-link">
              Register here
            </span>
          </p>
        </form>
      ) : (
        // REGISTER FORM
        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label>Enter Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Enter Phone Number:</label>
            <input
              type="tel"
              maxLength={10}
              value={phone}
              onChange={(e) =>
                setPhone(e.target.value.replace(/\D/g, ""))
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Enter Email Id:</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Enter Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>

          <p>
            Already have an account?{" "}
            <span onClick={() => setIsLogin(true)} className="toggle-link">
              Login here
            </span>
          </p>
        </form>
      )}
    </div>
  );
};

export default StudentLogin;