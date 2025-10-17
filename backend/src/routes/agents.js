const express = require('express');
const router = express.Router();
const { addAgent, getAgents } = require('../controllers/agentController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.post('/', authMiddleware, addAgent);
router.get('/', authMiddleware, getAgents);

module.exports = router;