import React from 'react';

const PowerUp = ({ x, y }) => {
  return (
    <div
      className="power-up"
      style={{
        left: x - 15,
        top: y - 15,
        width: 30,
        height: 30,
        position: 'absolute',
        zIndex: 5
      }}
    >
      <div className="power-up-inner">
        <span>🛡️</span>
      </div>
      <div className="power-up-glow" />
    </div>
  );
};

export default PowerUp;
