import React from 'react';

const Score = ({ score, highScore }) => {
  return (
    <div className="score-container">
      <div className="current-score">
        <span className="score-label">SCORE</span>
        <span className="score-value">{score}</span>
      </div>
      <div className="high-score">
        <span className="score-label">BEST</span>
        <span className="score-value">{highScore}</span>
      </div>
    </div>
  );
};

export default Score;
