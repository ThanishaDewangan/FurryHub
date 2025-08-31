import api from './api';

const serviceService = {
  getServices: () => {
    return api.get('/services');
  },

  getService: (serviceId) => {
    return api.get(`/services/${serviceId}`);
  },

  getServicesByCategory: (category) => {
    return api.get(`/services/category/${category}`);
  }
};

export default serviceService;
