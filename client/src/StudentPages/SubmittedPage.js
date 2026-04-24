import React from 'react';
import '../Styles/SubmittedPage.css'; // Optional: Add styles for this component

const SubmittedPage = () => {
  return (
    <div className="submitted-page">
      <h3>Your Application is Already Submitted</h3>
      <p>Thank you for submitting your application. We will review it and get back to you soon.</p>
      <button disabled>Application Submitted</button>
    </div>
  );
};

export default SubmittedPage;