import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/ManageCourse.css";

const ManageCourse = () => {
  const [courses, setCourses] = useState([]);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseName, setCourseName] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/courses");
      setCourses(response.data);
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const handleEdit = (course) => {
    setEditingCourse(course.id);
    setCourseName(course.courseName);
    setDescription(course.description);
  };

  const handleUpdate = async () => {
    if (!courseName) {
      alert("Course name is required!");
      return;
    }

    try {
      await axios.put(`http://localhost:5000/api/courses/${editingCourse}`, {
        courseName,
        description,
      });
      alert("Course updated successfully!");
      setEditingCourse(null);
      fetchCourses(); // Refresh course list
    } catch (error) {
      console.error("Error updating course:", error);
      alert("Failed to update course!");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`http://localhost:5000/api/courses/${id}`);
        alert("Course deleted successfully!");
        fetchCourses();
      } catch (error) {
        console.error("Error deleting course:", error);
        alert("Failed to delete course!");
      }
    }
  };

  return (
    <div className="manage-course-container">
      <h3>Manage Course</h3>
      <table className="course-table">
        <thead>
          <tr>
            <th>S.No</th>
            <th>Course Name</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 ? (
            <tr>
              <td colSpan="4">No courses available</td>
            </tr>
          ) : (
            courses.map((course, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>
                  {editingCourse === course.id ? (
                    <input
                      type="text"
                      value={courseName}
                      onChange={(e) => setCourseName(e.target.value)}
                    />
                  ) : (
                    course.courseName
                  )}
                </td>
                <td>
                  {editingCourse === course.id ? (
                    <input
                      type="text"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                    />
                  ) : (
                    course.description
                  )}
                </td>
                <td>
                  {editingCourse === course.id ? (
                    <>
                      <button className="save-btn" onClick={handleUpdate}>💾 Save</button>
                      <button className="cancel-btn" onClick={() => setEditingCourse(null)}>❌ Cancel</button>
                    </>
                  ) : (
                    <>
                      <button className="edit-btn" onClick={() => handleEdit(course)}>📝 Edit</button>
                      <button className="delete-btn" onClick={() => handleDelete(course.id)}>🗑️ Delete</button>
                    </>
                  )}
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ManageCourse;
