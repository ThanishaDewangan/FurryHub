import React, { useState } from 'react';
import { Button, Card } from 'react-bootstrap';
import chatbotService from '../services/chatbotService';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type: 'bot', message: 'Hello! I\'m your pet care assistant. How can I help you today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  const sendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = { type: 'user', message: inputMessage };
    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setLoading(true);

    try {
      const response = await chatbotService.sendMessage(inputMessage);
      const botMessage = { type: 'bot', message: response.data.response };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage = { 
        type: 'bot', 
        message: 'Sorry, I\'m having trouble right now. Please try again later.' 
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div className="chatbot-widget">
      {isOpen && (
        <Card className="chatbot-container">
          <div className="chatbot-header">
            <h6 className="mb-0">Pet Care Assistant</h6>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, index) => (
              <div key={index} className={`message ${msg.type}`}>
                {msg.message}
              </div>
            ))}
            {loading && (
              <div className="message bot">
                <div className="spinner-border spinner-border-sm" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            )}
          </div>

          <div className="chatbot-input">
            <input
              type="text"
              placeholder="Ask me about pet care..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={loading}
            />
            <button onClick={sendMessage} disabled={loading}>
              <i className="fas fa-paper-plane"></i>
            </button>
          </div>
        </Card>
      )}

      <Button 
        className="chatbot-toggle"
        onClick={toggleChatbot}
      >
        {isOpen ? <i className="fas fa-times"></i> : <i className="fas fa-comments"></i>}
      </Button>
    </div>
  );
};

export default Chatbot;
