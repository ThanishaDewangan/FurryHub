import api from './api';

const authService = {
  login: (email, password) => {
    return api.post('/auth/signin', { email, password });
  },

  register: (userData) => {
    return api.post('/auth/signup', userData);
  }
};

export default authService;
