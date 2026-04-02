const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// Public profile retrieval
router.get('/profile/:username', userController.getPublicProfile);

module.exports = router;
