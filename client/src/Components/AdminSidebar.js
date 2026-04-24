import React, { useState } from "react";
import { 
  FaFileAlt, FaChartBar, FaBook, FaCalendarAlt, FaQuestionCircle, 
  FaSignOutAlt, FaHome, FaPlus, FaList, FaUserCheck, 
  FaChevronDown, FaChevronUp, FaUserPlus
} from "react-icons/fa";
import "../Styles/AdminSidebar.css";

const SidebarAdmin = ({ admin, scrollingDown, handleLogout, setActiveSection }) => {
  const [showCoursesOptions, setShowCoursesOptions] = useState(false);
  const [showInterviewOptions, setShowInterviewOptions] = useState(false);
  const [showApplicationsOptions, setShowApplicationsOptions] = useState(false);
  const [activeSection, setLocalActiveSection] = useState("dashboard");

  const handleSectionClick = (section) => {
    setActiveSection(section);
    setLocalActiveSection(section);
  };

  return (
    <div className={`sidebar-admin ${scrollingDown ? "hide-sidebar" : ""}`}>
      <h2>{admin?.name || "Admin"}</h2>
      <nav>
        <ul>
          {/* Dashboard */}
          <li 
            className={activeSection === "dashboard" ? "active" : ""} 
            onClick={() => handleSectionClick("dashboard")}
          >
            <FaHome /> Dashboard
          </li>

          {/* Registered Users */}
          <li 
            className={activeSection === "RegUser" ? "active" : ""} 
            onClick={() => handleSectionClick("RegUser")}
          >
            <FaUserPlus /> Registered Users
          </li>

          {/* Admission Applications Section */}
          <li onClick={() => setShowApplicationsOptions(!showApplicationsOptions)}>
            <FaFileAlt /> Admission Applications {showApplicationsOptions ? <FaChevronUp /> : <FaChevronDown />}
          </li>
          {showApplicationsOptions && (
            <ul className="sub-menu">
              <li 
                className={activeSection === "totalApplications" ? "active" : ""} 
                onClick={() => handleSectionClick("totalApplications")}
              >
                <span className="circle" /> Total Application
              </li>
            </ul>
          )}

          {/* Reports */}
          <li 
            className={activeSection === "reports" ? "active" : ""} 
            onClick={() => handleSectionClick("reports")}
          >
            <FaChartBar /> Reports
          </li>

          {/* Courses Section */}
          <li onClick={() => setShowCoursesOptions(!showCoursesOptions)}>
            <FaBook /> Courses {showCoursesOptions ? <FaChevronUp /> : <FaChevronDown />}
          </li>
          {showCoursesOptions && (
            <ul className="sub-menu">
              <li 
                className={activeSection === "addCourse" ? "active" : ""} 
                onClick={() => handleSectionClick("addCourse")}
              >
                <FaPlus /> Add Course
              </li>
              <li 
                className={activeSection === "manageCourses" ? "active" : ""} 
                onClick={() => handleSectionClick("manageCourses")}
              >
                <FaList /> Manage Courses
              </li>
            </ul>
          )}

          {/* Interview Schedule */}
          <li onClick={() => setShowInterviewOptions(!showInterviewOptions)}>
            <FaCalendarAlt /> Interview Schedule {showInterviewOptions ? <FaChevronUp /> : <FaChevronDown />}
          </li>
          {showInterviewOptions && (
            <ul className="sub-menu">
              <li 
                className={activeSection === "scheduleInterview" ? "active" : ""} 
                onClick={() => handleSectionClick("scheduleInterview")}
              >
                <FaCalendarAlt /> Schedule Interview
              </li>
              <li 
                className={activeSection === "manageInterview" ? "active" : ""} 
                onClick={() => handleSectionClick("manageInterview")}
              >
                <FaUserCheck /> Manage Interview
              </li>
            </ul>
          )}

          {/* Manage Fees - NEWLY ADDED */}
         

          {/* Enquiries */}
          <li 
            className={activeSection === "enquiries" ? "active" : ""} 
            onClick={() => handleSectionClick("enquiries")}
          >
            <FaQuestionCircle /> Enquiries
          </li>

          {/* Logout */}
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              <FaSignOutAlt /> Logout
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default SidebarAdmin;
