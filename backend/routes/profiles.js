const router  = require('express').Router();
const Profile = require('../models/Profile');

// ── GET all profiles ──────────────────────────────────────────
router.get('/', async (req, res) => {
  try {
    const profiles = await Profile.find().sort({ xp: -1 });
    res.json(profiles);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET leaderboard (top 10 by XP) ───────────────────────────
router.get('/leaderboard', async (req, res) => {
  try {
    const top = await Profile.find()
      .sort({ xp: -1 })
      .limit(10)
      .select('name avatar color xp rankGroup gamesPlayed');
    res.json(top);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET single profile ────────────────────────────────────────
router.get('/:id', async (req, res) => {
  try {
    const profile = await Profile.findById(req.params.id);
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST create profile ───────────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const { name, age, avatar, color, deviceId, isPreset } = req.body;

    // Set rankGroup from age
    let rankGroup = 'Rookie';
    if (age >= 9 && age <= 11) rankGroup = 'Explorer';
    if (age >= 12)             rankGroup = 'Screen Star';

    const profile = new Profile({
      name, age, avatar, color, deviceId, isPreset,
      rankGroup,
    });
    await profile.save();
    res.status(201).json(profile);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── PUT update XP after a game ────────────────────────────────
router.put('/:id/xp', async (req, res) => {
  try {
    const { xpEarned, correctAnswers, totalQuestions } = req.body;

    const profile = await Profile.findByIdAndUpdate(
      req.params.id,
      {
        $inc: {
          xp:             xpEarned,
          gamesPlayed:    1,
          correctAnswers: correctAnswers,
          totalQuestions: totalQuestions,
        },
        lastPlayed: Date.now(),
      },
      { new: true }
    );

    if (!profile) return res.status(404).json({ error: 'Profile not found' });

    // Recalculate rankGroup after XP update
    let rankGroup = 'Rookie';
    if (profile.age >= 9 && profile.age <= 11) rankGroup = 'Explorer';
    if (profile.age >= 12)                     rankGroup = 'Screen Star';
    profile.rankGroup = rankGroup;
    await profile.save();

    res.json(profile);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── DELETE profile ────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
  try {
    await Profile.findByIdAndDelete(req.params.id);
    res.json({ message: 'Profile deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;