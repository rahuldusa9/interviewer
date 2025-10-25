import Session from '../models/Session.js';
import User from '../models/User.js';
import InterviewResult from '../models/InterviewResult.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/analytics/dashboard
 * @access  Public
 */
export const getDashboardStats = asyncHandler(async (req, res) => {
  // Get total sessions
  const totalInterviews = await Session.countDocuments();

  // Get completed sessions
  const completedInterviews = await Session.countDocuments({ status: 'completed' });

  // Get pending sessions
  const pendingInterviews = await Session.countDocuments({ 
    status: { $in: ['pending', 'scheduled'] } 
  });

  // Get average rating from interview results
  const ratingAggregation = await InterviewResult.aggregate([
    { $match: { rating: { $exists: true } } },
    { $group: { _id: null, avgRating: { $avg: '$rating' } } },
  ]);

  const averageRating = ratingAggregation.length > 0 
    ? ratingAggregation[0].avgRating 
    : 0;

  // Get total interviewees
  const totalInterviewees = await User.countDocuments({ role: 'interviewee' });

  res.json({
    totalInterviews,
    completedInterviews,
    pendingInterviews,
    averageRating,
    totalInterviewees,
  });
});

/**
 * @desc    Get user analytics
 * @route   GET /api/users/:id/analytics
 * @access  Public
 */
export const getUserAnalytics = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  // Get interview results for this user
  const results = await InterviewResult.find({ interviewee: req.params.id })
    .populate('session', 'title')
    .populate('problem', 'title difficulty')
    .sort({ createdAt: -1 });

  // Calculate statistics
  const totalInterviews = results.length;
  const completedInterviews = results.filter(r => r.status === 'completed').length;

  const scores = results
    .filter(r => r.overallScore !== undefined)
    .map(r => r.overallScore);
  
  const averageScore = scores.length > 0
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : 0;

  const difficultyBreakdown = {
    easy: 0,
    medium: 0,
    hard: 0,
  };

  results.forEach(result => {
    result.problemResults.forEach(pr => {
      if (pr.problem && pr.problem.difficulty) {
        difficultyBreakdown[pr.problem.difficulty]++;
      }
    });
  });

  res.json({
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
    stats: {
      totalInterviews,
      completedInterviews,
      averageScore,
      difficultyBreakdown,
    },
    recentResults: results.slice(0, 10),
  });
});

/**
 * @desc    Get session metrics
 * @route   GET /api/analytics/sessions/:id
 * @access  Public
 */
export const getSessionMetrics = asyncHandler(async (req, res) => {
  const session = await Session.findById(req.params.id)
    .populate('questions')
    .populate('assignedInterviewees');

  if (!session) {
    res.status(404);
    throw new Error('Session not found');
  }

  // Get results for this session
  const results = await InterviewResult.find({ session: req.params.id })
    .populate('interviewee', 'name email');

  const totalAssigned = session.assignedInterviewees.length;
  const totalCompleted = results.filter(r => r.status === 'completed').length;
  const completionRate = totalAssigned > 0 
    ? (totalCompleted / totalAssigned) * 100 
    : 0;

  const scores = results
    .filter(r => r.overallScore !== undefined)
    .map(r => r.overallScore);

  const averageScore = scores.length > 0
    ? scores.reduce((sum, score) => sum + score, 0) / scores.length
    : 0;

  res.json({
    session: {
      id: session._id,
      title: session.title,
      status: session.status,
      questionCount: session.questions.length,
    },
    metrics: {
      totalAssigned,
      totalCompleted,
      completionRate,
      averageScore,
    },
    results: results.map(r => ({
      interviewee: r.interviewee,
      score: r.overallScore,
      status: r.status,
      completedAt: r.completedAt,
    })),
  });
});

/**
 * @desc    Get all interviewees
 * @route   GET /api/users/interviewees
 * @access  Public
 */
export const getAllInterviewees = asyncHandler(async (req, res) => {
  const interviewees = await User.find({ role: 'interviewee', isActive: true })
    .select('name email completedInterviews averageScore skills')
    .sort({ name: 1 });

  res.json(interviewees);
});
