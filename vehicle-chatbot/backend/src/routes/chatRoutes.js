const express = require('express');
const router = express.Router();
const { getDiagnosis } = require('../controllers/chatController');

// Define the POST route for getting a diagnosis
router.post('/diagnose', getDiagnosis);

module.exports = router;