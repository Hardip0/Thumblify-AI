const User = require('../models/User');
const Thumbnail = require('../models/Thumbnail');
const { cloudinary, upload } = require('../config/cloudinary');

// @desc    Get user profile
// @route   GET /api/user/profile
// @access  Private
exports.getProfile = async (req, res) => {
  const user = await User.findById(req.user._id);
  const thumbnailCount = await Thumbnail.countDocuments({ userId: req.user._id });

  res.json({
    success: true,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      plan: user.plan,
      credits: user.credits,
      totalGenerated: user.totalGenerated,
      role: user.role,
      createdAt: user.createdAt,
      thumbnailCount
    }
  });
};

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
exports.updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    const updates = {};
    if (name) updates.name = name;

    // Handle avatar upload
    if (req.file) {
      updates.avatar = req.file.path;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    });

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
        plan: user.plan,
        credits: user.credits
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get dashboard stats
// @route   GET /api/user/stats
// @access  Private
exports.getStats = async (req, res, next) => {
  try {
    const totalThumbnails = await Thumbnail.countDocuments({ userId: req.user._id });
    const thisMonth = new Date();
    thisMonth.setDate(1);

    const thisMonthCount = await Thumbnail.countDocuments({
      userId: req.user._id,
      createdAt: { $gte: thisMonth }
    });

    const styleBreakdown = await Thumbnail.aggregate([
      { $match: { userId: req.user._id } },
      { $group: { _id: '$style', count: { $sum: 1 } } }
    ]);

    const recentThumbnails = await Thumbnail.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .limit(6);

    res.json({
      success: true,
      stats: {
        totalThumbnails,
        thisMonthCount,
        credits: req.user.credits,
        plan: req.user.plan,
        styleBreakdown,
        recentThumbnails
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Upload avatar
// @route   POST /api/user/avatar
// @access  Private
exports.uploadAvatar = [
  upload.single('avatar'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file uploaded' });
      }

      const user = await User.findByIdAndUpdate(
        req.user._id,
        { avatar: req.file.path },
        { new: true }
      );

      res.json({ success: true, avatar: user.avatar });
    } catch (err) {
      next(err);
    }
  }
];
