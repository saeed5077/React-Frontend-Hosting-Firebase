import React from 'react';

const StartScreen = () => {
  return (
    <div className="start-screen">
      <div className="game-title">
        <h1>FLAPPY BIRD</h1>
        <span className="edition">PRO EDITION</span>
      </div>
      <div className="start-instructions">
        <div className="tap-hint">
          <div className="tap-icon">👆</div>
          <span>Click or Press SPACE to Start</span>
        </div>
        <div className="features">
          <div className="feature">
            <span>🎮</span>
            <small>Smooth Physics</small>
          </div>
          <div className="feature">
            <span>🛡️</span>
            <small>Shield Power-up</small>
          </div>
          <div className="feature">
            <span>⚡</span>
            <small>Increasing Speed</small>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartScreen;
