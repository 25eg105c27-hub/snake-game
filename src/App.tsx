/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Github, Twitter, Info } from 'lucide-react';

export default function App() {
  const [globalScore, setGlobalScore] = useState(0);
  const [highScore, setHighScore] = useState(3850);

  return (
    <div className="min-h-screen bg-[#020205] text-white selection:bg-cyan-500/30 overflow-hidden font-sans flex flex-col xl:flex-row">
      {/* Background Ambient Glows */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-600/10 rounded-full blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-magenta-600/10 rounded-full blur-[160px]" />
      </div>

      {/* Left Pane: Brand & Status */}
      <aside className="w-full xl:w-[450px] border-r border-white/5 flex flex-col p-12 relative z-10 bg-black/20 backdrop-blur-3xl">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex-1 space-y-24"
        >
          {/* Brand Header */}
          <header className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white text-black rounded-xl flex items-center justify-center font-black text-xl shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                S
              </div>
              <div>
                <h1 className="text-3xl font-black uppercase tracking-tighter italic leading-none">
                  Synth<span className="text-cyan-400">Strike</span>
                </h1>
                <p className="text-[10px] font-mono uppercase tracking-[0.4em] text-gray-500">Terminal v1.0.42</p>
              </div>
            </div>
          </header>

          {/* Current Mission Info */}
          <section className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="space-y-2"
            >
              <p className="text-[10px] font-mono uppercase tracking-[0.5em] text-magenta-500 font-bold">Active Protocol</p>
              <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-[0.9] font-serif">
                Rhythm <br /> Sync
              </h2>
            </motion.div>
            
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-gray-400 text-sm leading-relaxed max-w-sm"
            >
              Initialize the neural link to process incoming data fragments. Maintain high synchronization rates for maximum efficiency.
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="pt-12 space-y-6"
            >
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Sync Accumulation</p>
                  <p className="text-4xl font-mono font-bold text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]">
                    {globalScore.toLocaleString('en-US', { minimumIntegerDigits: 6 })}
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Record Data</p>
                  <p className="text-4xl font-mono font-bold text-white/20 italic">
                    {Math.max(globalScore, highScore).toLocaleString('en-US', { minimumIntegerDigits: 6 })}
                  </p>
                </div>
              </div>
              
              <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  className="h-full bg-gradient-to-r from-cyan-400 to-magenta-500"
                  animate={{ width: `${Math.min(100, globalScore / 10)}%` }}
                />
              </div>
            </motion.div>
          </section>
        </motion.div>

        {/* System Footer Metadata */}
        <footer className="mt-auto pt-12 space-y-4">
          <div className="flex gap-4">
             <div className="px-2 py-1 border border-white/10 rounded text-[9px] font-mono text-gray-500 uppercase tracking-widest">
               Local Node: ais-dev-3gc
             </div>
             <div className="px-2 py-1 border border-white/10 rounded text-[9px] font-mono text-gray-500 uppercase tracking-widest">
               Latency: 12ms
             </div>
          </div>
          <div className="flex items-center justify-between text-[10px] uppercase font-bold tracking-widest text-gray-700">
            <span>&copy; 2026 // GRID INTERFACE</span>
            <div className="flex gap-4 text-gray-400">
              <Github size={14} className="hover:text-white cursor-pointer transition-colors" />
              <Twitter size={14} className="hover:text-white cursor-pointer transition-colors" />
            </div>
          </div>
        </footer>
      </aside>

      {/* Right Content: Game & Player */}
      <main className="flex-1 relative z-10 flex flex-col p-6 lg:p-12 overflow-y-auto no-scrollbar">
        {/* Game Area */}
        <div className="flex-1 flex items-center justify-center relative min-h-[500px]">
          <div className="relative group">
            <SnakeGame onScoreChange={setGlobalScore} />
            
            {/* Decals & Technical Ornaments */}
            <div className="absolute -top-8 -right-8 writing-vertical text-[10px] font-mono text-white/10 uppercase tracking-[0.5em] select-none pointer-events-none">
              TERMINAL_GRID_MODE // ACTIVE
            </div>
            <div className="absolute -bottom-8 -left-8 flex flex-col gap-1 opacity-20 pointer-events-none">
              <div className="w-12 h-[1px] bg-white"></div>
              <div className="w-8 h-[1px] bg-white"></div>
              <div className="w-4 h-[1px] bg-white"></div>
            </div>
          </div>
        </div>

        {/* Music Infrastructure Area */}
        <div className="mt-12 flex justify-center">
          <div className="w-full max-w-5xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[1px] flex-1 bg-white/5"></div>
              <div className="text-[10px] font-mono uppercase tracking-[0.4em] text-gray-600">Audio Synthesis Engine</div>
              <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>
            <MusicPlayer />
          </div>
        </div>
      </main>
    </div>
  );
}
