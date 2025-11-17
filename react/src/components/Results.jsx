import React from 'react';
import styled from 'styled-components';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';

const ResultsContainer = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const ResultsHeader = styled.div`
  text-align: center;
  margin-bottom: 30px;
`;

const ScoreDisplay = styled.div`
  font-size: 3rem;
  font-weight: bold;
  color: ${props => {
    const percentage = (props.score / props.total) * 100;
    if (percentage >= 80) return '#4CAF50';
    if (percentage >= 60) return '#FF9800';
    return '#F44336';
  }};
  margin: 10px 0;
`;

const ScoreMessage = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 20px;
`;

const ResultsGrid = styled.div`
  display: grid;
  gap: 20px;
  margin-bottom: 30px;
`;

const ResultItem = styled.div`
  border: 2px solid ${props => props.correct ? '#4CAF50' : '#F44336'};
  border-radius: 10px;
  padding: 20px;
  background: ${props => props.correct ? '#f1f8f4' : '#fef1f0'};
`;

const ResultHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
`;

const ResultStatus = styled.span`
  font-size: 1.5rem;
`;

const QuestionText = styled.p`
  font-weight: 500;
  margin-bottom: 10px;
  color: #333;
`;

const AnswerComparison = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
  margin-bottom: 15px;
`;

const AnswerBox = styled.div`
  padding: 10px;
  border-radius: 5px;
  background: ${props => props.type === 'correct' ? '#e8f5e8' : '#ffeaea'};
  border: 1px solid ${props => props.type === 'correct' ? '#4CAF50' : '#F44336'};
`;

const Explanation = styled.div`
  background: #f8f9fa;
  padding: 15px;
  border-radius: 5px;
  border-left: 4px solid #007bff;
`;

const ButtonContainer = styled.div`
  text-align: center;
  margin-top: 30px;
`;

const RestartButton = styled.button`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 1.1rem;
  border-radius: 25px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0,0,0,0.2);
  }
`;

const Results = ({ score, totalQuestions, selectedAnswers, questions, onRestart }) => {
  const percentage = (score / totalQuestions) * 100;
  
  const getScoreMessage = () => {
    if (percentage >= 90) return "🎉 Outstanding! You're an SQL expert!";
    if (percentage >= 80) return "🌟 Excellent work! You really know your SQL!";
    if (percentage >= 70) return "👏 Good job! Keep practicing to improve further.";
    if (percentage >= 60) return "📚 Not bad! Review the concepts and try again.";
    return "💪 Keep learning! SQL mastery takes practice.";
  };

  return (
    <ResultsContainer>
      <ResultsHeader>
        <h2>🎯 Quiz Results</h2>
        <ScoreDisplay score={score} total={totalQuestions}>
          {score}/{totalQuestions}
        </ScoreDisplay>
        <ScoreMessage>{getScoreMessage()}</ScoreMessage>
        <p>You scored {percentage.toFixed(1)}%</p>
      </ResultsHeader>

      <ResultsGrid>
        {questions.map((question, index) => {
          const userAnswer = selectedAnswers[index];
          const isCorrect = userAnswer === question.correctAnswer;
          
          return (
            <ResultItem key={question.id} correct={isCorrect}>
              <ResultHeader>
                <strong>Question {index + 1}</strong>
                <ResultStatus>{isCorrect ? '✅' : '❌'}</ResultStatus>
              </ResultHeader>
              
              <QuestionText>{question.question}</QuestionText>
              
              <AnswerComparison>
                <AnswerBox type="correct">
                  <strong>Correct Answer:</strong><br />
                  {question.correctAnswer}
                </AnswerBox>
                <AnswerBox type={isCorrect ? 'correct' : 'incorrect'}>
                  <strong>Your Answer:</strong><br />
                  {userAnswer || 'Not answered'}
                </AnswerBox>
              </AnswerComparison>

              <Explanation>
                <strong>Explanation:</strong><br />
                {question.explanation}
              </Explanation>
            </ResultItem>
          );
        })}
      </ResultsGrid>

      <ButtonContainer>
        <RestartButton onClick={onRestart}>
          🔄 Try Another Quiz
        </RestartButton>
      </ButtonContainer>
    </ResultsContainer>
  );
};

export default Results;