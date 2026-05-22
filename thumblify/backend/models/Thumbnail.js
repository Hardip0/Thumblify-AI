const mongoose = require('mongoose');

const thumbnailSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  prompt: {
    type: String,
    required: [true, 'Prompt is required'],
    trim: true,
    maxlength: [500, 'Prompt cannot exceed 500 characters']
  },
  optimizedPrompt: {
    type: String,
    default: ''
  },
  generatedImage: {
    type: String, // Cloudinary URL
    required: true
  },
  publicId: {
    type: String, // Cloudinary public ID for deletion
    default: ''
  },
  style: {
    type: String,
    enum: ['gaming', 'tech', 'education', 'vlog', 'podcast', 'finance', 'general'],
    default: 'general'
  },
  suggestedTitle: {
    type: String,
    default: ''
  },
  tags: [String],
  isPublic: {
    type: Boolean,
    default: false
  },
  downloadCount: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Index for faster queries
thumbnailSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Thumbnail', thumbnailSchema);
