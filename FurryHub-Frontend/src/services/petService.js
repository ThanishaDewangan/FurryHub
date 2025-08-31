import api from './api';

const petService = {
  getPets: () => {
    return api.get('/pets');
  },

  createPet: (petData) => {
    return api.post('/pets', petData);
  },

  updatePet: (petId, petData) => {
    return api.put(`/pets/${petId}`, petData);
  },

  deletePet: (petId) => {
    return api.delete(`/pets/${petId}`);
  },

  getPet: (petId) => {
    return api.get(`/pets/${petId}`);
  }
};

export default petService;
