import React from 'react';
import styled from 'styled-components';

const ProgressContainer = styled.div`
  width: 100%;
  margin: 20px 0;
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
`;

const ProgressFill = styled.div`
  height: 100%;
  background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
  border-radius: 4px;
  transition: width 0.3s ease;
  width: ${props => (props.current / props.total) * 100}%;
`;

const ProgressText = styled.div`
  text-align: center;
  margin-top: 10px;
  color: #666;
  font-size: 0.9rem;
`;

const ProgressBar = ({ current, total }) => {
  return (
    <ProgressContainer>
      <ProgressBarContainer>
        <ProgressFill current={current} total={total} />
      </ProgressBarContainer>
      <ProgressText>
        Question {current} of {total} ({Math.round((current / total) * 100)}% complete)
      </ProgressText>
    </ProgressContainer>
  );
};

export default ProgressBar;