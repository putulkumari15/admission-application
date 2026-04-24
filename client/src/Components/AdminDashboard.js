import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SidebarAdmin from "./AdminSidebar";
import AdminHome from "../AdminPages/AdminHome";
import Enquiries from "../AdminPages/Enquiries";
import Reports from "../AdminPages/Reports";
import AddCourse from "../AdminPages/AddCourse";
import ManageCourses from "../AdminPages/ManageCourses";
import RegUser from "../AdminPages/RegUser";
import TotalApplications from "../AdminPages/TotalApplications";
import ScheduleInterview from "../AdminPages/ScheduleInterview";
import ManageInterview from "../AdminPages/ManageInterview";
import "../Styles/AdminSidebar.css";

const AdminDashboard = () => {
  const admin = JSON.parse(localStorage.getItem("currentAdmin"));
  const navigate = useNavigate();

  const [scrollingDown, setScrollingDown] = useState(false);
  const [activeSection, setActiveSection] = useState("dashboard");

  useEffect(() => {
    let lastScrollY = window.scrollY;
    const handleScroll = () => {
      setScrollingDown(window.scrollY > lastScrollY);
      lastScrollY = window.scrollY <= 0 ? 0 : window.scrollY;
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    alert("You have been logged out.");
    navigate("/");
  };

  // Function to render the correct section
  const renderSection = () => {
    switch (activeSection) {
      case "RegUser":
        return <RegUser />;
      case "totalApplications":
        return <TotalApplications />;
      case "reports":
        return <Reports />;
      case "addCourse":
        return <AddCourse />;
      case "manageCourses":
        return <ManageCourses />;
      case "scheduleInterview":
        return <ScheduleInterview />;
      case "manageInterview":
        return <ManageInterview />;
      case "enquiries":
        return <Enquiries />;
      default:
        return <AdminHome admin={admin} setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="admin-dashboard">
      <SidebarAdmin 
        admin={admin} 
        scrollingDown={scrollingDown} 
        handleLogout={handleLogout} 
        setActiveSection={setActiveSection}
      />
      <div className="admin-main-content">
        {renderSection()}
      </div>
    </div>
  );
};

export default AdminDashboard;
