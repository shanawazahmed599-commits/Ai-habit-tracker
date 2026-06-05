const Habit = require('../models/Habit');
const HabitLog = require('../models/HabitLog');

// Mock UserId for development
const MOCK_USER_ID = '6645db9c8c8e8c8e8c8e8c8e'; 

exports.getAllHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ userId: MOCK_USER_ID });
    res.json(habits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createHabit = async (req, res) => {
  try {
    const habit = new Habit({
      ...req.body,
      userId: MOCK_USER_ID
    });
    const savedHabit = await habit.save();
    res.status(201).json(savedHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.updateHabit = async (req, res) => {
  try {
    const updatedHabit = await Habit.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedHabit);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.deleteHabit = async (req, res) => {
  try {
    await Habit.findByIdAndDelete(req.params.id);
    await HabitLog.deleteMany({ habitId: req.params.id });
    res.json({ message: 'Habit deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.toggleHabitCompletion = async (req, res) => {
  try {
    const { id } = req.params;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const habit = await Habit.findById(id);
    if (!habit) return res.status(404).json({ message: 'Habit not found' });

    // Check if log exists for today
    let log = await HabitLog.findOne({ habitId: id, date: today });

    if (log) {
      // Toggle logic: if already completed, maybe remove it or increment?
      // For now, let's just toggle status
      log.status = log.status === 'completed' ? 'missed' : 'completed';
      await log.save();
    } else {
      log = new HabitLog({
        userId: MOCK_USER_ID,
        habitId: id,
        date: today,
        status: 'completed'
      });
      await log.save();
    }

    // Update Streak logic (Simplified)
    if (log.status === 'completed') {
      habit.streak += 1;
      if (habit.streak > habit.longestStreak) habit.longestStreak = habit.streak;
    } else {
      habit.streak = 0;
    }
    habit.lastCompleted = today;
    await habit.save();

    res.json({ habit, log });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
