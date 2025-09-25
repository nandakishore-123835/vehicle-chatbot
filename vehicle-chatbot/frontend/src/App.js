import React, { useState, useEffect } from 'react';
import './App.css';
import ChatWindow from './components/chatWindow';

function App() {
  // State to manage the current theme, defaulting to 'light'
  const [theme, setTheme] = useState('light');

  // Function to toggle between 'light' and 'dark' themes
  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Add the current theme as a class to the body element
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div className={`App ${theme}`}>
      <header className="App-header">
        <h1>Vehicle Diagnosis Chatbot 🚗</h1>
        <button onClick={toggleTheme} className="theme-toggle">
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </header>
      <main>
        <ChatWindow theme={theme} />
      </main>
    </div>
  );
}

export default App;