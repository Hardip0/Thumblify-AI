const express = require('express');
const router = express.Router();
const { getProfile, updateProfile, getStats, uploadAvatar } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateProfile);
router.get('/stats', protect, getStats);
router.post('/avatar', protect, uploadAvatar);

module.exports = router;
