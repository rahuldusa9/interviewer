import express from 'express';
import {
  createCustomProblem,
  getPredefinedProblems,
  generateAIProblem,
  getProblemById,
  updateProblem,
  deleteProblem,
  getAllProblems,
} from '../controllers/problemController.js';

const router = express.Router();

// Base routes
router.route('/')
  .get(getAllProblems);

// Custom problem
router.post('/custom', createCustomProblem);

// Predefined problems
router.get('/predefined', getPredefinedProblems);

// AI generation
router.post('/ai', generateAIProblem);

// Problem by ID
router.route('/:id')
  .get(getProblemById)
  .put(updateProblem)
  .delete(deleteProblem);

export default router;
