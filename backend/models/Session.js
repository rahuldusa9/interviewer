import mongoose from 'mongoose';

/**
 * Session Schema
 * Represents an interview session
 */
const sessionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a session title'],
      trim: true,
    },
    description: {
      type: String,
      default: '',
    },
    status: {
      type: String,
      enum: ['pending', 'scheduled', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
    },
    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Problem',
      },
    ],
    assignedInterviewees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledDate: {
      type: Date,
    },
    duration: {
      type: Number,
      default: 60, // minutes
    },
    isFinalized: {
      type: Boolean,
      default: false,
    },
    interviewId: {
      type: String,
      unique: true,
      required: true,
      default: () => Math.random().toString(36).substr(2, 9),
    },
    joinCode: {
      type: String,
      unique: true,
      required: true,
      length: 6,
    },
  },
  {
    timestamps: true,
  }
);

// Virtual for question count
sessionSchema.virtual('questionCount').get(function () {
  return this.questions.length;
});

// Virtual for interviewee count
sessionSchema.virtual('intervieweeCount').get(function () {
  return this.assignedInterviewees.length;
});

// Ensure virtuals are included in JSON
sessionSchema.set('toJSON', { virtuals: true });
sessionSchema.set('toObject', { virtuals: true });

const Session = mongoose.model('Session', sessionSchema);

export default Session;
