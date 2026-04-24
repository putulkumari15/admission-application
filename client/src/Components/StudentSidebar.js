import React from "react"; // Removed useState
import { 
  FaHome, FaFileAlt, FaMoneyCheckAlt, 
  FaUser, FaKey, FaSignOutAlt 
} from "react-icons/fa";
import "../Styles/StudentSidebar.css";

const StudentSidebar = ({ user, scrollingDown, handleLogout, setActiveSection }) => {
  return (
    <div className={`sidebar-student ${scrollingDown ? "hide-sidebar" : ""}`}>
      <h2>{user?.name || "User"}</h2>
      <nav>
        <ul>
          <li onClick={() => setActiveSection("dashboard")}>
            <FaHome /> Dashboard
          </li>
          <li onClick={() => setActiveSection("admissionForm")}>
            <FaFileAlt /> Admission Form
          </li>


        


          
          <li onClick={() => setActiveSection("submitFees")}>
            <FaMoneyCheckAlt /> Submit Fees
          </li>
          
          <li onClick={() => setActiveSection("profile")}>
            <FaUser /> Profile
          </li>
          <li onClick={() => setActiveSection("changePassword")}>
            <FaKey /> Change Password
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

export default StudentSidebar;