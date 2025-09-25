import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './chatWindow.css';

// A simple user avatar icon
const UserIcon = () => (
  <svg className="avatar-icon" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#007bff"/></svg>
);

// A simple bot avatar icon
const BotIcon = () => (
  <svg className="avatar-icon" viewBox="0 0 100 100"><circle cx="50" cy="50" r="50" fill="#5cb85c"/></svg>
);


const ChatWindow = ({ theme }) => {
  const [messages, setMessages] = useState([{ text: "Hello! How can I help you with your vehicle today?", sender: 'bot' }]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false); // New state for loading indicator
  const messagesEndRef = useRef(null); // Ref to scroll to the bottom

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const userMessage = { text: input, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true); // Start "thinking"

    try {
      // Simulate a small delay for better UX
      await new Promise(resolve => setTimeout(resolve, 500));

      const response = await axios.post('http://localhost:5000/api/chat/diagnose', {
        question: input,
      });
      
      const botResponseText = `**Issue Found:** ${response.data.issue}\n\n**Possible Reasons:**\n- ${response.data.reasons.join('\n- ')}`;
      const botMessage = { text: botResponseText, sender: 'bot' };
      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      let errorMessageText = "Sorry, I couldn't find an answer. Please try again.";
       if (error.response && error.response.data && error.response.data.issue) {
        errorMessageText = `${error.response.data.issue}\n\n- ${error.response.data.reasons.join('\n- ')}`;
      } else if (error.request) {
        errorMessageText = "I couldn't connect to the server. Is the backend running?";
      }
      const errorMessage = { text: errorMessageText, sender: 'bot' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false); // Stop "thinking"
    }
  };
  
  const renderMessageText = (text) => {
    return text.split('\n').map((line, i) => {
        const parts = line.split('**');
        return <p key={i}>{parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}</p>;
    });
  };

  return (
    <div className={`chat-window ${theme}`}>
      <div className="messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message-wrapper ${msg.sender}`}>
             {msg.sender === 'bot' ? <BotIcon /> : <UserIcon />}
            <div className={`message ${msg.sender}`}>
              {renderMessageText(msg.text)}
            </div>
          </div>
        ))}

        {/* The "Thinking..." indicator */}
        {isLoading && (
          <div className="message-wrapper bot">
            <BotIcon />
            <div className="message bot typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="input-area">
        <div className="input-bar">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="e.g., my car won't start..."
          />
          <button onClick={handleSend} disabled={isLoading}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;