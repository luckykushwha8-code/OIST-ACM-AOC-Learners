import axios from 'axios';

const SAHAYAK_API = process.env.REACT_APP_SAHAYAK_URL || 'http://localhost:5002/api/sahayak';

const api = axios.create({ baseURL: SAHAYAK_API });

export const matchSchemes = async (profile) => {
  const { data } = await api.post('/match', profile);
  return data;
};

export const explainSchemes = async (schemeIds) => {
  const { data } = await api.post('/explain', { schemeIds });
  return data;
};

export const getSchemeById = async (id) => {
  const { data } = await api.get(`/scheme/${id}`);
  return data;
};

export const getAllSchemes = async (page = 1, limit = 20) => {
  const { data } = await api.get('/schemes', { params: { page, limit } });
  return data;
};

export const getStats = async () => {
  const { data } = await api.get('/stats');
  return data;
};
