import React from 'react';

const PipePair = ({ x, gapY, gapHeight, width, gameHeight, groundHeight }) => {
  const pipeColor = '#73BF2E';
  const pipeBorderColor = '#558B22';
  
  return (
    <>
      {/* Top pipe */}
      <div
        className="pipe top-pipe"
        style={{
          left: x,
          top: 0,
          width: width,
          height: gapY,
          backgroundColor: pipeColor,
          border: `3px solid ${pipeBorderColor}`,
          borderBottom: 'none',
          position: 'absolute',
          boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.2)'
        }}
      >
        {/* Pipe cap */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: -5,
            width: width + 10,
            height: 30,
            backgroundColor: pipeColor,
            border: `3px solid ${pipeBorderColor}`,
            borderRadius: '4px',
            boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.2)'
          }}
        />
      </div>
      
      {/* Bottom pipe */}
      <div
        className="pipe bottom-pipe"
        style={{
          left: x,
          top: gapY + gapHeight,
          width: width,
          height: gameHeight - gapY - gapHeight - groundHeight,
          backgroundColor: pipeColor,
          border: `3px solid ${pipeBorderColor}`,
          borderTop: 'none',
          position: 'absolute',
          boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.2)'
        }}
      >
        {/* Pipe cap */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: -5,
            width: width + 10,
            height: 30,
            backgroundColor: pipeColor,
            border: `3px solid ${pipeBorderColor}`,
            borderRadius: '4px',
            boxShadow: 'inset -10px 0 20px rgba(0,0,0,0.2)'
          }}
        />
      </div>
    </>
  );
};

export default PipePair;
