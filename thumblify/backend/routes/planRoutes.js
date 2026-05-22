const express = require('express');
const router = express.Router();

// Static plan data — in production, seed these to MongoDB
const plans = [
  {
    id: 'free',
    name: 'free',
    displayName: 'Free',
    price: { monthly: 0, yearly: 0 },
    credits: 10,
    features: [
      '10 thumbnails/month',
      'Basic styles (Gaming, Tech)',
      'Standard quality (720p)',
      'Community support',
      'Watermark on images'
    ],
    isPopular: false
  },
  {
    id: 'pro',
    name: 'pro',
    displayName: 'Pro',
    price: { monthly: 19, yearly: 190 },
    credits: 100,
    features: [
      '100 thumbnails/month',
      'All 6 styles',
      'HD quality (1080p)',
      'Priority generation',
      'No watermark',
      'AI title suggestions',
      'Email support'
    ],
    isPopular: true
  },
  {
    id: 'enterprise',
    name: 'enterprise',
    displayName: 'Enterprise',
    price: { monthly: 49, yearly: 490 },
    credits: 500,
    features: [
      '500 thumbnails/month',
      'All styles + custom',
      '4K quality',
      'Instant generation',
      'No watermark',
      'AI title & caption generator',
      'Background removal',
      'Face enhancement',
      'Priority 24/7 support',
      'API access'
    ],
    isPopular: false
  }
];

router.get('/', (req, res) => {
  res.json({ success: true, plans });
});

module.exports = router;
