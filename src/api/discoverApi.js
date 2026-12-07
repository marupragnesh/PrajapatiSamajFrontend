import axiosInstance from './axiosInstance';
import logger from '../utils/logger';

/** GET /api/discover?page=&size=&seed=&minAge=... — browse profiles by preference and optional filters */
export const discoverProfiles = async (page = 0, size = 10, filters = {}, seed = null) => {
  const params = { page, size };
  if (seed !== null && seed !== undefined) params.seed = seed;

  Object.entries(filters).forEach(([key, rawValue]) => {
    if (rawValue === null || rawValue === undefined) return;
    if (key === 'minAge' || key === 'maxAge') {
      const num = Number(rawValue);
      if (!Number.isNaN(num) && num > 0) params[key] = num;
      return;
    }
    const val = typeof rawValue === 'string' ? rawValue.trim() : rawValue;
    if (val !== '') {
      params[key] = val;
    }
  });

  logger.api('GET', '/api/discover', params);
  const response = await axiosInstance.get('/api/discover', { params });
  logger.response('/api/discover', { count: response.data.length, page });
  return response.data;
};

/** GET /api/discover/search?keyword= — search profiles by full name */
export const searchProfiles = async (keyword) => {
  logger.api('GET', '/api/discover/search', { keyword });
  const response = await axiosInstance.get('/api/discover/search', { params: { keyword } });
  logger.response('/api/discover/search', { count: response.data.length });
  return response.data;
};
