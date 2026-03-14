import React from 'react';

const GameOverScreen = ({ score, highScore, isNewHighScore }) => {
  return (
    <div className="game-over-screen">
      <div className="game-over-content">
        <h2 className="game-over-title">
          {isNewHighScore ? '🎉 NEW HIGH SCORE! 🎉' : 'GAME OVER'}
        </h2>
        
        <div className="score-board">
          <div className="score-item">
            <span className="label">Score</span>
            <span className="value">{score}</span>
          </div>
          <div className="score-divider" />
          <div className="score-item">
            <span className="label">Best</span>
            <span className="value high">{highScore}</span>
          </div>
        </div>
        
        {isNewHighScore && (
          <div className="new-record-badge">
            NEW RECORD!
          </div>
        )}
        
        <button className="restart-button">
          <span>🔄</span> Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverScreen;
