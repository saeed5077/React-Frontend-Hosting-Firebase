import React from 'react';

const Bird = ({ position, rotation, hasShield }) => {
  return (
    <div
      className="bird-container"
      style={{
        left: position.x - 20,
        top: position.y - 20,
        width: 40,
        height: 40,
        transform: `rotate(${rotation}deg)`,
        position: 'absolute',
        zIndex: 10,
        transition: 'transform 0.05s linear'
      }}
    >
      {hasShield && (
        <div className="bird-shield">
          <div className="shield-ring" />
          <div className="shield-pulse" />
        </div>
      )}
      <div className="bird-body">
        <div className="bird-eye" />
        <div className="bird-beak" />
        <div className="bird-wing" />
      </div>
    </div>
  );
};

export default Bird;