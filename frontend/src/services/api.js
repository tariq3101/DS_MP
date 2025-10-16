import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const modelService = {
  // Get model comparison results
  getModelComparison: async () => {
    try {
      const response = await api.get('/model-comparison');
      return response.data;
    } catch (error) {
      console.error('Error fetching model comparison:', error);
      throw error;
    }
  },

  // Get dataset information
  getDatasetInfo: async () => {
    try {
      const response = await api.get('/dataset-info');
      return response.data;
    } catch (error) {
      console.error('Error fetching dataset info:', error);
      throw error;
    }
  },

  // Retrain models with new parameters
  retrainModels: async (parameters) => {
    try {
      const response = await api.post('/retrain', parameters);
      return response.data;
    } catch (error) {
      console.error('Error retraining models:', error);
      throw error;
    }
  },

  // Health check
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      console.error('Error with health check:', error);
      throw error;
    }
  }
};

export default api;