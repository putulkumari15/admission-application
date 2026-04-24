import React from "react";
import { useNavigate } from "react-router-dom";
import "../Styles/HomePage.css";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <div className="hero-section">
        <h1>Welcome to</h1>
        <h2>College Admission System</h2>
        <p>
          Your gateway to a brighter future. Apply, track and achieve your
          academic dreams with us.
        </p>
      </div>

      {/* CARDS SECTION */}
      <div className="card-container">

        {/* STUDENT CARD */}
        <div className="card">
          <div className="icon student"></div>
          <h3>Student</h3>
          <p>
            Apply for admission, fill forms, upload documents and track your application status.
          </p>
          <button onClick={() => navigate("/student-login")}>
            Login as Student →
          </button>
        </div>

        {/* FACULTY CARD */}
        <div className="card">
          <div className="icon faculty"></div>
          <h3>Faculty</h3>
          <p>
            Review applications, conduct interviews and manage student data.
          </p>
          <button
            className="green"
            onClick={() => navigate("/faculty-login")}
          >
            Login as Faculty →
          </button>
        </div>

        {/* ADMIN CARD */}
        <div className="card">
          <div className="icon admin"></div>
          <h3>Admin</h3>
          <p>
            Manage users, applications, courses and system settings.
          </p>
          <button
            className="purple"
            onClick={() => navigate("/admin-login")}
          >
            Login as Admin →
          </button>
        </div>

      </div>
    </div>
  );
};

export default HomePage;