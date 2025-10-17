const express = require('express');
const multer = require('multer');
const { uploadCSV } = require('../controllers/uploadController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/', authMiddleware, upload.single('file'), uploadCSV);

module.exports = router;