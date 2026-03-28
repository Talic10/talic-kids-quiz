const express    = require('express');
const mongoose   = require('mongoose');
const cors       = require('cors');
require('dotenv').config();

const app = express();

// ── Middleware ────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Database connection ───────────────────────────────────────
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ MongoDB connected — Talic Kids Quiz DB is live'))
  .catch((err) => console.error('❌ MongoDB connection error:', err.message));

// ── Routes ────────────────────────────────────────────────────
app.use('/api/profiles', require('./routes/profiles'));
app.use('/api/scores',   require('./routes/scores'));

// ── Health check ──────────────────────────────────────────────
app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    app: 'Talic Kids Quiz API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// ── Start server ──────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Talic API running on port ${PORT}`);
});