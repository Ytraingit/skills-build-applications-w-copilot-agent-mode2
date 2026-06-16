import mongoose from 'mongoose';

const workoutSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: String,
    exercises: [
      {
        name: {
          type: String,
          required: true,
        },
        sets: Number,
        reps: Number,
        duration: Number,
        notes: String,
      },
    ],
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'intermediate',
    },
    category: {
      type: String,
      enum: ['strength', 'cardio', 'flexibility', 'balance', 'mixed'],
      required: true,
    },
    estimatedDuration: Number,
    isPublic: {
      type: Boolean,
      default: false,
    },
    likes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const Workout = mongoose.model('Workout', workoutSchema);
