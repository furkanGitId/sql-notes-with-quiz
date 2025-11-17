import React, { useState } from 'react';
import Quiz from './components/Quiz';
import SQLPractice from './components/SQLPractice';
import '/src/App.css';

function App() {
  const [activeTab, setActiveTab] = useState('quiz');

  return (
    <div className="App">
      <header className="app-header">
        <h1>🎯 SQL 101 - Interactive Learning</h1>
        <p>Master SQL through interactive quizzes and practice</p>
      </header>

      <nav className="tab-navigation">
        <button 
          className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          📝 Quiz Mode
        </button>
        <button 
          className={`tab-btn ${activeTab === 'practice' ? 'active' : ''}`}
          onClick={() => setActiveTab('practice')}
        >
          💻 Practice Mode
        </button>
      </nav>

      <main className="app-main">
        {activeTab === 'quiz' ? <Quiz /> : <SQLPractice />}
      </main>

      <footer className="app-footer">
        <p>Created with ❤️ for SQL learners | 
          <a href="https://github.com/furkanGitId/SQL-101" target="_blank" rel="noopener noreferrer">
            GitHub Repository
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;