import React, { useState, useEffect, useCallback, useRef } from 'react';
import Bird from './components/Bird';
import PipePair from './components/PipePair';
import Score from './components/Score';
import Particle from './components/Particle';
import Background from './components/Background';
import StartScreen from './components/StartScreen';
import GameOverScreen from './components/GameOverScreen';
import PowerUp from './components/PowerUp';
import './App.css';

const GAME_WIDTH = 600;
const GAME_HEIGHT = 600;
const BIRD_SIZE = 40;
const PIPE_WIDTH = 80;
const PIPE_GAP = 170;
const GROUND_HEIGHT = 80;
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;

const App = () => {
  const [birdPosition, setBirdPosition] = useState({ x: 100, y: 250 });
  const [birdVelocity, setBirdVelocity] = useState(0);
  const [birdRotation, setBirdRotation] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [particles, setParticles] = useState([]);
  const [powerUps, setPowerUps] = useState([]);
  const [gameState, setGameState] = useState('start'); // 'start', 'playing', 'gameOver'
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => {
    return parseInt(localStorage.getItem('flappyHighScore') || '0');
  });
  const [gameSpeed, setGameSpeed] = useState(3);
  const [hasShield, setHasShield] = useState(false);
  const [difficulty, setDifficulty] = useState(1);
  
  const gameLoopRef = useRef();
  const lastPipeRef = useRef(0);

  // Create particle effect
  const createParticles = useCallback((x, y, color, count = 5) => {
    const newParticles = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: Date.now() + i,
        x,
        y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        life: 1,
        color
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // Jump action
  const jump = useCallback(() => {
    if (gameState === 'start') {
      setGameState('playing');
      setBirdVelocity(JUMP_STRENGTH);
    } else if (gameState === 'playing') {
      setBirdVelocity(JUMP_STRENGTH);
    } else if (gameState === 'gameOver') {
      resetGame();
    }
  }, [gameState]);

  // Reset game
  const resetGame = () => {
    setBirdPosition({ x: 100, y: 250 });
    setBirdVelocity(0);
    setBirdRotation(0);
    setPipes([]);
    setParticles([]);
    setPowerUps([]);
    setScore(0);
    setGameSpeed(3);
    setDifficulty(1);
    setHasShield(false);
    setGameState('start');
    lastPipeRef.current = 0;
  };

  // Handle keyboard input
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [jump]);

  // Main game loop
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
      return;
    }

    const gameLoop = () => {
      // Update bird physics
      setBirdVelocity(prev => prev + GRAVITY);
      setBirdPosition(prev => {
        const newY = prev.y + birdVelocity;
        return { ...prev, y: newY };
      });

      // Update bird rotation based on velocity
      setBirdRotation(Math.min(Math.max(birdVelocity * 3, -30), 90));

      // Update pipes
      setPipes(prev => {
        let updated = prev.map(pipe => ({ ...pipe, x: pipe.x - gameSpeed }));
        
        // Remove off-screen pipes and update score
        updated = updated.filter(pipe => {
          if (pipe.x + PIPE_WIDTH < birdPosition.x && !pipe.passed) {
            pipe.passed = true;
            setScore(s => s + 0.5); // Each pipe pair counts as 1
          }
          return pipe.x > -PIPE_WIDTH;
        });

        return updated;
      });

      // Update power-ups
      setPowerUps(prev => {
        return prev
          .map(p => ({ ...p, x: p.x - gameSpeed }))
          .filter(p => p.x > -30);
      });

      // Spawn new pipes
      const now = Date.now();
      const pipeInterval = Math.max(1200 - difficulty * 100, 800);
      if (now - lastPipeRef.current > pipeInterval) {
        const minGapY = 80;
        const maxGapY = GAME_HEIGHT - GROUND_HEIGHT - PIPE_GAP - 80;
        const gapY = Math.floor(Math.random() * (maxGapY - minGapY) + minGapY);
        
        setPipes(prev => [...prev, {
          x: GAME_WIDTH,
          gapY,
          passed: false,
          id: now
        }]);

        // Chance to spawn shield power-up
        if (Math.random() < 0.15) {
          setPowerUps(prev => [...prev, {
            x: GAME_WIDTH + 100,
            y: gapY + PIPE_GAP / 2,
            id: now + 'power'
          }]);
        }

        lastPipeRef.current = now;
      }

      // Update particles
      setParticles(prev => prev
        .map(p => ({
          ...p,
          x: p.x + p.vx,
          y: p.y + p.vy,
          vy: p.vy + 0.2,
          life: p.life - 0.02
        }))
        .filter(p => p.life > 0)
      );

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, gameSpeed, difficulty, birdPosition.x, birdVelocity]);

  // Collision detection
  useEffect(() => {
    if (gameState !== 'playing') return;

    const birdRect = {
      left: birdPosition.x - BIRD_SIZE / 2 + 5,
      right: birdPosition.x + BIRD_SIZE / 2 - 5,
      top: birdPosition.y - BIRD_SIZE / 2 + 5,
      bottom: birdPosition.y + BIRD_SIZE / 2 - 5
    };

    // Check ground/ceiling collision
    if (birdRect.bottom > GAME_HEIGHT - GROUND_HEIGHT || birdRect.top < 0) {
      if (hasShield) {
        setHasShield(false);
        createParticles(birdPosition.x, birdPosition.y, '#FFD700', 8);
        setBirdVelocity(0);
        setBirdPosition(prev => ({ ...prev, y: 250 }));
      } else {
        setGameState('gameOver');
        if (score > highScore) {
          setHighScore(Math.floor(score));
          localStorage.setItem('flappyHighScore', Math.floor(score));
        }
        return;
      }
    }

    // Check pipe collision
    for (const pipe of pipes) {
      const pipeLeft = pipe.x;
      const pipeRight = pipe.x + PIPE_WIDTH;
      const topPipeBottom = pipe.gapY;
      const bottomPipeTop = pipe.gapY + PIPE_GAP;

      const horizontalOverlap = birdRect.right > pipeLeft && birdRect.left < pipeRight;
      const verticalOverlap = birdRect.top < topPipeBottom || birdRect.bottom > bottomPipeTop;

      if (horizontalOverlap && verticalOverlap) {
        if (hasShield) {
          setHasShield(false);
          createParticles(birdPosition.x, birdPosition.y, '#FFD700', 8);
          // Remove the pipe that was hit
          setPipes(prev => prev.filter(p => p.id !== pipe.id));
        } else {
          createParticles(birdPosition.x, birdPosition.y, '#FF6347', 10);
          setGameState('gameOver');
          if (score > highScore) {
            setHighScore(Math.floor(score));
            localStorage.setItem('flappyHighScore', Math.floor(score));
          }
          return;
        }
      }
    }

    // Check power-up collection
    for (const powerUp of powerUps) {
      const dist = Math.hypot(birdPosition.x - powerUp.x, birdPosition.y - powerUp.y);
      if (dist < 40) {
        setHasShield(true);
        createParticles(powerUp.x, powerUp.y, '#00CED1', 8);
        setPowerUps(prev => prev.filter(p => p.id !== powerUp.id));
      }
    }
  }, [birdPosition, pipes, powerUps, gameState, hasShield, score, highScore, createParticles]);

  // Increase difficulty based on score
  useEffect(() => {
    const newDifficulty = Math.floor(score / 5) + 1;
    setDifficulty(newDifficulty);
    setGameSpeed(3 + newDifficulty * 0.5);
  }, [score]);

  return (
    <div className="game-container">
      <div 
        className={`game ${gameState === 'gameOver' ? 'game-over' : ''}`}
        onClick={jump}
        style={{ width: GAME_WIDTH, height: GAME_HEIGHT }}
      >
        <Background gameState={gameState} speed={gameSpeed} />
        
        <div className="game-area">
          <Bird 
            position={birdPosition} 
            rotation={birdRotation}
            hasShield={hasShield}
          />
          
          {pipes.map(pipe => (
            <PipePair 
              key={pipe.id}
              x={pipe.x}
              gapY={pipe.gapY}
              gapHeight={PIPE_GAP}
              width={PIPE_WIDTH}
              gameHeight={GAME_HEIGHT}
              groundHeight={GROUND_HEIGHT}
            />
          ))}
          
          {powerUps.map(powerUp => (
            <PowerUp key={powerUp.id} x={powerUp.x} y={powerUp.y} />
          ))}
          
          {particles.map(particle => (
            <Particle key={particle.id} particle={particle} />
          ))}
          
          <div className="ground" style={{ height: GROUND_HEIGHT }}>
            <div className="ground-pattern" style={{ 
              animationDuration: `${3 - gameSpeed * 0.3}s` 
            }} />
          </div>
        </div>
        
        <Score score={Math.floor(score)} highScore={highScore} />
        
        {gameState === 'start' && <StartScreen />}
        {gameState === 'gameOver' && (
          <GameOverScreen 
            score={Math.floor(score)} 
            highScore={highScore}
            isNewHighScore={Math.floor(score) > 0 && Math.floor(score) === highScore}
          />
        )}
        
        {hasShield && (
          <div className="shield-indicator">
            <span>SHIELD ACTIVE</span>
          </div>
        )}
      </div>
      
      <div className="instructions">
        <p>Press <kbd>SPACE</kbd> or <kbd>Click</kbd> to jump</p>
        <p>Collect <span className="shield-icon">🛡️</span> for shield protection</p>
      </div>
    </div>
  );
};

export default App;