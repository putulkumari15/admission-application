import React, { useState, useEffect } from "react";
import "../Styles/FacultyInterview.css"; // Import CSS

const FacultyInterviewList = () => {
  const [interviews, setInterviews] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/api/interview/faculty")
      .then((response) => response.json())
      .then((data) => {
        if (data.error) {
          setMessage(data.error);
        } else {
          setInterviews(data);
        }
      })
      .catch(() => setMessage("Failed to fetch interviews."));
  }, []);

  return (
    <div className="faculty-interview-container">
      <h2 className="faculty-interview-title">Scheduled Interviews</h2>
      {message && <p className="faculty-interview-message">{message}</p>}
      {interviews.length > 0 ? (
        <table className="faculty-interview-table">
          <thead>
            <tr>
              <th>Applicant ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Date</th>
              <th>Time</th>
              <th>Mode</th>
              <th>Course</th>
            </tr>
          </thead>
          <tbody>
            {interviews.map((interview) => (
              <tr key={interview.id}>
                <td>{interview.applicantId}</td>
                <td>{interview.fullName}</td>
                <td>{interview.email}</td>
                <td>{interview.phone}</td>
                <td>{new Date(interview.interviewDate).toLocaleDateString()}</td>
                <td>{interview.interviewTime}</td>
                <td>{interview.mode}</td>
                <td>{interview.course}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="faculty-no-interviews">No interviews scheduled.</p>
      )}
    </div>
  );
};

export default FacultyInterviewList;