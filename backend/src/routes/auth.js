const express = require('express');
const router = express.Router();
const { loginUser } = require('../controllers/authController');

// ✅ Test route
router.get('/test', (req, res) => {
  res.json({ message: 'Auth route working fine!' });
});

// ✅ Login route
router.post('/login', loginUser);

module.exports = router;