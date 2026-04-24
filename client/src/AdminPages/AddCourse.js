import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../Styles/AddCourse.css";

const AddCourse = () => {
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!courseName.trim()) {
      alert("Course Name is required!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/courses", { courseName, description });
      alert("Course added successfully!");

      // Redirect to Admin Dashboard after adding a course
      navigate("/admin-dashboard");
      
    } catch (error) {
      console.error("Error adding course:", error);
      alert("Failed to add course!");
    }
  };

  return (
    <div className="course-container">
      <h3>Add Course</h3>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course Name <span className="required">*</span></label>
          <input
            type="text"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  );
};

export default AddCourse;
