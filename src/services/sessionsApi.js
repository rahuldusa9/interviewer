import apiClient from './apiClient';

/**
 * Sessions API Service
 * Handles all API calls related to interview sessions
 */

/**
 * Create a new interview session
 * @param {Object} sessionData - Session data (title, description, etc.)
 * @returns {Promise} Created session details
 */
export const createSession = async (sessionData) => {
  try {
    const response = await apiClient.post('/api/sessions', sessionData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get all sessions created by the interviewer
 * @param {Object} filters - Optional filters (status, date, etc.)
 * @returns {Promise} List of sessions
 */
export const getAllSessions = async (filters = {}) => {
  try {
    const response = await apiClient.get('/api/sessions', { params: filters });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Get a specific session by ID with all its questions
 * @param {string} sessionId - Session ID
 * @returns {Promise} Session details with questions
 */
export const getSessionById = async (sessionId) => {
  try {
    const response = await apiClient.get(`/api/sessions/${sessionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Update session details
 * @param {string} sessionId - Session ID
 * @param {Object} updateData - Updated session data
 * @returns {Promise} Updated session
 */
export const updateSession = async (sessionId, updateData) => {
  try {
    const response = await apiClient.put(`/api/sessions/${sessionId}`, updateData);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Add questions to a session
 * @param {string} sessionId - Session ID
 * @param {Array} questionIds - Array of question IDs to add
 * @returns {Promise} Updated session with questions
 */
export const addQuestionsToSession = async (sessionId, questionIds) => {
  try {
    const response = await apiClient.post(`/api/sessions/${sessionId}/questions`, {
      questionIds,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Remove a question from a session
 * @param {string} sessionId - Session ID
 * @param {string} questionId - Question ID to remove
 * @returns {Promise} Updated session
 */
export const removeQuestionFromSession = async (sessionId, questionId) => {
  try {
    const response = await apiClient.delete(`/api/sessions/${sessionId}/questions/${questionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Assign interviewees to a session
 * @param {string} sessionId - Session ID
 * @param {Array} intervieweeIds - Array of interviewee user IDs
 * @returns {Promise} Updated session with assigned interviewees
 */
export const assignInterviewees = async (sessionId, intervieweeIds) => {
  try {
    const response = await apiClient.post(`/api/sessions/${sessionId}/assign`, {
      intervieweeIds,
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Delete a session
 * @param {string} sessionId - Session ID
 * @returns {Promise} Deletion confirmation
 */
export const deleteSession = async (sessionId) => {
  try {
    const response = await apiClient.delete(`/api/sessions/${sessionId}`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};

/**
 * Finalize a session (mark as ready for interviews)
 * @param {string} sessionId - Session ID
 * @returns {Promise} Finalized session
 */
export const finalizeSession = async (sessionId) => {
  try {
    const response = await apiClient.post(`/api/sessions/${sessionId}/finalize`);
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
};
