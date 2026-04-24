import React from "react";
const AdmissionDetails = ({
  formData,
  applicationNo,
  registrationDate,
  handleEdit,
}) => {
  const handlePrint = () => {
    const printContent = document.getElementById("printable-content").innerHTML;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload();
  };

  const renderFileLink = (file) => {
    if (!file) return "Not Uploaded";
    if (typeof file === "string") {
      return <a href={file} target="_blank" rel="noopener noreferrer">View File</a>;
    }

    
    return (
      <a href={URL.createObjectURL(file)} target="_blank" rel="noopener noreferrer">
        View File
      </a>
    );
  };

  return (
    <div className="View-form">
      <p>
        <button onClick={handlePrint}>Print Application</button>
       
      </p>

      <div id="printable-content">
        <p>
          <strong>Course Applied:</strong> {formData.course}
        </p>
        <table>
          <tbody>
            <tr>
              <td><strong>Applicant No.</strong></td>
              <td>{applicationNo}</td>
            </tr>
            <tr>
              <td><strong>Applicant Name</strong></td>
              <td>{formData.firstName}</td>
              <td><strong>Profile Photo</strong></td>
              <td>
                {formData.studentPhoto && (
                  <img
                    src={typeof formData.studentPhoto === "string"
                      ? formData.studentPhoto
                      : URL.createObjectURL(formData.studentPhoto)}
                    alt="Profile"
                    className="profile-photo"
                  />
                )}
              </td>
            </tr>
            <tr>
              <td><strong>Course Applied</strong></td>
              <td>{formData.course}</td>
              <td><strong>Registration Date</strong></td>
              <td>{registrationDate}</td>
            </tr>
            <tr>
              <td><strong>Applicant Email</strong></td>
              <td>{formData.emailAddress}</td>
              <td><strong>Date of Birth</strong></td>
              <td>{formData.dateOfBirth}</td>
            </tr>
            <tr>
              <td><strong>Gender</strong></td>
              <td>{formData.gender}</td>
              <td><strong>Mobile Number</strong></td>
              <td>{formData.mobileNumber}</td>
            </tr>
            <tr>
              <td><strong>Father's Name</strong></td>
              <td>{formData.fatherName}</td>
              <td><strong>Mother's Name</strong></td>
              <td>{formData.motherName}</td>
            </tr>
            <tr>
              <td><strong>Nationality</strong></td>
              <td>{formData.nationality}</td>
              <td><strong>Caste</strong></td>
              <td>{formData.caste}</td>
            </tr>
            <tr>
              <td><strong>Correspondence Address</strong></td>
              <td>{formData.correspondenceAddress}</td>
              <td><strong>Permanent Address</strong></td>
              <td>{formData.permanentAddress}</td>
            </tr>

            {/* Files Section */}
            <tr>
              <td><strong>Transfer Certificate:</strong></td>
              <td>{renderFileLink(formData.transferCertificate)}</td>
              <td><strong>10th Marksheet:</strong></td>
              <td>{renderFileLink(formData.marksheet10th)}</td>
            </tr>
            <tr>
              <td><strong>12th Marksheet:</strong></td>
              <td>{renderFileLink(formData.marksheet12th)}</td>
              <td><strong>Degree Certificate:</strong></td>
              <td>{renderFileLink(formData.degreeCertificate)}</td>
            </tr>

            {/* Educational Qualifications */}
            <tr>
              <td colSpan="4">
                <table>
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
                        <td>{edu.boardOrUniversity}</td>
                        <td>{edu.year}</td>
                        <td>{edu.percentage}</td>
                        <td>{edu.stream}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </td>
            </tr>
            <tr>
              <td colSpan="4">
                <p>
                  <strong>Declaration:</strong>{" "}
                  {formData.declaration ? "Agreed" : "Not Agreed"}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdmissionDetails;
