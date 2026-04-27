import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCw, Play, Pause } from 'lucide-react';
import { Point, GameStatus } from '../types';

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 50;

export default function SnakeGame({ onScoreChange }: { onScoreChange: (score: number) => void }) {
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 0, y: -1 });
  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [isShaking, setIsShaking] = useState(false);
  const gameRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 10, y: 10 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 0, y: -1 });
    setStatus('playing');
    setScore(0);
    setSpeed(INITIAL_SPEED);
    onScoreChange(0);
  };

  const moveSnake = useCallback(() => {
    if (status !== 'playing') return;

    setSnake(prevSnake => {
      const head = prevSnake[0];
      const newHead = {
        x: head.x + direction.x,
        y: head.y + direction.y,
      };

      // Collision Detection: Walls
      if (
        newHead.x < 0 ||
        newHead.x >= GRID_SIZE ||
        newHead.y < 0 ||
        newHead.y >= GRID_SIZE
      ) {
        setStatus('gameover');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
        return prevSnake;
      }

      // Collision Detection: Self
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        setStatus('gameover');
        setIsShaking(true);
        setTimeout(() => setIsShaking(false), 500);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Eating Food
      if (newHead.x === food.x && newHead.y === food.y) {
        const nextScore = score + 10;
        setScore(nextScore);
        onScoreChange(nextScore);
        setFood(generateFood(newSnake));
        setSpeed(prev => Math.max(MIN_SPEED, prev - SPEED_INCREMENT));
        return newSnake;
      }

      newSnake.pop();
      return newSnake;
    });
  }, [direction, food, status, score, generateFood, onScoreChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
          if (direction.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
          if (direction.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
          if (direction.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (status === 'playing') setStatus('paused');
          else if (status === 'paused') setStatus('playing');
          else if (status === 'idle' || status === 'gameover') resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, status]);

  useEffect(() => {
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [moveSnake, speed]);

  return (
    <div className="relative flex flex-col items-center">
      {/* Game Window with Shake Effect */}
      <motion.div 
        ref={gameRef}
        animate={isShaking ? { x: [-5, 5, -5, 5, 0], y: [-5, 5, -5, 5, 0] } : {}}
        transition={{ duration: 0.1, repeat: 4 }}
        className="relative w-[520px] h-[420px] bg-black/60 backdrop-blur-3xl border border-white/10 rounded-[32px] shadow-[0_0_100px_rgba(34,211,238,0.1)] flex items-center justify-center overflow-hidden"
      >
        {/* Decorative Grid Lines */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
             style={{ 
               backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
               backgroundSize: `${100/GRID_SIZE}% ${100/GRID_SIZE}%`
             }} 
        />

        <div 
          className="grid gap-[1px] w-[500px] h-[400px] z-10"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
        >
          {/* Snake Rendering */}
          {snake.map((segment, i) => (
            <motion.div
              key={`${segment.x}-${segment.y}-${i}`}
              className={`rounded-sm ${i === 0 ? 'bg-white z-20 shadow-[0_0_20px_white]' : 'bg-white/20'}`}
              style={{
                gridColumnStart: segment.x + 1,
                gridRowStart: segment.y + 1,
              }}
              initial={i === 0 ? { scale: 1.2 } : { scale: 0.8 }}
              animate={{ scale: 1 }}
            />
          ))}

          {/* Food Rendering */}
          <motion.div
            className="bg-magenta-500 rounded-full shadow-[0_0_25px_#d946ef] z-15"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
            animate={{
              scale: [1, 1.4, 1],
              opacity: [0.6, 1, 0.6]
            }}
            transition={{ repeat: Infinity, duration: 0.8 }}
          />
        </div>
        
        {/* Hardened HUD */}
        <div className="absolute top-8 left-8 flex flex-col gap-1 pointer-events-none z-30">
          <div className="flex gap-4 items-center mb-1">
             <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
             <span className="text-[10px] font-mono font-bold text-cyan-400 tracking-[0.3em] uppercase">Telemetry Active</span>
          </div>
          <div className="text-[9px] font-mono text-white/30 leading-tight uppercase tracking-widest pl-5">
            X_CORD: {snake[0].x.toString().padStart(2, '0')} <br/> 
            Y_CORD: {snake[0].y.toString().padStart(2, '0')} <br/> 
            SY_PHASE: {((150 - speed) / 10 + 1).toFixed(2)}MHz
          </div>
        </div>

        {/* Overlays */}
        <AnimatePresence>
          {status !== 'playing' && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-xl z-50 p-12"
            >
              {status === 'idle' && (
                <div className="text-center space-y-12">
                  <div className="space-y-4">
                    <h2 className="text-7xl font-black text-white tracking-tighter uppercase italic drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] font-serif">
                       Connect
                    </h2>
                    <p className="text-[10px] font-mono tracking-[0.6em] uppercase text-gray-500">Neural Link Handshake</p>
                  </div>
                  
                  <button
                    onClick={resetGame}
                    className="group relative px-12 py-5 bg-white text-black font-black uppercase rounded-2xl transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(255,255,255,0.2)]"
                  >
                    Initialize Sync
                    <div className="absolute -inset-1 rounded-2xl border border-white/20 scale-100 group-hover:scale-110 transition-transform" />
                  </button>
                  
                  <div className="pt-8 text-[9px] font-mono text-gray-500 uppercase tracking-widest leading-relaxed">
                    [ SPACEBAR ] TO START // [ ARROWS ] TO MOVE <br/>
                    MAINTAIN SIGNAL INTEGRITY
                  </div>
                </div>
              )}

              {status === 'paused' && (
                <div className="text-center bg-white/5 backdrop-blur-2xl p-12 rounded-[40px] border border-white/10 shadow-2xl">
                  <button
                    onClick={() => setStatus('playing')}
                    className="p-10 rounded-full bg-white text-black shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-transform hover:scale-110"
                  >
                    <Play size={48} fill="currentColor" />
                  </button>
                  <p className="mt-8 text-[10px] uppercase font-bold tracking-[0.5em] text-gray-500">Link Suspended</p>
                </div>
              )}

              {status === 'gameover' && (
                <div className="text-center space-y-10 bg-white/5 p-16 rounded-[48px] border border-white/10 shadow-3xl">
                  <div className="space-y-2">
                    <h2 className="text-5xl font-black text-magenta-500 uppercase tracking-tighter italic">Signal Lost</h2>
                    <p className="text-[10px] font-mono tracking-[0.3em] uppercase text-gray-500">Neural Sync Terminated</p>
                  </div>
                  
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-[10px] text-gray-500 uppercase font-bold tracking-widest opacity-50">Sync Yield:</span>
                    <span className="text-6xl font-mono font-bold text-white tracking-tighter">{score}</span>
                  </div>
                  
                  <button
                    onClick={resetGame}
                    className="mt-8 px-12 py-4 border-2 border-white/10 text-white font-black uppercase rounded-2xl hover:bg-white hover:text-black transition-all flex items-center gap-4 mx-auto tracking-widest"
                  >
                    <RefreshCw size={24} />
                    Re-establish
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
