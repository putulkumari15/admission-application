import React from "react";
import "../Styles/FacultyHome.css"; // Make sure this file exists for styling

const FacultyHome = ({ setActiveSection }) => {
  return (
    <div className="faculty-home">
      <h1>Faculty Dashboard</h1>
      <div className="card-container">
        <div className="card" onClick={() => setActiveSection("interviewSchedule")}>
          <h2>Interview Schedule</h2>
          <p>View and manage scheduled interviews.</p>
        </div>
        <div className="card" onClick={() => setActiveSection("sendResults")}>
          <h2>Submit Results</h2>
          <p>View student applications and submit results.</p>
        </div>
      </div>
    </div>
  );
};

export default FacultyHome;
