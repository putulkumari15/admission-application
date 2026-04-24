import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Styles/Enquiries.css";

const Enquiries = () => {
  const [enquiries, setEnquiries] = useState([]);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null); // Store selected enquiry
  // Fetch enquiries from backend
  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/enquiries"); // Fetch from backend
      setEnquiries(response.data);
    } catch (error) {
      console.error("Error fetching enquiries:", error);
    }
  };
  // Delete an enquiry from backend
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this enquiry?")) {
      try {
        await axios.delete(`http://localhost:5000/api/enquiries/${id}`); // Call backend to delete
        setEnquiries(enquiries.filter((enquiry) => enquiry.id !== id)); // Update state
      } catch (error) {
        console.error("Error deleting enquiry:", error);
      }
    }
  };
  // Open modal with enquiry details
  const handleView = (enquiry) => {
    setSelectedEnquiry(enquiry);
  };

  // Close modal
  const closeModal = () => {
    setSelectedEnquiry(null);
  };

  return (
    <div>
      <h2>Enquiries</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Sl.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Enquiry Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {enquiries.map((enquiry, index) => (
            <tr key={enquiry.id}>
              <td>{index + 1}</td>
              <td>{enquiry.name}</td>
              <td>{enquiry.email}</td>
              <td>{enquiry.mobile}</td>
              <td>{new Date(enquiry.enquiry_date).toLocaleString()}</td>
              <td>
                <button
                  style={{
                    backgroundColor: "purple",
                    color: "white",
                    marginRight: "5px",
                  }}
                  onClick={() => handleView(enquiry)}
                >
                  VIEW
                </button>
                <button
                  style={{ backgroundColor: "red", color: "white" }}
                  onClick={() => handleDelete(enquiry.id)}
                >
                  DELETE
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal for Enquiry Details */}
      {selectedEnquiry && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3>Enquiry Details</h3>
            <p>
              <strong>Name:</strong> {selectedEnquiry.name}
            </p>
            <p>
              <strong>Email:</strong> {selectedEnquiry.email}
            </p>
            <p>
              <strong>Phone:</strong> {selectedEnquiry.mobile}
            </p>
            <p>
              <strong>Enquiry Date:</strong>{" "}
              {new Date(selectedEnquiry.enquiry_date).toLocaleString()}
            </p>
            <p>
              <strong>Message:</strong> {selectedEnquiry.message}
            </p>
            <button
              onClick={closeModal}
              style={{ backgroundColor: "black", color: "white" }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enquiries;
