import React from 'react';

const Particle = ({ particle }) => {
  return (
    <div
      className="particle"
      style={{
        left: particle.x,
        top: particle.y,
        width: 8,
        height: 8,
        backgroundColor: particle.color,
        opacity: particle.life,
        borderRadius: '50%',
        position: 'absolute',
        pointerEvents: 'none',
        boxShadow: `0 0 6px ${particle.color}`,
        transform: `scale(${particle.life})`
      }}
    />
  );
};

export default Particle;
