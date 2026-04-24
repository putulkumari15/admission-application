const multer = require('multer');
const path = require('path');
const connection = require('../db'); // Import the existing database connection

// File upload configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.resolve(__dirname, '../uploads')); // Use path.resolve for compatibility
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname); // Unique filename
  },
});

const upload = multer({ storage });

// Handle form submission
const submitForm = (req, res) => {
  try {
    const formData = req.body;
    const files = req.files;

    console.log('Form Data:', formData);
    console.log('Files:', files);

    // Map files to their respective fields
    const filePaths = {};
    files.forEach((file) => {
      filePaths[file.fieldname] = file.path;
    });

    // Insert into admissions table (including education)
    const query = `
      INSERT INTO admission (
        course, firstName, dateOfBirth, mobileNumber, fatherName, nationality,
        correspondenceAddress, emailAddress, gender, motherName, caste,
        permanentAddress, education, studentPhoto, transferCertificate,
        marksheet10th, marksheet12th, degreeCertificate, signature, declaration
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
      formData.course,
      formData.firstName,
      formData.dateOfBirth,
      formData.mobileNumber,
      formData.fatherName,
      formData.nationality,
      formData.correspondenceAddress,
      formData.emailAddress,
      formData.gender,
      formData.motherName,
      formData.caste,
      formData.permanentAddress,
      formData.education, // Include education data
      filePaths.studentPhoto || null,
      filePaths.transferCertificate || null,
      filePaths.marksheet10th || null,
      filePaths.marksheet12th || null,
      filePaths.degreeCertificate || null,
      filePaths.signature || null,
      formData.declaration === 'true' ? 1 : 0, // Convert to boolean (1 or 0)
    ];

    connection.query(query, values, (err, results) => {
      if (err) {
        console.error('Error inserting data into MySQL:', err);
        return res.status(500).json({ message: 'Error submitting form' });
      }

      const admissionId = results.insertId;
      console.log('Data inserted into admissions table:', admissionId);

      // Insert education details into education_details table
      const education = JSON.parse(formData.education);

      const educationQuery = `
        INSERT INTO education_detail (
          admission_id, level, boardOrUniversity, year, percentage, stream
        ) VALUES (?, ?, ?, ?, ?, ?)
      `;

      // Use Promise.all to handle multiple education inserts
      const educationPromises = education.map((edu) => {
        const eduValues = [
          admissionId,
          edu.level,
          edu.boardOrUniversity,
          edu.year,
          edu.percentage,
          edu.stream,
        ];

        return new Promise((resolve, reject) => {
          connection.query(educationQuery, eduValues, (eduErr) => {
            if (eduErr) {
              console.error('Error inserting education details:', eduErr);
              reject(eduErr);
            } else {
              resolve();
            }
          });
        });
      });

      // Wait for all education inserts to complete
      Promise.all(educationPromises)
        .then(() => {
          res.status(200).json({ message: 'Form submitted successfully!' });
        })
        .catch((eduErr) => {
          console.error('Error inserting education details:', eduErr);
          res.status(500).json({ message: 'Error submitting education details' });
        });
    });
  } catch (error) {
    console.error('Error processing form:', error);
    res.status(500).json({ message: 'Error processing form' });
  }
};

module.exports = { submitForm, upload };