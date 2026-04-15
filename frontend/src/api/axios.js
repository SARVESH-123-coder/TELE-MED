import axios from 'axios';

// Dynamically set baseURL based on environment
const getBaseURL = () => {
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    return hostname === 'localhost' 
      ? 'http://localhost:5001/api'
      : `http://${hostname}:5001/api`;
  }
  return 'http://localhost:5001/api';
};

const api = axios.create({
  baseURL: getBaseURL()
});

export default api;
