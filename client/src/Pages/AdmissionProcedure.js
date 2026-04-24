import React from "react";
import "../Styles/AdmissionProcedure.css"; // Import the CSS file

const AdmissionProcedure = () => {
  return (
    <div className="admission-container">
      <h1>Admission Procedure</h1>
      <p>
        <strong>Admission open for all the PG Programmes for the Academic year 2024 - 2025:</strong>
      </p>
      <ul>
        <li>MA (English)</li>
        <li>MCA</li>
        <li>MBA</li>
        <li>M.Com (Financial Analysis)</li>
        <li>M.Sc (Organic Chemistry)</li>
        <li>M.Voc (Banking & Finance)</li>
        <li>M.Sc (Computer Science)</li>
        <li>M.Com (Regular)</li>
        <li>M.Sc (Biological Sciences)</li>
        <li>M.Sc (Wellness & Counselling)</li>
        <li>M.Sc (Mathematics)</li>
        <li>M.Sc (Psychology)</li>
      </ul>

      <p>
        - Students fulfilling the eligibility criteria may seek admission through
        the college admission office.<br />
        - Application forms are available at the Post Graduate Centre of the college or
        can be downloaded.<br />
        - Admission will be based on an interview held by the college as well as the
        marks secured in degree.<br />
        - For MCA and MBA, candidates must qualify either in CMAT, K-MAT, PGCET
        Examination, or in any one National Level Eligibility Test.
      </p>

      <h2>Selection Process</h2>
      <p>
        The final selection is based on the performance in the qualifying examination,
        entrance test, and interview.
      </p>

      <h2>Certificates to be Produced</h2>
      <ul>
        <li>SSLC, PUC/+2, Degree marks cards (Original + 1 set photocopy)</li>
        <li>Provisional Degree Certificate (Original + photocopy)</li>
        <li>Transfer Certificate (Original + photocopy)</li>
        <li>SC/ST/OBC/Category certificate copy</li>
        <li>Migration Certificate for Students from other Universities (Original + photocopy)</li>
      </ul>

      <h2>Fee Regulations</h2>
      <p>
        Fees structure for those who studied under Universities of Karnataka:
      </p>
      <p><strong>PG Fee Structure for the academic year 2023-24:</strong></p>
      <table>
        <thead>
          <tr>
            <th>Course</th>
            <th>Fees (per semester)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>MBA</td><td>Rs. 75,000/-</td></tr>
          <tr><td>MCA</td><td>Rs. 49,500/-</td></tr>
          <tr><td>MA (ENG)</td><td>Rs. 41,250/-</td></tr>
          <tr><td>M.Sc. (Organic Chemistry)</td><td>Rs. 35,000/-</td></tr>
          <tr><td>M.Com (FA)</td><td>Rs. 40,000/-</td></tr>
          <tr><td>M.Voc (B & F)</td><td>Rs. 40,000/-</td></tr>
          <tr><td>M.Com Regular</td><td>Rs. 40,000/-</td></tr>
          <tr><td>M.Sc. (Computer Science)</td><td>Rs. 37,500/-</td></tr>
          <tr><td>M.Sc. (Mathematics)</td><td>Rs. 32,500/-</td></tr>
          <tr><td>M.Sc. (Psychology)</td><td>Rs. 40,000/-</td></tr>
          <tr><td>M.Sc. (Biological Science)</td><td>Rs. 40,000/-</td></tr>
          <tr><td>M.Sc. (Wellness Counselling)</td><td>Rs. 35,000/-</td></tr>
        </tbody>
      </table>

  
    </div>
  );
};

export default AdmissionProcedure;
