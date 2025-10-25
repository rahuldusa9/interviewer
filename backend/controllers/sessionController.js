/**
 * @desc    Interviewee joins session using joinCode
 * @route   POST /api/sessions/join
 * @access  Public
 */
export const joinSessionByCode = asyncHandler(async (req, res) => {
  const { joinCode, intervieweeId } = req.body;
  if (!joinCode || !intervieweeId) {
    res.status(400);
    throw new Error('Join code and interviewee ID are required');
  }
  const session = await Session.findOne({ joinCode }).populate('questions');
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  // Add interviewee if not already assigned
  if (!session.assignedInterviewees.includes(intervieweeId)) {
    session.assignedInterviewees.push(intervieweeId);
    await session.save();
  }
  res.json({ sessionId: session._id, questions: session.questions });
});
import Session from '../models/Session.js';
import Problem from '../models/Problem.js';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Create a new session
 * @route   POST /api/sessions
 * @access  Public
 */
export const createSession = asyncHandler(async (req, res) => {
  const { title, description, status } = req.body;

  // Use authenticated user as interviewer
  const interviewerId = req.user._id;

  // Generate a unique 6-digit join code
  let joinCode;
  let codeExists = true;
  while (codeExists) {
    joinCode = Math.floor(100000 + Math.random() * 900000).toString();
    codeExists = await Session.exists({ joinCode });
  }

  const session = await Session.create({
    title,
    description,
    status: status || 'pending',
    createdBy: interviewerId,
    questions: [],
    assignedInterviewees: [],
    joinCode,
  });

  res.status(201).json(session);
});

/**
 * @desc    Get all sessions
 * @route   GET /api/sessions
 * @access  Public
 */
export const getAllSessions = asyncHandler(async (req, res) => {
  const { status } = req.query;
  // Use authenticated user as interviewer
  const interviewerId = req.user._id;

  const query = { createdBy: interviewerId };
  if (status) {
    query.status = status;
  }

  const sessions = await Session.find(query)
    .populate('questions', 'title difficulty topic')
    .populate('assignedInterviewees', 'name email')
    .sort({ createdAt: -1 });

  res.json(sessions);
});

/**
 * @desc    Get session by ID
 * @route   GET /api/sessions/:id
 * @access  Public
 */
export const getSessionById = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id)
    .populate('questions')
    .populate('assignedInterviewees', 'name email completedInterviews averageScore')
    .populate('createdBy', 'name email');

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  res.json(session);
});

/**
 * @desc    Update session
 * @route   PUT /api/sessions/:id
 * @access  Public
 */
export const updateSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  const updatedSession = await Session.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  ).populate('questions').populate('assignedInterviewees');

  res.json(updatedSession);
});

/**
 * @desc    Add questions to session
 * @route   POST /api/sessions/:id/questions
 * @access  Public
 */
export const addQuestionsToSession = asyncHandler(async (req, res) => {
  const { questionIds } = req.body;

  const session = await Session.findById(req.params.id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  // Verify questions exist
  const questions = await Problem.find({ _id: { $in: questionIds } });

  if (questions.length !== questionIds.length) {
    // Find which IDs are missing
    const foundIds = questions.map(q => q._id.toString());
    const missingIds = questionIds.filter(id => !foundIds.includes(id));
    res.status(400);
    throw new Error('Some questions were not found: ' + missingIds.join(', '));
  }

  // Add unique questions only
  const existingQuestionIds = session.questions.map(q => q.toString());
  const newQuestionIds = questionIds.filter(id => !existingQuestionIds.includes(id));

  session.questions.push(...newQuestionIds);
  await session.save();

  const updatedSession = await Session.findById(req.params.id)
    .populate('questions')
    .populate('assignedInterviewees');

  res.json(updatedSession);
});

/**
 * @desc    Remove question from session
 * @route   DELETE /api/sessions/:id/questions/:questionId
 * @access  Public
 */
export const removeQuestionFromSession = asyncHandler(async (req, res) => {
  const { id, questionId } = req.params;

  const session = await Session.findById(id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  session.questions = session.questions.filter(
    q => q.toString() !== questionId
  );

  await session.save();

  const updatedSession = await Session.findById(id)
    .populate('questions')
    .populate('assignedInterviewees');

  res.json(updatedSession);
});

/**
 * @desc    Assign interviewees to session
 * @route   POST /api/sessions/:id/assign
 * @access  Public
 */
export const assignInterviewees = asyncHandler(async (req, res) => {
  const { intervieweeIds } = req.body;

  const session = await Session.findById(req.params.id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  // Verify interviewees exist
  const interviewees = await User.find({ 
    _id: { $in: intervieweeIds },
    role: 'interviewee'
  });

  if (interviewees.length !== intervieweeIds.length) {
    res.status(400);
    throw new Error('Some interviewees were not found');
  }

  // Add unique interviewees only
  const existingIntervieweeIds = session.assignedInterviewees.map(i => i.toString());
  const newIntervieweeIds = intervieweeIds.filter(id => !existingIntervieweeIds.includes(id));

  session.assignedInterviewees.push(...newIntervieweeIds);
  await session.save();

  const updatedSession = await Session.findById(req.params.id)
    .populate('questions')
    .populate('assignedInterviewees');

  res.json(updatedSession);
});

/**
 * @desc    Finalize session
 * @route   POST /api/sessions/:id/finalize
 * @access  Public
 */
export const finalizeSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  if (session.questions.length === 0) {
    res.status(400);
    throw new Error('Cannot finalize session without questions');
  }

  if (session.assignedInterviewees.length === 0) {
    res.status(400);
    throw new Error('Cannot finalize session without assigned interviewees');
  }

  session.isFinalized = true;
  session.status = 'scheduled';
  await session.save();

  const finalizedSession = await Session.findById(req.params.id)
    .populate('questions')
    .populate('assignedInterviewees');

  res.json(finalizedSession);
});

/**
 * @desc    Delete session
 * @route   DELETE /api/sessions/:id
 * @access  Public
 */
export const deleteSession = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  await session.deleteOne();

  res.json({ message: 'Session deleted successfully' });
});

/**
 * @desc    Get interview join info (just interviewId)
 * @route   GET /api/sessions/:id/join
 * @access  Public
 */
export const getInterviewJoinInfo = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id);
  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }
  res.json({ interviewId: session.interviewId });
});
