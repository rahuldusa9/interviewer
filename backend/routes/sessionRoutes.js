
import express from 'express';
import {
  createSession,
  getAllSessions,
  getSessionById,
  updateSession,
  addQuestionsToSession,
  removeQuestionFromSession,
  assignInterviewees,
  finalizeSession,
  deleteSession,
  getInterviewJoinInfo,
  joinSessionByCode,
} from '../controllers/sessionController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Base routes
router.route('/')
  .get(protect, getAllSessions)
  .post(protect, createSession);

// Session by ID
router.route('/:id')
  .get(protect, getSessionById)
  .put(protect, updateSession)
  .delete(protect, deleteSession);

// Questions management
router.post('/:id/questions', protect, addQuestionsToSession);
router.delete('/:id/questions/:questionId', protect, removeQuestionFromSession);

// Interviewee assignment
router.post('/:id/assign', protect, assignInterviewees);

// Finalize session
router.post('/:id/finalize', protect, finalizeSession);

// Interview join info (public for interviewee join)

// Interviewee join by code (public)
router.post('/join', joinSessionByCode);
router.get('/:id/join', getInterviewJoinInfo);

export default router;
