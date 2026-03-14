import React from 'react';

const Background = ({ gameState, speed }) => {
  return (
    <div className="background">
      {/* Sky gradient */}
      <div className="sky-gradient" />
      
      {/* Clouds layer 1 - slowest */}
      <div 
        className="clouds clouds-back"
        style={{ animationDuration: `${20 - speed}s` }}
      >
        <div className="cloud" style={{ top: 30, left: 50 }} />
        <div className="cloud" style={{ top: 80, left: 250 }} />
        <div className="cloud" style={{ top: 40, left: 450 }} />
        <div className="cloud" style={{ top: 120, left: 650 }} />
      </div>
      
      {/* Clouds layer 2 - medium speed */}
      <div 
        className="clouds clouds-front"
        style={{ animationDuration: `${12 - speed}s` }}
      >
        <div className="cloud" style={{ top: 60, left: 100, transform: 'scale(1.3)' }} />
        <div className="cloud" style={{ top: 150, left: 380, transform: 'scale(0.8)' }} />
        <div className="cloud" style={{ top: 20, left: 550, transform: 'scale(1.1)' }} />
        <div className="cloud" style={{ top: 180, left: 700, transform: 'scale(0.9)' }} />
      </div>
      
      {/* Mountains */}
      <div className="mountains">
        <div className="mountain" style={{ left: 0, height: 150 }} />
        <div className="mountain" style={{ left: 200, height: 200 }} />
        <div className="mountain" style={{ left: 400, height: 120 }} />
        <div className="mountain" style={{ left: 600, height: 180 }} />
      </div>
    </div>
  );
};

export default Background;
