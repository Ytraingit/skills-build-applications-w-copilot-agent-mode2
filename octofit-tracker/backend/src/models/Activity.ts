import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      enum: ['running', 'cycling', 'swimming', 'gym', 'yoga', 'hiking', 'other'],
      required: true,
    },
    duration: {
      type: Number,
      required: true,
      description: 'Duration in minutes',
    },
    distance: {
      type: Number,
      description: 'Distance in kilometers',
    },
    calories: {
      type: Number,
      description: 'Calories burned',
    },
    intensity: {
      type: String,
      enum: ['low', 'moderate', 'high'],
      default: 'moderate',
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    notes: String,
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
    },
  },
  {
    timestamps: true,
  }
);

export const Activity = mongoose.model('Activity', activitySchema);
