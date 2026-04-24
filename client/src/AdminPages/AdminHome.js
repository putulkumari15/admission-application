import React, { useEffect } from "react"; // Removed useState as it is no longer needed
import axios from "axios";
import "../Styles/AdminHome.css";

const AdminHome = ({ admin, scrollingDown, setActiveSection }) => {
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/dashboard-stats");
        // You can log or use the response data if necessary, or just leave this function for future use
        console.log(response.data); // If needed for debugging
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();

    const interval = setInterval(() => {
      fetchDashboardData();
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Function to handle click events
  const handleNavigate = (section) => {
    setActiveSection(section);
  };

  return (
    <div className="main-content-admin">
      <div className={`dashboard-header-admin ${scrollingDown ? "hide-header" : ""}`}>
        <h3>Welcome to the Admin Dashboard, {admin?.name || "Admin"}!</h3>
      </div>

      {/* Admission Applications Section */}
      <div className="dashboard-section">
        <h4>Admission Applications</h4>
        <div className="dashboard-cards">
          <div className="cards" onClick={() => handleNavigate("totalApplications")}>
            Total Applications
          </div>
        </div>
      </div>

      {/* Other Information Section */}
      <div className="dashboard-section">
        <h4>Other Information</h4>
        <div className="dashboard-cards">
          <div className="card1" onClick={() => handleNavigate("manageCourses")}>
            Total Courses
          </div>
          <div className="card1" onClick={() => handleNavigate("RegUser")}>
            Total Registered Users
          </div>
          <div className="card1" onClick={() => handleNavigate("enquiries")}>
            Total Enquiries
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
