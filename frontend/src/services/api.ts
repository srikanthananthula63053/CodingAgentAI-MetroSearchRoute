import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

export const searchRoute = async (from: string, to: string, mode: 'shortest' | 'fastest' = 'fastest') => {
  const response = await api.get('/metro/routes/search', { params: { from, to, mode } });
  return response.data;
};
