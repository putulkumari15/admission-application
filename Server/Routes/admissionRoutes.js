const express = require('express');
const { submitForm, upload } = require('../Controllers/admissionController');

const router = express.Router();

// Route to handle form submission
router.post('/submit-form', upload.any(), submitForm);

module.exports = router;