import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import StudentSidebar from "./StudentSidebar";
import StudentHome from "../StudentPages/StudentHome";
import AdmissionForm from "../StudentPages/AdmissionForm";
import ChangePassword from "../StudentPages/ChangePassword";
import SubmitFee from "../StudentPages/SubmitFee";
import Profile from "../StudentPages/Profile";
import ViewApplication from "../StudentPages/ViewApplication";
import "../Styles/StudentSidebar.css";

const StudentDashboard = () => {
  const navigate = useNavigate();
  const storedUser = localStorage.getItem("currentUser");
  const user = storedUser && storedUser !== "undefined" ? JSON.parse(storedUser) : null;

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

  const renderSection = () => {
    switch (activeSection) {
      case "admissionForm":
        return <AdmissionForm />;
      case "submitFees":
        return < SubmitFee/>;

         case "ViewApplication":
        return < ViewApplication/>;

    
      case "profile":
        return <Profile />;
      case "changePassword":
        return <ChangePassword />;
      default:
        return <StudentHome user={user} setActiveSection={setActiveSection} />; // Pass setActiveSection
    }
  };

  return (
    <div className="student-dashboard">
      <StudentSidebar
        user={user}
        scrollingDown={scrollingDown}
        handleLogout={handleLogout}
        setActiveSection={setActiveSection} // Pass setActiveSection to Sidebar
      />
      <div className="student-main-content">{renderSection()}</div>
    </div>
  );
};

export default StudentDashboard;
