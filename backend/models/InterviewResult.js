import mongoose from 'mongoose';

/**
 * Interview Result Schema
 * Stores results of completed interviews
 */
const interviewResultSchema = new mongoose.Schema(
  {
    session: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Session',
      required: true,
    },
    interviewee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    interviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    problemResults: [
      {
        problem: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Problem',
        },
        score: {
          type: Number,
          min: 0,
          max: 100,
        },
        timeTaken: Number, // minutes
        testCasesPassed: Number,
        totalTestCases: Number,
        code: String,
        notes: String,
      },
    ],
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
    },
    feedback: {
      type: String,
      default: '',
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    status: {
      type: String,
      enum: ['scheduled', 'in_progress', 'completed', 'no_show'],
      default: 'scheduled',
    },
    startedAt: Date,
    completedAt: Date,
  },
  {
    timestamps: true,
  }
);

const InterviewResult = mongoose.model('InterviewResult', interviewResultSchema);

export default InterviewResult;
