import React, { useEffect, useState } from "react";
import axios from "axios";
import ViewApplication from "../StudentPages/ViewApplication";
import '../Styles/TotalApplications.css';

const TotalApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedApplication, setSelectedApplication] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/admissions")
      .then((response) => {
        setApplications(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching applications:", error);
        setError("Failed to fetch applications");
        setLoading(false);
      });
  }, []);

  // Handle viewing application details
  const handleView = (app) => {
    setSelectedApplication(app);
  };

  // Handle closing the application details view
  const handleClose = () => {
    setSelectedApplication(null);
  };

  if (loading) {
    return <p>Loading applications...</p>;
  }

  if (error) {
    return <p style={{ color: "red" }}>{error}</p>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student Applications</h2>

      {selectedApplication ? (
        <div>
          <button onClick={handleClose} style={{ marginBottom: "10px", cursor: "pointer" }}>
            Back to List
          </button>
          <ViewApplication
            formData={selectedApplication}
            applicationNo={selectedApplication.id}
            registrationDate={selectedApplication.registrationDate}
          />
        </div>
      ) : (
        <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Course</th>
              <th>Student Name</th>
              <th>Email</th>
              <th>Mobile Number</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id}>
                <td>{app.id}</td>
                <td>{app.course}</td>
                <td>{app.firstName}</td>
                <td>{app.emailAddress}</td>
                <td>{app.mobileNumber}</td>
                <td>
                  <button onClick={() => handleView(app)} style={{ padding: "5px 10px", cursor: "pointer" }}>
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default TotalApplications;