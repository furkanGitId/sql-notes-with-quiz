import React, { useState } from 'react';
import styled from 'styled-components';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { tomorrow } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { practiceExercises } from '../data/questions';

const PracticeContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
`;

const ExerciseSelector = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 15px;
  margin-bottom: 30px;
`;

const ExerciseCard = styled.div`
  background: white;
  border: 2px solid ${props => props.active ? '#4CAF50' : '#e0e0e0'};
  border-radius: 10px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #4CAF50;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  }
`;

const ExerciseTitle = styled.h3`
  margin: 0 0 10px 0;
  color: #333;
`;

const ExerciseDescription = styled.p`
  color: #666;
  margin: 0;
  font-size: 0.9rem;
`;

const PracticeArea = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
`;

const SchemaSection = styled.div`
  margin-bottom: 30px;
`;

const SectionTitle = styled.h3`
  color: #333;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

const TaskSection = styled.div`
  margin-bottom: 30px;
`;

const TaskItem = styled.div`
  background: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 20px;
`;

const TaskDescription = styled.p`
  font-weight: 500;
  margin-bottom: 15px;
  color: #333;
`;

const SolutionButton = styled.button`
  background: #4CAF50;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  cursor: pointer;
  margin-right: 10px;
  margin-bottom: 10px;
  transition: all 0.3s ease;

  &:hover {
    background: #45a049;
  }
`;

const HintButton = styled(SolutionButton)`
  background: #FF9800;

  &:hover {
    background: #F57C00;
  }
`;

const SolutionBox = styled.div`
  background: #f1f8f4;
  border: 1px solid #4CAF50;
  border-radius: 5px;
  padding: 15px;
  margin-top: 15px;
`;

const HintBox = styled(SolutionBox)`
  background: #fff3cd;
  border-color: #ffeaa7;
  color: #856404;
`;

const QueryInput = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 15px;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  font-family: 'Courier New', monospace;
  font-size: 14px;
  resize: vertical;
  margin-top: 10px;

  &:focus {
    outline: none;
    border-color: #4CAF50;
  }
`;

const CheckButton = styled(SolutionButton)`
  background: #2196F3;
  padding: 12px 24px;
  font-size: 16px;

  &:hover {
    background: #1976D2;
  }
`;

const SQLPractice = () => {
  const [selectedExercise, setSelectedExercise] = useState(0);
  const [showSolutions, setShowSolutions] = useState({});
  const [showHints, setShowHints] = useState({});
  const [userQueries, setUserQueries] = useState({});
  const [checkResults, setCheckResults] = useState({});

  const currentExercise = practiceExercises[selectedExercise];

  const handleShowSolution = (taskIndex) => {
    setShowSolutions({
      ...showSolutions,
      [taskIndex]: !showSolutions[taskIndex]
    });
  };

  const handleShowHint = (taskIndex) => {
    setShowHints({
      ...showHints,
      [taskIndex]: !showHints[taskIndex]
    });
  };

  const handleQueryChange = (taskIndex, query) => {
    setUserQueries({
      ...userQueries,
      [taskIndex]: query
    });
  };

  const handleCheckQuery = (taskIndex, expectedSolution) => {
    const userQuery = userQueries[taskIndex] || '';
    const normalizedUser = userQuery.toLowerCase().replace(/\s+/g, ' ').trim();
    const normalizedExpected = expectedSolution.toLowerCase().replace(/\s+/g, ' ').trim();
    
    const isCorrect = normalizedUser === normalizedExpected;
    
    setCheckResults({
      ...checkResults,
      [taskIndex]: {
        isCorrect,
        message: isCorrect 
          ? '✅ Perfect! Your query is correct.'
          : '❌ Not quite right. Check the solution or try again.'
      }
    });
  };

  return (
    <PracticeContainer>
      <h2>💻 SQL Practice Mode</h2>
      <p>Practice writing SQL queries with interactive exercises</p>

      <ExerciseSelector>
        {practiceExercises.map((exercise, index) => (
          <ExerciseCard
            key={exercise.id}
            active={selectedExercise === index}
            onClick={() => setSelectedExercise(index)}
          >
            <ExerciseTitle>{exercise.title}</ExerciseTitle>
            <ExerciseDescription>{exercise.description}</ExerciseDescription>
          </ExerciseCard>
        ))}
      </ExerciseSelector>

      <PracticeArea>
        <SchemaSection>
          <SectionTitle>
            📋 Database Schema
          </SectionTitle>
          <SyntaxHighlighter language="sql" style={tomorrow}>
            {currentExercise.schema}
          </SyntaxHighlighter>
        </SchemaSection>

        <TaskSection>
          <SectionTitle>
            🎯 Practice Tasks
          </SectionTitle>
          
          {currentExercise.tasks.map((task, index) => (
            <TaskItem key={index}>
              <TaskDescription>
                <strong>Task {index + 1}:</strong> {task.task}
              </TaskDescription>
              
              <div>
                <HintButton onClick={() => handleShowHint(index)}>
                  {showHints[index] ? 'Hide Hint' : 'Show Hint 💡'}
                </HintButton>
                <SolutionButton onClick={() => handleShowSolution(index)}>
                  {showSolutions[index] ? 'Hide Solution' : 'Show Solution 👁️'}
                </SolutionButton>
              </div>

              {showHints[index] && (
                <HintBox>
                  <strong>Hint:</strong> {task.hint}
                </HintBox>
              )}

              <QueryInput
                placeholder="Write your SQL query here..."
                value={userQueries[index] || ''}
                onChange={(e) => handleQueryChange(index, e.target.value)}
              />

              <CheckButton onClick={() => handleCheckQuery(index, task.solution)}>
                Check My Query ✅
              </CheckButton>

              {checkResults[index] && (
                <div style={{ marginTop: '15px' }}>
                  <p style={{ 
                    color: checkResults[index].isCorrect ? '#4CAF50' : '#F44336',
                    fontWeight: 'bold'
                  }}>
                    {checkResults[index].message}
                  </p>
                </div>
              )}

              {showSolutions[index] && (
                <SolutionBox>
                  <strong>Solution:</strong>
                  <SyntaxHighlighter language="sql" style={tomorrow}>
                    {task.solution}
                  </SyntaxHighlighter>
                </SolutionBox>
              )}
            </TaskItem>
          ))}
        </TaskSection>
      </PracticeArea>
    </PracticeContainer>
  );
};

export default SQLPractice;