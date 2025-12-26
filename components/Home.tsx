
import React from 'react';
import { View } from '../types';

interface HomeProps {
  onViewChange: (view: View) => void;
}

const Home: React.FC<HomeProps> = ({ onViewChange }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full px-6 text-center">
      <div className="mb-8 animate-pulse">
        <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-blue-400 p-1">
          <div className="w-full h-full rounded-full bg-[#050505] flex items-center justify-center border-2 border-white/10">
            <i className="fa-solid fa-microchip text-4xl text-purple-400"></i>
          </div>
        </div>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-bold font-orbitron mb-4 tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-300 to-blue-300">
        WELCOME TO SAM OS
      </h1>
      <p className="text-gray-400 text-lg mb-12 max-w-2xl font-light leading-relaxed">
        The ultimate futuristic hub for music, entertainment, and advanced AI interaction.
        How can I assist you today?
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        {/* Music Card */}
        <button 
          onClick={() => onViewChange(View.MUSIC)}
          className="group relative h-64 glass-panel p-8 flex flex-col items-center justify-center transition-all hover:scale-105 hover:neon-border overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <i className="fa-solid fa-compact-disc text-5xl mb-6 text-purple-400 group-hover:rotate-180 transition-transform duration-1000"></i>
          <h2 className="text-2xl font-orbitron font-bold mb-2">MUSIC</h2>
          <p className="text-gray-400 text-sm">Professional audio player & curated tracks</p>
        </button>

        {/* Games Card */}
        <button 
          onClick={() => onViewChange(View.GAMES)}
          className="group relative h-64 glass-panel p-8 flex flex-col items-center justify-center transition-all hover:scale-105 hover:neon-border overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <i className="fa-solid fa-gamepad text-5xl mb-6 text-blue-400 group-hover:-translate-y-2 transition-transform"></i>
          <h2 className="text-2xl font-orbitron font-bold mb-2">GAMES</h2>
          <p className="text-gray-400 text-sm">10+ addictive mini-games built from scratch</p>
        </button>

        {/* Chat Card */}
        <button 
          onClick={() => onViewChange(View.CHAT)}
          className="group relative h-64 glass-panel p-8 flex flex-col items-center justify-center transition-all hover:scale-105 hover:neon-border overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <i className="fa-solid fa-robot text-5xl mb-6 text-cyan-400 group-hover:scale-110 transition-transform"></i>
          <h2 className="text-2xl font-orbitron font-bold mb-2">CHAT WITH SAM</h2>
          <p className="text-gray-400 text-sm">Interact with your advanced AI assistant</p>
        </button>
      </div>

      <div className="mt-16 flex items-center gap-4 text-gray-500">
        <span className="w-12 h-[1px] bg-white/10"></span>
        <span className="text-xs uppercase tracking-widest font-orbitron">Neural Link Active</span>
        <span className="w-12 h-[1px] bg-white/10"></span>
      </div>
    </div>
  );
};

export default Home;
