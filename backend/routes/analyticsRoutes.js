import express from 'express';
import {
  getDashboardStats,
  getSessionMetrics,
} from '../controllers/analyticsController.js';

const router = express.Router();

// Dashboard statistics
router.get('/dashboard', getDashboardStats);

// Session metrics
router.get('/sessions/:id', getSessionMetrics);

export default router;
