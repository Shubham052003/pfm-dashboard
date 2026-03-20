const express = require('express');
const router = express.Router();

const {
  register,
  login,
  getMe
} = require('../controllers/authController');

// POST API
router.post('/register', register);
router.post('/login', login);

// GET API
router.get('/me', getMe);

module.exports = router;