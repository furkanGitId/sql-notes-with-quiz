import React from 'react';
import styled from 'styled-components';

const Card = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

const QuestionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 10px;
`;

const QuestionTitle = styled.h3`
  color: #333;
  margin: 0;
  font-size: 1.2rem;
`;

const Badge = styled.span`
  background: ${props => {
    switch(props.level) {
      case 'Beginner': return '#4CAF50';
      case 'Intermediate': return '#FF9800';
      case 'Advanced': return '#F44336';
      default: return '#9E9E9E';
    }
  }};
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
`;

const CategoryBadge = styled(Badge)`
  background: #2196F3;
`;

const QuestionText = styled.p`
  font-size: 1.1rem;
  color: #555;
  margin-bottom: 25px;
  line-height: 1.6;
`;

const OptionsContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 25px;
`;

const Option = styled.label`
  display: flex;
  align-items: center;
  padding: 15px;
  border: 2px solid ${props => props.selected ? '#4CAF50' : '#e0e0e0'};
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${props => props.selected ? '#f1f8f4' : 'white'};

  &:hover {
    border-color: #4CAF50;
    transform: translateX(5px);
  }
`;

const RadioInput = styled.input`
  margin-right: 12px;
  transform: scale(1.2);
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
`;

const Button = styled.button`
  padding: 12px 24px;
  border: none;
  border-radius: 25px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 500;
  transition: all 0.3s ease;

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const PrimaryButton = styled(Button)`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;

  &:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
  }
`;

const SecondaryButton = styled(Button)`
  background: #f5f5f5;
  color: #333;

  &:hover:not(:disabled) {
    background: #e0e0e0;
  }
`;

const HintButton = styled(Button)`
  background: #FF9800;
  color: white;

  &:hover {
    background: #F57C00;
  }
`;

const HintBox = styled.div`
  background: #fff3cd;
  border: 1px solid #ffeaa7;
  border-radius: 10px;
  padding: 15px;
  margin-bottom: 20px;
  color: #856404;
`;

const QuestionNumber = styled.span`
  color: #666;
  font-size: 0.9rem;
`;

const QuestionCard = ({
  question,
  questionNumber,
  totalQuestions,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  onShowHint,
  showHint,
  isFirst,
  isLast
}) => {
  const handleOptionChange = (option) => {
    onAnswerSelect(option);
  };

  return (
    <Card>
      <QuestionHeader>
        <div>
          <QuestionNumber>Question {questionNumber} of {totalQuestions}</QuestionNumber>
          <QuestionTitle>{question.question}</QuestionTitle>
        </div>
        <div>
          <Badge level={question.level}>{question.level}</Badge>
          <CategoryBadge>{question.category}</CategoryBadge>
        </div>
      </QuestionHeader>

      {showHint && (
        <HintBox>
          <strong>💡 Hint:</strong> {question.hint}
        </HintBox>
      )}

      <OptionsContainer>
        {question.options.map((option, index) => (
          <Option key={index} selected={selectedAnswer === option}>
            <RadioInput
              type="radio"
              name="answer"
              value={option}
              checked={selectedAnswer === option}
              onChange={() => handleOptionChange(option)}
            />
            <span>{option}</span>
          </Option>
        ))}
      </OptionsContainer>

      <ButtonContainer>
        <div>
          {!isFirst && (
            <SecondaryButton onClick={onPrevious}>
              ← Previous
            </SecondaryButton>
          )}
          <HintButton onClick={onShowHint}>
            {showHint ? 'Hide Hint' : 'Show Hint 💡'}
          </HintButton>
        </div>
        
        <PrimaryButton 
          onClick={onNext} 
          disabled={!selectedAnswer}
        >
          {isLast ? 'Finish Quiz' : 'Next →'}
        </PrimaryButton>
      </ButtonContainer>
    </Card>
  );
};

export default QuestionCard;