import React, { useState } from "react";
import "../Styles/Header.css";
import { FaEnvelope, FaPhone, FaBars } from "react-icons/fa";
import { Link, useNavigate,useLocation } from "react-router-dom";

const Header = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

 const location = useLocation(); // Access current route using useLocation
  // List of routes where you want to hide the header (dashboard pages)
  const hideHeaderOnRoutes = [
    "/student-dashboard","/faculty-dashboard", 
    "/admin-dashboard"];
  // Check if the current route matches one of the routes where the header should be hidden (dashboard pages)
  const shouldHideHeader = hideHeaderOnRoutes.includes(location.pathname);

  // If the header should be hidden on the current route, return null to not render the header
  if (shouldHideHeader) {
    return null;
  }


  // Toggle dropdown
  const handleDropdown = (menu) => {
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  // Close all menus
  const closeAllMenus = () => {
    setActiveDropdown(null);
    setMenuOpen(false);
  };

  return (
    <header>
      <div className="contact-bar">
        {/* LEFT */}
        <div className="contact-info">
          <FaPhone /> <span>+123-456-7890</span>
          <FaEnvelope /> <span>info@college.com</span>
        </div>

        {/* MENU ICON */}
        <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars />
        </div>

        {/* NAV */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <Link to="/" onClick={closeAllMenus}>Home</Link>
          <Link to="/aboutus" onClick={closeAllMenus}>About Us</Link>

          {/* Academics */}
          <div className="dropdown">
            <span
              className="nav-item"
              onClick={() => handleDropdown("academics")}
            >
              Academics
            </span>

            {activeDropdown === "academics" && (
              <div className="dropdown-menu">
                <Link to="/guidelines-rules" onClick={closeAllMenus}>
                  Guidelines
                </Link>
                <Link to="/student-achievements" onClick={closeAllMenus}>
                  Achievements
                </Link>
                <Link to="/choice-based-credit-system" onClick={closeAllMenus}>
                  CBCS
                </Link>
              </div>
            )}
          </div>

          {/* Admissions */}
          <div className="dropdown">
            <span
              className="nav-item"
              onClick={() => handleDropdown("admissions")}
            >
              Admissions
            </span>

            {activeDropdown === "admissions" && (
              <div className="dropdown-menu">
                <Link to="/programmes-offered" onClick={closeAllMenus}>
                  Programmes
                </Link>
                <Link to="/admission-procedure" onClick={closeAllMenus}>
                  Procedure
                </Link>
                <Link to="/eligibility-criteria" onClick={closeAllMenus}>
                  Eligibility
                </Link>

                <span
                  className="apply-online-link"
                  onClick={() => {
                    navigate("/student-login");
                    closeAllMenus();
                  }}
                >
                  Apply Online
                </span>
              </div>
            )}
          </div>

          <Link to="/ContactPage" onClick={closeAllMenus}>
            Contact Us
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;