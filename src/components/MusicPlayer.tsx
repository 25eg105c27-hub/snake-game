import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music2 } from 'lucide-react';
import { Track } from '../types';

const PLAYLIST: Track[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Cyber Runner',
    coverUrl: 'https://picsum.photos/seed/neon1/400/400?grayscale',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#22d3ee'
  },
  {
    id: '2',
    title: 'Digital Rain',
    artist: 'Grid Walker',
    coverUrl: 'https://picsum.photos/seed/neon2/400/400?grayscale',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#d946ef'
  },
  {
    id: '3',
    title: 'Midnight Protocol',
    artist: 'Synth Overlord',
    coverUrl: 'https://picsum.photos/seed/neon3/400/400?grayscale',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#84cc16'
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = PLAYLIST[currentTrackIndex];
  const nextTrack = PLAYLIST[(currentTrackIndex + 1) % PLAYLIST.length];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      setProgress((current / duration) * 100);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % PLAYLIST.length);
    setIsPlaying(true);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
    setIsPlaying(true);
  };

  return (
    <div className="w-full bg-white/5 backdrop-blur-2xl border border-white/5 rounded-[40px] p-8 flex flex-col xl:flex-row items-center justify-between z-10 shadow-[0_40px_100px_rgba(0,0,0,0.6)] gap-10">
      <audio 
        ref={audioRef} 
        src={currentTrack.audioUrl} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
      
      {/* Dynamic Visualizer Core */}
      <div className="flex items-center gap-6 w-full xl:w-1/3">
        <div className="relative group">
          <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center overflow-hidden shadow-2xl transition-transform duration-500 group-hover:scale-105">
            <img 
                src={currentTrack.coverUrl} 
                alt={currentTrack.title}
                className={`w-full h-full object-cover transition-opacity duration-1000 ${isPlaying ? 'opacity-80' : 'opacity-40 grayscale'}`}
                referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            <div className="absolute inset-x-0 bottom-2 flex justify-center gap-0.5 px-3 h-6 items-end">
              {[0, 1, 2, 3, 4, 5, 6].map(i => (
                <motion.div
                  key={i}
                  className="w-1 bg-white/40 rounded-full"
                  animate={{ 
                    height: isPlaying ? [20, 40, 30, 50, 20, 35, 25][(i + currentTrackIndex) % 7] : 4,
                    backgroundColor: isPlaying ? currentTrack.color : 'rgba(255,255,255,0.1)'
                  }}
                  transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.05 }}
                />
              ))}
            </div>
          </div>
          {isPlaying && (
            <motion.div 
              animate={{ scale: [1, 1.15, 1], opacity: [0, 0.4, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -inset-2 rounded-[32px] blur-xl"
              style={{ backgroundColor: currentTrack.color }}
            />
          )}
        </div>

        <div className="min-w-0">
          <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-gray-500 mb-1">Now Streaming</p>
          <h3 className="text-2xl font-black truncate text-white leading-none mb-1">{currentTrack.title}</h3>
          <p className="text-sm text-gray-400 truncate italic font-medium">{currentTrack.artist}</p>
        </div>
      </div>

      {/* Control Console */}
      <div className="flex flex-col items-center gap-4 w-full xl:w-1/3">
        <div className="flex items-center gap-10">
          <button 
            onClick={skipBackward}
            className="text-white/20 hover:text-white transition-all hover:scale-110 active:scale-90"
          >
            <SkipBack size={24} fill="currentColor" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(255,255,255,0.4)] relative"
          >
            {isPlaying ? (
              <Pause size={32} fill="currentColor" strokeWidth={0} />
            ) : (
              <Play size={32} className="ml-1" fill="currentColor" strokeWidth={0} />
            )}
            <div className="absolute inset-0 rounded-full border border-black/5 scale-[1.05]" />
          </button>
          
          <button 
            onClick={skipForward}
            className="text-white/20 hover:text-white transition-all hover:scale-110 active:scale-90"
          >
            <SkipForward size={24} fill="currentColor" />
          </button>
        </div>

        <div className="w-full flex items-center gap-6 px-4">
          <span className="text-[10px] font-mono font-bold opacity-30 w-10 text-right">
            {audioRef.current ? Math.floor(audioRef.current.currentTime / 60) : '0'}:
            {audioRef.current ? Math.floor(audioRef.current.currentTime % 60).toString().padStart(2, '0') : '00'}
          </span>
          
          <div 
            className="flex-1 h-1.5 bg-white/5 rounded-full relative group cursor-pointer"
            onClick={(e) => {
              if (audioRef.current) {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const clickedProgress = x / rect.width;
                audioRef.current.currentTime = clickedProgress * audioRef.current.duration;
              }
            }}
          >
            <motion.div 
              className="absolute left-0 top-0 h-full bg-white rounded-full" 
              style={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.1 }}
            />
            <motion.div 
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_15px_white] scale-0 group-hover:scale-100 transition-transform"
              style={{ left: `${progress}%`, marginLeft: '-8px' }}
            />
          </div>

          <span className="text-[10px] font-mono font-bold opacity-30 w-10">
            {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration / 60) : '0'}:
            {audioRef.current && !isNaN(audioRef.current.duration) ? Math.floor(audioRef.current.duration % 60).toString().padStart(2, '0') : '00'}
          </span>
        </div>
      </div>

      {/* Technical Metadata Rack */}
      <div className="w-full xl:w-1/3 flex items-center justify-end gap-8 pr-4">
        <div className="text-right">
          <div className="flex gap-2 justify-end mb-1">
            <div className="px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[9px] text-gray-400 uppercase font-bold tracking-widest italic">Syncing Next</div>
          </div>
          <p className="text-xs text-white/50 font-bold truncate max-w-[180px] uppercase tracking-tighter">
            {nextTrack.title} <span className="opacity-40 font-medium">/</span> {nextTrack.artist}
          </p>
        </div>
        
        <div className="flex flex-col gap-1 items-center">
          <Volume2 size={16} className="text-white/20" />
          <div className="h-12 w-[1px] bg-gradient-to-b from-white/20 to-transparent" />
        </div>
      </div>
    </div>
  );
}
