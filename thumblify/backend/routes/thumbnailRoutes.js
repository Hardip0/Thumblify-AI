const express = require('express');
const router = express.Router();
const {
  generateThumbnail,
  getHistory,
  deleteThumbnail,
  incrementDownload
} = require('../controllers/thumbnailController');
const { protect, requireCredits } = require('../middleware/auth');
const { upload } = require('../config/cloudinary');

router.post('/generate', protect, requireCredits, generateThumbnail);
router.get('/history', protect, getHistory);
router.delete('/:id', protect, deleteThumbnail);
router.post('/:id/download', protect, incrementDownload);

module.exports = router;
