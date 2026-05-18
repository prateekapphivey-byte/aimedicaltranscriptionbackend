const express = require('express');
const router = express.Router();
const { upload } = require('../utils/fileHandler');
const { transcribeAudio } = require('../controllers/transcriptionController');


router.post('/transcribe', upload.single('audio'), transcribeAudio);

module.exports = router;