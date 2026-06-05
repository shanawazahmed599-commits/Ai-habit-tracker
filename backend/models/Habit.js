const mongoose = require('mongoose');

const habitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: { type: String, required: true },
  description: { type: String },
  category: { type: String, default: 'General' },
  icon: { type: String, default: '📅' },
  color: { type: String, default: '#3b82f6' },
  
  // Frequency
  frequency: { 
    type: String, 
    enum: ['daily', 'weekly', 'monthly'], 
    default: 'daily' 
  },
  daysOfWeek: [Number], // 0-6 for Sun-Sat
  
  // Goals
  targetCount: { type: Number, default: 1 },
  unit: { type: String, default: 'times' },
  
  // Tracking
  streak: { type: Number, default: 0 },
  longestStreak: { type: Number, default: 0 },
  lastCompleted: { type: Date },
  
  // Status
  isActive: { type: Boolean, default: true },
  priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Habit', habitSchema);
