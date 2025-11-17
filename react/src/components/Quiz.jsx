import React, { useState, useEffect } from 'react';
import QuestionCard from './QuestionCard';
import Results from './Results';
import ProgressBar from './ProgressBar';
import { sqlQuestions } from '../data/questions';
import styled from 'styled-components';

const QuizContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const QuizHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const FilterContainer = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
`;

const FilterButton = styled.button`
  padding: 8px 16px;
  border: 2px solid ${props => props.active ? '#4CAF50' : '#ddd'};
  background: ${props => props.active ? '#4CAF50' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0,0,0,0.1);
  }
`;

const StartButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 18px;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  }
`;

const Quiz = () => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [showHint, setShowHint] = useState(false);
  const [filters, setFilters] = useState({
    level: 'All',
    category: 'All'
  });
  const [quizStarted, setQuizStarted] = useState(false);

  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];
  const categories = ['All', 'Basic Queries', 'Filtering', 'Sorting', 'Aggregation', 'Joins', 'Subqueries', 'Data Types', 'Window Functions', 'Performance', 'Transactions', 'Normalization', 'CTEs'];

  useEffect(() => {
    let filteredQuestions = sqlQuestions;

    if (filters.level !== 'All') {
      filteredQuestions = filteredQuestions.filter(q => q.level === filters.level);
    }

    if (filters.category !== 'All') {
      filteredQuestions = filteredQuestions.filter(q => q.category === filters.category);
    }

    // Shuffle questions
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 10)); // Limit to 10 questions
  }, [filters]);

  const handleAnswerSelect = (answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [currentQuestion]: answer
    });
  };

  const handleNextQuestion = () => {
    if (selectedAnswers[currentQuestion] === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setShowHint(false);
    } else {
      setShowResults(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      setShowHint(false);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowResults(false);
    setSelectedAnswers({});
    setShowHint(false);
    setQuizStarted(false);
  };

  const handleStartQuiz = () => {
    if (questions.length > 0) {
      setQuizStarted(true);
    }
  };

  const toggleHint = () => {
    setShowHint(!showHint);
  };

  if (showResults) {
    return (
      <QuizContainer>
        <Results
          score={score}
          totalQuestions={questions.length}
          selectedAnswers={selectedAnswers}
          questions={questions}
          onRestart={handleRestart}
        />
      </QuizContainer>
    );
  }

  if (!quizStarted) {
    return (
      <QuizContainer>
        <QuizHeader>
          <h2>🎯 SQL Quiz Challenge</h2>
          <p>Test your SQL knowledge with interactive questions!</p>
        </QuizHeader>

        <FilterContainer>
          <div>
            <h4>Difficulty Level:</h4>
            {levels.map(level => (
              <FilterButton
                key={level}
                active={filters.level === level}
                onClick={() => setFilters({...filters, level})}
              >
                {level}
              </FilterButton>
            ))}
          </div>
        </FilterContainer>

        <FilterContainer>
          <div>
            <h4>Category:</h4>
            {categories.map(category => (
              <FilterButton
                key={category}
                active={filters.category === category}
                onClick={() => setFilters({...filters, category})}
              >
                {category}
              </FilterButton>
            ))}
          </div>
        </FilterContainer>

        <div style={{ textAlign: 'center', marginTop: '30px' }}>
          <p>📊 {questions.length} questions available</p>
          <StartButton onClick={handleStartQuiz}>
            Start Quiz 🚀
          </StartButton>
        </div>
      </QuizContainer>
    );
  }

  if (questions.length === 0) {
    return (
      <QuizContainer>
        <h2>No questions available with current filters</h2>
        <button onClick={() => setFilters({ level: 'All', category: 'All' })}>
          Reset Filters
        </button>
      </QuizContainer>
    );
  }

  return (
    <QuizContainer>
      <QuizHeader>
        <h2>SQL Knowledge Quiz</h2>
        <ProgressBar 
          current={currentQuestion + 1} 
          total={questions.length} 
        />
      </QuizHeader>

      <QuestionCard
        question={questions[currentQuestion]}
        questionNumber={currentQuestion + 1}
        totalQuestions={questions.length}
        selectedAnswer={selectedAnswers[currentQuestion]}
        onAnswerSelect={handleAnswerSelect}
        onNext={handleNextQuestion}
        onPrevious={handlePreviousQuestion}
        onShowHint={toggleHint}
        showHint={showHint}
        isFirst={currentQuestion === 0}
        isLast={currentQuestion === questions.length - 1}
      />
    </QuizContainer>
  );
};

export default Quiz;