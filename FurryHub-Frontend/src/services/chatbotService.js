import api from './api';

const chatbotService = {
  sendMessage: (message) => {
    return api.post('/chatbot/chat', { message });
  }
};

export default chatbotService;
