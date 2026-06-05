const mongoose = require('mongoose');

const habitLogSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true },
  date: { type: Date, required: true },
  status: { type: String, enum: ['completed', 'missed', 'skipped'], default: 'completed' },
  count: { type: Number, default: 1 },
  note: { type: String },
  
  // AI Proof (optional)
  proofImageUrl: { type: String },
  proofValidated: { type: Boolean, default: false },
  
  createdAt: { type: Date, default: Date.now }
});

// Compound index to ensure one log per habit per day
habitLogSchema.index({ habitId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('HabitLog', habitLogSchema);
