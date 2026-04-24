import React from "react";
import { 
  FaHome, FaClipboardCheck, FaUserTie, 
   FaSignOutAlt 
} from "react-icons/fa";
import "../Styles/FacultySidebar.css";

const FacultySidebar = ({ user, scrollingDown, handleLogout, setActiveSection }) => {
  return (
    <div className={`sidebar-faculty ${scrollingDown ? "hide-sidebar" : ""}`}>
      <h2>{user?.name || "Faculty"}</h2>
      <nav>
        <ul>
          <li onClick={() => setActiveSection("dashboard")}>
            <FaHome /> Dashboard
          </li>
          <li onClick={() => setActiveSection("interviewSchedule")}>
            <FaClipboardCheck /> Interview Schedule
          </li>
          <li onClick={() => setActiveSection("sendResults")}>
            <FaUserTie /> Send Results
          </li>
          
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

export default FacultySidebar;
