const express = require('express');
const router = express.Router();
const { submitFee } = require('../Controllers/FeesController'); // Corrected Import

// Use submitFee here
router.post('/fees', submitFee); // Route calling the controller

module.exports = router;
