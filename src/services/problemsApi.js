import apiClient from './apiClient';

/**
 * Problems/Questions API Service
 * Handles all API calls related to interview questions
 */

/**
 * Create a custom question
 * @param {Object} questionData - Question data including title, description, testcases
 * @returns {Promise} API response
 */
export const createCustomQuestion = async (questionData) => {
  try {
    const response = await apiClient.post('/api/problems/custom', questionData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Fetch all predefined questions
 * @param {Object} filters - Optional filters (difficulty, topic, etc.)
 * @returns {Promise} List of predefined questions
 */
export const getPredefinedQuestions = async (filters = {}) => {
  try {
    const response = await apiClient.get('/api/problems/predefined', { params: filters });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Generate AI question based on topic and difficulty
 * @param {Object} params - Topic and difficulty level
 * @returns {Promise} Generated question with testcases
 */
export const generateAIQuestion = async (params) => {
  try {
    const response = await apiClient.post('/api/problems/ai', params);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get a specific question by ID
 * @param {string} questionId - Question ID
 * @returns {Promise} Question details
 */
export const getQuestionById = async (questionId) => {
  try {
    const response = await apiClient.get(`/api/problems/${questionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Update an existing question
 * @param {string} questionId - Question ID
 * @param {Object} updateData - Updated question data
 * @returns {Promise} Updated question
 */
export const updateQuestion = async (questionId, updateData) => {
  try {
    const response = await apiClient.put(`/api/problems/${questionId}`, updateData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Delete a question
 * @param {string} questionId - Question ID
 * @returns {Promise} Deletion confirmation
 */
export const deleteQuestion = async (questionId) => {
  try {
    const response = await apiClient.delete(`/api/problems/${questionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
