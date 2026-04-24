import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import FacultySidebar from "./FacultySidebar";
import FacultyHome from "../FacultyPages/FacultyHome";
import InterviewSchedule from "../FacultyPages/InterviewSchedule";
import SendResults from "../FacultyPages/SendResults";
import "../Styles/FacultySidebar.css";

const FacultyDashboard = () => {
  const faculty = JSON.parse(localStorage.getItem("currentFaculty")); // Get faculty data from localStorage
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
      case "interviewSchedule":
        return <InterviewSchedule />;
      case "sendResults":
        return <SendResults />;
    
      default:
        return <FacultyHome faculty={faculty} setActiveSection={setActiveSection} />;
    }
  };

  return (
    <div className="faculty-dashboard">
      <FacultySidebar
        faculty={faculty}
        scrollingDown={scrollingDown}
        handleLogout={handleLogout}
        setActiveSection={setActiveSection}
      />
      <div className="faculty-main-content">{renderSection()}</div>
    </div>
  );
};

export default FacultyDashboard;
