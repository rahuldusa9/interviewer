import mongoose from 'mongoose';

/**
 * TestCase Schema
 * Embedded schema for problem test cases
 */
const testCaseSchema = new mongoose.Schema({
  input: {
    type: String,
    required: true,
  },
  output: {
    type: String,
    required: true,
  },
  explanation: {
    type: String,
    default: '',
  },
  isHidden: {
    type: Boolean,
    default: false,
  },
});

/**
 * Problem Schema
 * Represents interview questions/problems
 */
const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a description'],
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      required: true,
    },
    topic: {
      type: String,
      trim: true,
      default: '',
    },
    testcases: [testCaseSchema],
    timeLimit: {
      type: Number,
      default: 30, // minutes
    },
    memoryLimit: {
      type: Number,
      default: 256, // MB
    },
    isPredefined: {
      type: Boolean,
      default: false,
    },
    isAIGenerated: {
      type: Boolean,
      default: false,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    tags: [String],
    interviewId: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster searches
problemSchema.index({ title: 'text', description: 'text', topic: 'text' });
problemSchema.index({ difficulty: 1, topic: 1 });

const Problem = mongoose.model('Problem', problemSchema);

export default Problem;
