const Thumbnail = require('../models/Thumbnail');
const User = require('../models/User');
const { cloudinary } = require('../config/cloudinary');
const https = require('https');

// ─── AI Prompt Optimization ───────────────────────────────────────────────────
const optimizePrompt = (prompt, style) => {
  const styleEnhancements = {
    gaming: 'epic gaming thumbnail, dramatic lighting, vibrant neon colors, action-packed, high energy, HD quality',
    tech: 'modern tech thumbnail, clean minimalist design, blue tones, professional, futuristic UI elements',
    education: 'educational thumbnail, bright colors, clear text space, friendly and engaging, modern flat design',
    vlog: 'YouTube vlog thumbnail, lifestyle photography style, warm colors, authentic, human face prominent',
    podcast: 'podcast thumbnail, microphone, professional studio look, gradient background, bold typography space',
    finance: 'finance thumbnail, gold and green tones, charts, money elements, professional, trustworthy',
    general: 'professional YouTube thumbnail, eye-catching, high contrast, vivid colors, 16:9 ratio'
  };

  const enhancement = styleEnhancements[style] || styleEnhancements.general;
  return `${prompt}, ${enhancement}, 1280x720 thumbnail size, ultra realistic, detailed`;
};

// ─── Generate Thumbnail Title Suggestion ─────────────────────────────────────
const generateTitle = (prompt, style) => {
  const titles = {
    gaming: [`I Beat This IMPOSSIBLE ${prompt}`, `${prompt} - You Won't Believe This...`, `The Ultimate ${prompt} Guide`],
    tech: [`${prompt} Changes Everything`, `Why Everyone's Talking About ${prompt}`, `${prompt} - Full Review`],
    education: [`Learn ${prompt} in 10 Minutes`, `${prompt} Explained Simply`, `Master ${prompt} Today`],
    vlog: [`My ${prompt} Experience`, `A Day of ${prompt}`, `${prompt} - My Honest Review`],
    podcast: [`${prompt} - Deep Dive`, `The Truth About ${prompt}`, `${prompt} with Experts`],
    finance: [`Make Money with ${prompt}`, `${prompt} Will Change Your Finances`, `The ${prompt} Strategy`],
    general: [`Everything About ${prompt}`, `${prompt} - Watch This First`, `The Complete ${prompt} Guide`]
  };
  const arr = titles[style] || titles.general;
  return arr[Math.floor(Math.random() * arr.length)];
};

// ─── Call Stability AI API ────────────────────────────────────────────────────
const generateWithStabilityAI = (optimizedPrompt) => {
  return new Promise((resolve, reject) => {
    const apiKey = process.env.STABILITY_API_KEY;
    if (!apiKey) return reject(new Error('Stability AI API key not configured'));

    const body = JSON.stringify({
      text_prompts: [
        { text: optimizedPrompt, weight: 1 },
        { text: 'blurry, low quality, watermark, text, signature', weight: -1 }
      ],
      cfg_scale: 7,
      height: 576,
      width: 1024,
      samples: 1,
      steps: 30
    });

    const options = {
      hostname: 'api.stability.ai',
      path: '/v1/generation/stable-diffusion-xl-1024-v1-0/text-to-image',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
        Accept: 'application/json'
      }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.artifacts && parsed.artifacts[0]) {
            resolve(`data:image/png;base64,${parsed.artifacts[0].base64}`);
          } else {
            reject(new Error('No image returned from Stability AI'));
          }
        } catch (e) {
          reject(e);
        }
      });
    });

    req.on('error', reject);
    req.write(body);
    req.end();
  });
};

// ─── Upload base64 to Cloudinary ──────────────────────────────────────────────
const uploadToCloudinary = async (base64Image) => {
  const result = await cloudinary.uploader.upload(base64Image, {
    folder: 'thumblify/generated',
    transformation: [{ width: 1280, height: 720, crop: 'fill' }]
  });
  return { url: result.secure_url, publicId: result.public_id };
};

// @desc    Generate thumbnail
// @route   POST /api/thumbnail/generate
// @access  Private
exports.generateThumbnail = async (req, res, next) => {
  try {
    const { prompt, style = 'general' } = req.body;

    if (!prompt) {
      return res.status(400).json({ success: false, message: 'Prompt is required' });
    }

    const optimized = optimizePrompt(prompt, style);
    const suggestedTitle = generateTitle(prompt, style);

    let imageUrl, publicId;

    // Try Stability AI, fall back to free AI generation
    try {
      if (process.env.STABILITY_API_KEY && process.env.STABILITY_API_KEY !== 'your_stability_ai_key') {
        const base64 = await generateWithStabilityAI(optimized);
        const uploaded = await uploadToCloudinary(base64);
        imageUrl = uploaded.url;
        publicId = uploaded.publicId;
      } else {
        throw new Error("Stability AI key not configured or using dummy key");
      }
    } catch (aiError) {
      console.warn('AI generation failed, using Pollinations AI fallback:', aiError.message);
      
      const pollUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(optimized)}?width=1280&height=720&nologo=true`;
      
      const fetchImage = () => new Promise((resolve, reject) => {
        https.get(pollUrl, (res) => {
          if (res.statusCode !== 200) return reject(new Error('Pollinations failed with status: ' + res.statusCode));
          const chunks = [];
          res.on('data', c => chunks.push(c));
          res.on('end', () => resolve(`data:image/jpeg;base64,${Buffer.concat(chunks).toString('base64')}`));
        }).on('error', reject);
      });

      // Fetch base64 and send it directly to frontend since Cloudinary is not configured
      imageUrl = await fetchImage();
      publicId = '';
    }

    // Save to DB
    const thumbnail = await Thumbnail.create({
      userId: req.user._id,
      prompt,
      optimizedPrompt: optimized,
      generatedImage: imageUrl,
      publicId,
      style,
      suggestedTitle
    });

    // Deduct credit and update stats
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { credits: -1, totalGenerated: 1 }
    });

    res.status(201).json({
      success: true,
      message: 'Thumbnail generated successfully!',
      thumbnail: {
        id: thumbnail._id,
        imageUrl,
        prompt,
        style,
        suggestedTitle,
        createdAt: thumbnail.createdAt
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get thumbnail history
// @route   GET /api/thumbnail/history
// @access  Private
exports.getHistory = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 12;
    const skip = (page - 1) * limit;

    const total = await Thumbnail.countDocuments({ userId: req.user._id });
    const thumbnails = await Thumbnail.find({ userId: req.user._id })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      thumbnails,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete thumbnail
// @route   DELETE /api/thumbnail/:id
// @access  Private
exports.deleteThumbnail = async (req, res, next) => {
  try {
    const thumbnail = await Thumbnail.findOne({ _id: req.params.id, userId: req.user._id });
    if (!thumbnail) {
      return res.status(404).json({ success: false, message: 'Thumbnail not found' });
    }

    // Delete from Cloudinary if has publicId
    if (thumbnail.publicId) {
      await cloudinary.uploader.destroy(thumbnail.publicId);
    }

    await thumbnail.deleteOne();

    res.json({ success: true, message: 'Thumbnail deleted' });
  } catch (err) {
    next(err);
  }
};

// @desc    Increment download count
// @route   POST /api/thumbnail/:id/download
// @access  Private
exports.incrementDownload = async (req, res, next) => {
  try {
    await Thumbnail.findByIdAndUpdate(req.params.id, { $inc: { downloadCount: 1 } });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
};
