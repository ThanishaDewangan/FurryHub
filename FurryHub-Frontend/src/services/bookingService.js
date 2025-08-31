import api from './api';

const bookingService = {
  getBookings: () => {
    return api.get('/bookings');
  },

  createBooking: (bookingData) => {
    return api.post('/bookings', bookingData);
  },

  getBooking: (bookingId) => {
    return api.get(`/bookings/${bookingId}`);
  },

  cancelBooking: (bookingId) => {
    return api.put(`/bookings/${bookingId}/cancel`);
  }
};

export default bookingService;
