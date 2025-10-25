import Problem from '../models/Problem.js';
import geminiService from '../services/geminiService.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Create a custom problem/question
 * @route   POST /api/problems/custom
 * @access  Public
 */
export const createCustomProblem = asyncHandler(async (req, res) => {

  const { title, description, difficulty, topic, testcases, timeLimit, memoryLimit, interviewId } = req.body;

  const problem = await Problem.create({
    title,
    description,
    difficulty,
    topic,
    testcases,
    timeLimit,
    memoryLimit,
    interviewId,
    isPredefined: false,
    isAIGenerated: false,
  });

  res.status(201).json(problem);
});

/**
 * @desc    Get all predefined problems
 * @route   GET /api/problems/predefined
 * @access  Public
 */
export const getPredefinedProblems = asyncHandler(async (req, res) => {
  const { difficulty, topic, search } = req.query;

  // Build query
  const query = { isPredefined: true };

  if (difficulty) {
    query.difficulty = difficulty;
  }

  if (topic) {
    query.topic = new RegExp(topic, 'i');
  }

  if (search) {
    query.$text = { $search: search };
  }

  const problems = await Problem.find(query)
    .select('-__v')
    .sort({ createdAt: -1 });

  res.json(problems);
});

/**
 * @desc    Generate AI problem using Gemini
 * @route   POST /api/problems/ai
 * @access  Public
 */
export const generateAIProblem = asyncHandler(async (req, res) => {
  const { topic, difficulty, context, numTestcases } = req.body;

  if (!topic || !difficulty) {
    res.status(400);
    throw new Error('Topic and difficulty are required');
  }

  // Generate question using Gemini AI
  const generatedQuestion = await geminiService.generateQuestion({
    topic,
    difficulty,
    context,
    numTestcases: numTestcases || 3,
  });

  // Save to database
  const problem = await Problem.create(generatedQuestion);

  res.status(201).json(problem);
});

/**
 * @desc    Get problem by ID
 * @route   GET /api/problems/:id
 * @access  Public
 */
export const getProblemById = asyncHandler(async (req, res) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    res.status(404);
    throw new Error('Problem not found');
  }

  res.json(problem);
});

/**
 * @desc    Update problem
 * @route   PUT /api/problems/:id
 * @access  Public
 */
export const updateProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    res.status(404);
    throw new Error('Problem not found');
  }

  const updatedProblem = await Problem.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json(updatedProblem);
});

/**
 * @desc    Delete problem
 * @route   DELETE /api/problems/:id
 * @access  Public
 */
export const deleteProblem = asyncHandler(async (req, res) => {
  const problem = await Problem.findById(req.params.id);

  if (!problem) {
    res.status(404);
    throw new Error('Problem not found');
  }

  await problem.deleteOne();

  res.json({ message: 'Problem deleted successfully' });
});

/**
 * @desc    Get all problems (with filters)
 * @route   GET /api/problems
 * @access  Public
 */
export const getAllProblems = asyncHandler(async (req, res) => {
  const { difficulty, topic, isAIGenerated, isPredefined } = req.query;

  const query = {};

  if (difficulty) query.difficulty = difficulty;
  if (topic) query.topic = new RegExp(topic, 'i');
  if (isAIGenerated !== undefined) query.isAIGenerated = isAIGenerated === 'true';
  if (isPredefined !== undefined) query.isPredefined = isPredefined === 'true';

  const problems = await Problem.find(query)
    .select('-__v')
    .sort({ createdAt: -1 });

  res.json(problems);
});
