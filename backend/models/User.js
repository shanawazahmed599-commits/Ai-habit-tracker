const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  avatar: { type: String, default: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix' },
  bio: { type: String },
  
  // Gamification
  xp: { type: Number, default: 0 },
  level: { type: Number, default: 1 },
  coins: { type: Number, default: 0 },
  achievements: [{ type: String }],
  
  // Preferences
  theme: { type: String, enum: ['light', 'dark'], default: 'dark' },
  notificationsEnabled: { type: Boolean, default: true },
  
  // AI Coaching
  onboardingCompleted: { type: Boolean, default: false },
  dailyLifeScore: { type: Number, default: 0 },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
