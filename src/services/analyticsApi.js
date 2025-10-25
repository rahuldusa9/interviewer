import apiClient from './apiClient';

/**
 * Analytics API Service
 * Handles all API calls related to user analytics and statistics
 */

/**
 * Get analytics for a specific interviewee
 * @param {string} userId - User ID
 * @returns {Promise} Analytics data for the user
 */
export const getUserAnalytics = async (userId) => {
  try {
    const response = await apiClient.get(`/api/users/${userId}/analytics`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get dashboard statistics for the interviewer
 * @returns {Promise} Dashboard statistics (total interviews, ratings, etc.)
 */
export const getDashboardStats = async () => {
  try {
    const response = await apiClient.get('/api/analytics/dashboard');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get all interviewees with basic info
 * @returns {Promise} List of interviewees
 */
export const getAllInterviewees = async () => {
  try {
    const response = await apiClient.get('/api/users/interviewees');
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get performance metrics for a session
 * @param {string} sessionId - Session ID
 * @returns {Promise} Performance metrics
 */
export const getSessionMetrics = async (sessionId) => {
  try {
    const response = await apiClient.get(`/api/analytics/sessions/${sessionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
