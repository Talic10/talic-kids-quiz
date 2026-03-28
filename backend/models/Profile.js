const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 20,
  },
  age: {
    type: Number,
    required: true,
    min: 5,
    max: 18,
  },
  avatar: {
    type: String,
    default: '👦',
  },
  color: {
    type: String,
    default: '#4fc3f7',
  },
  xp: {
    type: Number,
    default: 0,
  },
  gamesPlayed: {
    type: Number,
    default: 0,
  },
  correctAnswers: {
    type: Number,
    default: 0,
  },
  totalQuestions: {
    type: Number,
    default: 0,
  },
  rankGroup: {
    type: String,
    enum: ['Rookie', 'Explorer', 'Screen Star'],
    default: 'Rookie',
  },
  isPreset: {
    type: Boolean,
    default: false,
  },
  deviceId: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  lastPlayed: {
    type: Date,
    default: Date.now,
  },
});

// Virtual: accuracy percentage
ProfileSchema.virtual('accuracy').get(function () {
  if (this.totalQuestions === 0) return 0;
  return Math.round((this.correctAnswers / this.totalQuestions) * 100);
});

module.exports = mongoose.model('Profile', ProfileSchema);