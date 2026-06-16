import mongoose from 'mongoose';

const leaderboardSchema = new mongoose.Schema(
  {
    team: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Team',
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    rank: Number,
    totalActivities: {
      type: Number,
      default: 0,
    },
    totalDuration: {
      type: Number,
      default: 0,
      description: 'Total duration in minutes',
    },
    totalDistance: {
      type: Number,
      default: 0,
      description: 'Total distance in kilometers',
    },
    totalCalories: {
      type: Number,
      default: 0,
    },
    points: {
      type: Number,
      default: 0,
    },
    streak: {
      type: Number,
      default: 0,
      description: 'Consecutive days with activity',
    },
    lastActivityDate: Date,
    period: {
      type: String,
      enum: ['weekly', 'monthly', 'all-time'],
      default: 'weekly',
    },
  },
  {
    timestamps: true,
  }
);

export const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema);
