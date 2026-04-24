import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Styles/RegUser.css";

const RegUser = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchRegisteredUsers();
  }, []);

  const fetchRegisteredUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/admin/registered-users"
      );
      setUsers(response.data);
    } catch (error) {
      console.error(
        "Error fetching registered users:",
        error.response?.data?.error || error.message
      );
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:5000/api/admin/delete-user/${id}`);
        setUsers(users.filter(user => user.id === id ? false : true));
        alert("User deleted successfully");
      } catch (error) {
        console.error("Error deleting user:", error.response?.data?.error || error.message);
        alert("Failed to delete user. Please try again.");
      }
    }
  };

  const handleView = (user) => {
    alert(`User Details:\nID: ${user.id}\nName: ${user.name}\nEmail: ${user.email}\nPhone: ${user.phone}`);
  };

  return (
    <div className="reg-user-container">
      <h2>Registered Users</h2>
      {users.length === 0 ? (
        <p>No registered users found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <button onClick={() => handleView(user)}>View</button>
                  <button onClick={() => handleDelete(user.id)} className="delete-btn">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default RegUser;