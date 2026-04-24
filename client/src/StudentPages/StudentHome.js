import React from "react";
import "../Styles/StudentHome.css";

const StudentHome = ({ user, setActiveSection }) => {
  return (
    <div className="student-home">
      <h2>Dashboard</h2>

      {/* Success Message */}
      <div className="success-message">Logged In Successfully</div>

      {/* Admission Box */}
      <div className="admission-box">
        <h3>Apply for your course - Admission Form</h3>
        <button className="apply-btn" onClick={() => setActiveSection("admissionForm")}>
          APPLY NOW
        </button>
      </div>
    </div>
  );
};

export default StudentHome;
