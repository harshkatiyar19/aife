import axios from 'axios';

const API_BASE_URL = '/api/summaries';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const summaryService = {
  // Create a new summary
  createSummary: async (summaryData) => {
    try {
      const response = await api.post('', summaryData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create summary');
    }
  },

  // Create a test summary
  createTestSummary: async () => {
    try {
      const response = await api.post('/test');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to create test summary');
    }
  },

  // Get all summaries
  getAllSummaries: async () => {
    try {
      const response = await api.get('');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch summaries');
    }
  },

  // Get summary by ID
  getSummaryById: async (id) => {
    try {
      const response = await api.get(`/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch summary');
    }
  },

  // Update edited summary
  updateEditedSummary: async (id, editedSummary) => {
    try {
      const response = await api.put(`/${id}/edit`, editedSummary);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update summary');
    }
  },

  // Delete summary
  deleteSummary: async (id) => {
    try {
      await api.delete(`/${id}`);
      return true;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete summary');
    }
  },

  // Search summaries by title
  searchSummaries: async (title) => {
    try {
      const response = await api.get(`/search?title=${encodeURIComponent(title)}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to search summaries');
    }
  },

  // Get recent summaries
  getRecentSummaries: async (days = 7) => {
    try {
      const response = await api.get(`/recent?days=${days}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch recent summaries');
    }
  },

  // Share summary via email (currently disabled in backend)
  shareSummary: async (id, emailData) => {
    try {
      const response = await api.post(`/${id}/share`, emailData);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to share summary');
    }
  },
};

export default api; 