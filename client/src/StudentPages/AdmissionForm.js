import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../Styles/AdmissionForm.css';
import AdmissionDetails from './ViewApplication';

const AdmissionForm = () => {
  const [formData, setFormData] = useState({
    course: '',
    firstName: '',
    dateOfBirth: '',
    mobileNumber: '',
    fatherName: '',
    nationality: '',
    correspondenceAddress: '',
    emailAddress: '',
    gender: '',
    studentPhoto: null,
    motherName: '',
    caste: '',
    permanentAddress: '',
    education: [
      { level: '10th', boardOrUniversity: '', year: '', percentage: '', stream: '' },
      { level: '12th', boardOrUniversity: '', year: '', percentage: '', stream: '' },
      { level: 'Degree (UG)', boardOrUniversity: '', year: '', percentage: '', stream: '' },
    ],
    transferCertificate: null,
    marksheet10th: null,
    marksheet12th: null,
    degreeCertificate: null,
    declaration: false,
    signature: null,
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [applicationNo, setApplicationNo] = useState('');
  const [registrationDate, setRegistrationDate] = useState('');
  const [error, setError] = useState('');

  // Generate application number when component mounts
  useEffect(() => {
    if (!applicationNo) {
      const generatedAppNo = `APP-${Math.floor(100000 + Math.random() * 900000)}`;
      setApplicationNo(generatedAppNo);
      const currentDate = new Date().toISOString().split('T')[0];
      setRegistrationDate(currentDate);
    }
  }, [applicationNo]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'mobileNumber') {
      if (/^\d{0,10}$/.test(value)) {
        setFormData({
          ...formData,
          [name]: value,
        });
        setError('');
      } else {
        setError('Mobile number must be exactly 10 digits and contain only numbers.');
      }
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({
      ...formData,
      [name]: files[0],
    });
  };

  const handleEducationChange = (index, e) => {
    const { name, value } = e.target;
    const updatedEducation = [...formData.education];
    updatedEducation[index][name] = value;
    setFormData({
      ...formData,
      education: updatedEducation,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.mobileNumber.length !== 10 || !/^\d+$/.test(formData.mobileNumber)) {
      setError('Mobile number must be exactly 10 digits and contain only numbers.');
      return;
    }

    if (!formData.declaration) {
      alert('Please accept the declaration to proceed.');
      return;
    }

    if (isSubmitted) {
      alert('You have already submitted the form.');
      return;
    }

    const submissionData = new FormData();
    submissionData.append('applicationNo', applicationNo);
    submissionData.append('registrationDate', registrationDate);

    Object.keys(formData).forEach((key) => {
      if (key === 'education') {
        submissionData.append(key, JSON.stringify(formData[key]));
      } else if (formData[key] !== null) {
        submissionData.append(key, formData[key]);
      }
    });

    try {
      const response = await axios.post('http://localhost:5000/api/submit-form', submissionData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      alert(response.data.message);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('Error submitting form. Please try again.');
    }
  };

  const handleViewDetails = () => {
    setShowDetails(true);
  };

  return (
    <div className="admission-form">
      <h3>Admission Form</h3>
      {isSubmitted && !showDetails ? (
        <>
          <p>You have already submitted the form.</p>
          <p>Your application number: <strong>{applicationNo}</strong></p>
          <button onClick={handleViewDetails}>View Application</button>
        </>
      ) : showDetails ? (
        <AdmissionDetails
          formData={formData}
          applicationNo={applicationNo}
          registrationDate={registrationDate}
          handleEdit={() => setShowDetails(false)}
        />
      ) : (
        <form onSubmit={handleSubmit}>
          <table>
            <tbody>
              {/* Application Number - Displayed first */}
              <tr>
                <td><label>Application Number</label></td>
                <td colSpan="3">
                  <input
                    type="text"
                    value={applicationNo}
                    readOnly
                    className="application-number"
                  />
                </td>
              </tr>

              {/* Course Applied - Displayed second */}
              <tr>
                <td><label>Course Applied</label></td>
                <td colSpan="3">
                  <select
                    name="course"
                    value={formData.course}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Course</option>
                    <option value="MA">MA</option>
                    <option value="MCA">MCA</option>
                    <option value="MSc">MSc</option>
                    <option value="MBA">MBA</option>
                    <option value="M.Com (Financial Analysis)">M.Com (Financial Analysis)</option>
                    <option value="M.Sc (Organic Chemistry)">M.Sc (Organic Chemistry)</option>
                    <option value="M.Voc. Banking and Finance">M.Voc. Banking and Finance</option>
                    <option value="M.Sc. Computer Science">M.Sc. Computer Science</option>
                    <option value="M.Sc. Biological Sciences">M.Sc. Biological Sciences</option>
                    <option value="M.Sc. Mathematics">M.Sc. Mathematics</option>
                    <option value="M.Sc. Psychology">M.Sc. Psychology</option>
                  </select>
                </td>
              </tr>

              {/* Basic Details */}
              <tr>
                <td colSpan="4">
                  <h4>Basic Details</h4>
                </td>
              </tr>
              <tr>
                <td><label>Full Name</label></td>
                <td>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                  />
                </td>
                <td><label>Email Address</label></td>
                <td>
                  <input
                    type="email"
                    name="emailAddress"
                    value={formData.emailAddress}
                    onChange={handleChange}
                    required
                  />
                </td>
              </tr>
              <tr>
                <td><label>Date of Birth</label></td>
                <td>
                  <input
                    type="date"
                    name="dateOfBirth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    required
                  />
                </td>
                <td><label>Gender</label></td>
                <td>
                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </td>
              </tr>
              <tr>
                <td><label>Mobile Number</label></td>
                <td>
                  <input
                    type="text"
                    name="mobileNumber"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                    required
                  />
                  {error && <p style={{ color: 'red' }}>{error}</p>}
                </td>
                <td><label>Father's Name</label></td>
                <td>
                  <input
                    type="text"
                    name="fatherName"
                    value={formData.fatherName}
                    onChange={handleChange}
                    required
                  />
                </td>
              </tr>
              <tr>
                <td><label>Mother's Name</label></td>
                <td>
                  <input
                    type="text"
                    name="motherName"
                    value={formData.motherName}
                    onChange={handleChange}
                    required
                  />
                </td>
                <td><label>Nationality</label></td>
                <td>
                  <input
                    type="text"
                    name="nationality"
                    value={formData.nationality}
                    onChange={handleChange}
                    required
                  />
                </td>
              </tr>
              <tr>
                <td><label>Caste</label></td>
                <td>
                  <select
                    name="caste"
                    value={formData.caste}
                    onChange={handleChange}
                  >
                    <option value="">Select Caste</option>
                    <option value="General">General</option>
                    <option value="OBC">OBC</option>
                    <option value="SC">SC</option>
                    <option value="ST">ST</option>
                  </select>
                </td>
                <td><label>Student Photo</label></td>
                <td>
                  <input
                    type="file"
                    name="studentPhoto"
                    onChange={handleFileChange}
                    accept="image/*"
                    required
                  />
                </td>
              </tr>
              <tr>
                <td><label>Correspondence Address</label></td>
                <td colSpan="3">
                  <textarea
                    name="correspondenceAddress"
                    value={formData.correspondenceAddress}
                    onChange={handleChange}
                    required
                    rows="3"
                  />
                </td>
              </tr>
              <tr>
                <td><label>Permanent Address</label></td>
                <td colSpan="3">
                  <textarea
                    name="permanentAddress"
                    value={formData.permanentAddress}
                    onChange={handleChange}
                    required
                    rows="3"
                  />
                </td>
              </tr>

              {/* Educational Qualifications */}
              <tr>
                <td colSpan="4">
                  <h4>Educational Qualifications</h4>
                </td>
              </tr>
              <tr>
                <td colSpan="4">
                  <table className="education-table">
                    <thead>
                      <tr>
                        <th>Level</th>
                        <th>Board/University</th>
                        <th>Year</th>
                        <th>Percentage</th>
                        <th>Stream</th>
                      </tr>
                    </thead>
                    <tbody>
                      {formData.education.map((edu, index) => (
                        <tr key={index}>
                          <td>{edu.level}</td>
                          <td>
                            <input
                              type="text"
                              name="boardOrUniversity"
                              value={edu.boardOrUniversity}
                              onChange={(e) => handleEducationChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              name="year"
                              value={edu.year}
                              onChange={(e) => handleEducationChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              name="percentage"
                              value={edu.percentage}
                              onChange={(e) => handleEducationChange(index, e)}
                              required
                            />
                          </td>
                          <td>
                            <input
                              type="text"
                              name="stream"
                              value={edu.stream}
                              onChange={(e) => handleEducationChange(index, e)}
                              required
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </td>
              </tr>

              {/* Certificates & TC */}
              <tr>
                <td colSpan="4">
                  <h4>Certificates & Transfer Certificate</h4>
                </td>
              </tr>
              <tr>
                <td><label>Transfer Certificate (PDF)</label></td>
                <td>
                  <input
                    type="file"
                    name="transferCertificate"
                    onChange={handleFileChange}
                    accept=".pdf"
                  />
                </td>
                <td><label>10th Marksheet (PDF)</label></td>
                <td>
                  <input
                    type="file"
                    name="marksheet10th"
                    onChange={handleFileChange}
                    accept=".pdf"
                  />
                </td>
              </tr>
              <tr>
                <td><label>12th Marksheet (PDF)</label></td>
                <td>
                  <input
                    type="file"
                    name="marksheet12th"
                    onChange={handleFileChange}
                    accept=".pdf"
                  />
                </td>
                <td><label>Degree Certificate (PDF)</label></td>
                <td>
                  <input
                    type="file"
                    name="degreeCertificate"
                    onChange={handleFileChange}
                    accept=".pdf"
                  />
                </td>
              </tr>

              {/* Signature Upload */}
              <tr>
                <td><label>Signature (PDF/Image)</label></td>
                <td colSpan="3">
                  <input
                    type="file"
                    name="signature"
                    onChange={handleFileChange}
                    accept=".pdf, image/*"
                    required
                  />
                </td>
              </tr>

              {/* Declaration */}
              <tr>
                <td colSpan="4">
                  <label className="declaration-label">
                    <input
                      type="checkbox"
                      name="declaration"
                      checked={formData.declaration}
                      onChange={(e) => setFormData({ ...formData, declaration: e.target.checked })}
                      required
                    />
                    I hereby affirm that I will abide by the rules of conduct and discipline of the college. 
                    I also declare that the statements I have made in the form are true.
                  </label>
                </td>
              </tr>

              {/* Submit Button */}
              <tr>
                <td colSpan="4" className="submit-cell">
                  <button type="submit" className="submit-button">Submit Application</button>
                </td>
              </tr>
            </tbody>
          </table>
        </form>
      )}
    </div>
  );
};

export default AdmissionForm;