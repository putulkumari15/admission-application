import React, { useState } from "react";
import { FaHome, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../Styles/ContactPage.css";
import axios from "axios"; // Import axios

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const navigate = useNavigate(); // For page redirection

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:5000/api/enquiries", formData); // Send data to backend
      alert("Enquiry submitted successfully!");
      setFormData({ name: "", email: "", mobile: "", message: "" }); // Clear form
      navigate("/"); // Redirect to the home page after submission
    } catch (error) {
      console.error("Error submitting enquiry:", error);
      alert("Failed to submit enquiry. Please try again.");
    }
  };

  return (
    <div className="contact-page">
      <div className="contact-header">
        <div className="contact-item">
          <FaHome className="icon" />
          <div className="contact-text">
            <p>
              <strong>Jyoti Nivas College (Autonomous)</strong>
            </p>
            <p>Post Graduate Centre,</p>
            <p>Hosur Road, Bangalore - 560095</p>
          </div>
        </div>
        <div className="contact-item">
          <FaPhoneAlt className="icon" />
          <div className="contact-text">
            <p>
              <strong>080-25502143 / 080-25529119</strong>
            </p>
            <p>Post-Graduation Block</p>
          </div>
        </div>
        <div className="contact-item">
          <FaEnvelope className="icon" />
          <div className="contact-text">
            <p>jncpgcourses@gmail.com</p>
            <p>Send us your query anytime!</p>
          </div>
        </div>
      </div>

      <div className="contact-placements">
        <p>
          <strong>Placement Cell:</strong> 9538924861
        </p>
        <p>
          <strong>For Admission Enquiries, Please Contact:</strong>
        </p>
        <p>Ms. Jaya Thomas - 88849 82277</p>
        <p>Mr. Bhagayanathan - 89711 92474</p>
        <p>Ms. Vijaya - 98809 90642</p>
        <p>
          <strong>Contact Timing:</strong> 10:00 am to 5:00 pm from Monday to
          Saturday
        </p>
      </div>

      <h2>Feedback Form</h2>
      <form onSubmit={handleSubmit} className="contact-form">
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Mobile No:</label>
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Message:</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <button type="submit">Submit</button>
      </form>

      <h2>Our Location</h2>
      <div className="map-container">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.9202265998785!2d77.604549!3d12.9198354!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae168cb3803b35%3A0x6b6239fc2db4ad26!2sJyoti%20Nivas%20College%20Autonomous!5e0!3m2!1sen!2sin!4v1669389301969!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          title="Jyoti Nivas College Location on Google Maps"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactPage;
