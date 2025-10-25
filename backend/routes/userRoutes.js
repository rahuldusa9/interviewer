import express from 'express';
import User from '../models/User.js';
import { asyncHandler } from '../middleware/errorMiddleware.js';
import { getUserAnalytics, getAllInterviewees } from '../controllers/analyticsController.js';

const router = express.Router();

/**
 * @desc    Get all users
 * @route   GET /api/users
 * @access  Public
 */
router.get('/', asyncHandler(async (req, res) => {
  const { role } = req.query;
  
  const query = {};
  if (role) {
    query.role = role;
  }

  const users = await User.find(query).select('-__v');
  res.json(users);
}));

/**
 * @desc    Create a new user
 * @route   POST /api/users
 * @access  Public
 */
router.post('/', asyncHandler(async (req, res) => {
  const { name, email, role } = req.body;

  // Check if user exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error('User with this email already exists');
  }

  const user = await User.create({
    name,
    email,
    role: role || 'interviewee',
  });

  res.status(201).json(user);
}));


// Get all interviewees (move above /:id route to avoid conflict)
router.get('/interviewees', getAllInterviewees);

/**
 * @desc    Get user by ID
 * @route   GET /api/users/:id
 * @access  Public
 */
router.get('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('-__v');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.json(user);
}));

/**
 * @desc    Update user
 * @route   PUT /api/users/:id
 * @access  Public
 */
router.put('/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  );

  res.json(updatedUser);
}));

// User analytics
router.get('/:id/analytics', getUserAnalytics);

export default router;
