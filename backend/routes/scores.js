const router  = require('express').Router();
const Score   = require('../models/Score');
const Profile = require('../models/Profile');

// ── POST save a game result ───────────────────────────────────
router.post('/', async (req, res) => {
  try {
    const {
      profileId, playerName, showId, showName,
      difficulty, score, xpEarned, correctAnswers,
      wrongAnswers, won,
    } = req.body;

    const gameScore = new Score({
      profileId, playerName, showId, showName,
      difficulty, score, xpEarned, correctAnswers,
      wrongAnswers, won,
    });
    await gameScore.save();
    res.status(201).json(gameScore);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── GET scores for a profile ──────────────────────────────────
router.get('/profile/:profileId', async (req, res) => {
  try {
    const scores = await Score.find({ profileId: req.params.profileId })
      .sort({ playedAt: -1 })
      .limit(20);
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET top scores per show (global leaderboard per show) ─────
router.get('/show/:showId', async (req, res) => {
  try {
    const scores = await Score.find({ showId: req.params.showId })
      .sort({ score: -1 })
      .limit(10)
      .select('playerName score difficulty won playedAt');
    res.json(scores);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── GET overall stats summary ─────────────────────────────────
router.get('/stats/summary', async (req, res) => {
  try {
    const totalGames  = await Score.countDocuments();
    const totalWins   = await Score.countDocuments({ won: true });
    const topScore    = await Score.findOne().sort({ score: -1 }).select('playerName score showName');
    res.json({ totalGames, totalWins, topScore });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;