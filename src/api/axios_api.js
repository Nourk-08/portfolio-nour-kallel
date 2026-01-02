import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'https://69413938686bc3ca816614ff.mockapi.io/api';

const axiosClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default axiosClient;