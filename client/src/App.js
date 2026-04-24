import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header"; // Adjust the path based on your structure
import Footer from "./Components/Footer"; // Import Footer
import ContactPage from "./Pages/ContactPage";
import HomePage from "./Pages/HomePage";
import AboutUsPage from "./Pages/AboutUsPage";
import GuidelinesRules from "./Pages/GuidelinesRules"
import StudentAchievements from "./Pages/StudentAchievements";
import ChoiceBasedCreditSystem from "./Pages/ChoiceBasedCreditSystem"
import ProgrammesOffered from "./Pages/ProgrammesOffered";
import AdmissionProcedure from "./Pages/AdmissionProcedure";
import EligibilityCriteria from "./Pages/EligibilityCriteria";
import StudentDashboard from "./Components/StudentDashboard";
import AdminDashboard from "./Components/AdminDashboard";
import StudentLogin from "./Components/StudentLogin";
import FacultyLogin from "./Components/FacultyLogin";
import Admin from "./Components/Admin";
import FacultyDashboard from "./Components/FacultyDashboard";

function App() {
  return (
    
      <Router>
        <Header />
        <div className="main-content">
          {/* Main content wrapped in Routes */}
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/aboutus" element={<AboutUsPage />} />
            <Route path="/ContactPage" element={<ContactPage />} />
            <Route path="/guidelines-rules" element={<GuidelinesRules />} />
            <Route path="/student-achievements" element={<StudentAchievements />} />
            <Route path="/choice-based-credit-system" element={<ChoiceBasedCreditSystem />}/>
            <Route path="/programmes-offered" element={<ProgrammesOffered />} />
            <Route path="/admission-procedure" element={<AdmissionProcedure />} />
            <Route path="/eligibility-criteria" element={<EligibilityCriteria />} />
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/student-login" element={<StudentLogin />} />
            <Route path="/faculty-login" element={<FacultyLogin />} />
            <Route path="/admin-login" element={<Admin/>} />
            <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
          </Routes>
        </div>
        <Footer /> {/* Add Footer here */}
      </Router>
   
  );
}

export default App;
