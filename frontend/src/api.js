import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const predictDuration = async (data) => {
  const response = await api.post('/predict', data);
  return response.data;
};

export const getOntologyInfo = async () => {
  const response = await api.get('/ontology');
  return response.data;
};

export const uploadDataset = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/upload-dataset', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const getInstances = async () => {
  const response = await api.get('/instances');
  return response.data;
};

export const generateSyntheticData = async () => {
  const response = await api.get('/generate-synthetic');
  return response.data;
};

export const runSparqlQuery = async (query) => {
  const response = await api.post('/sparql-query', { query });
  return response.data;
};

export default api;
