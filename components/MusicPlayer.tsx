
import React, { useState, useRef, useEffect } from 'react';
import { Song } from '../types';
import { searchSongs } from '../services/itunes';

const DEFAULT_TRACKS: Song[] = [
  { id: '1', title: 'Cyber Drift', artist: 'Neon Synth', cover: 'https://picsum.photos/seed/cyber/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: '6:12' },
  { id: '2', title: 'Midnight Rain', artist: 'Lo-Fi Sam', cover: 'https://picsum.photos/seed/rain/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: '7:05' },
  { id: '3', title: 'Quantum Echo', artist: 'Future Bass', cover: 'https://picsum.photos/seed/echo/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: '5:45' },
  { id: '4', title: 'Binary Sunset', artist: '8-Bit Dreams', cover: 'https://picsum.photos/seed/binary/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: '5:10' },
  { id: '5', title: 'Neural Pathway', artist: 'Deep Cortex', cover: 'https://picsum.photos/seed/neural/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3', duration: '4:30' },
  { id: '6', title: 'Silicon Soul', artist: 'Android Heart', cover: 'https://picsum.photos/seed/silicon/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3', duration: '5:50' },
  { id: '7', title: 'Aether Wave', artist: 'Void Walker', cover: 'https://picsum.photos/seed/aether/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-12.mp3', duration: '6:30' },
  { id: '8', title: 'Digital Mirage', artist: 'Pixel Ghost', cover: 'https://picsum.photos/seed/mirage/400/400', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3', duration: '4:55' },
];

interface MusicPlayerProps {
  onBack: () => void;
}

const MusicPlayer: React.FC<MusicPlayerProps> = ({ onBack }) => {
  const [playlist, setPlaylist] = useState<Song[]>(DEFAULT_TRACKS);
  const [searchResults, setSearchResults] = useState<Song[]>([]);
  const [liveSuggestions, setLiveSuggestions] = useState<Song[]>([]);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const searchTimeout = useRef<number | null>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  const currentSong = playlist[currentSongIndex] || DEFAULT_TRACKS[0];

  useEffect(() => {
    if (isPlaying) {
      audioRef.current?.play().catch(() => setIsPlaying(false));
    } else {
      audioRef.current?.pause();
    }
  }, [isPlaying, currentSongIndex, playlist]);

  // Handle click outside to hide suggestions
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle live matching while typing
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      if (searchTimeout.current) window.clearTimeout(searchTimeout.current);
      searchTimeout.current = window.setTimeout(async () => {
        const results = await searchSongs(searchQuery);
        setLiveSuggestions(results.slice(0, 5));
        setShowSuggestions(true);
      }, 400);
    } else {
      setLiveSuggestions([]);
      setShowSuggestions(false);
    }
    return () => { if (searchTimeout.current) window.clearTimeout(searchTimeout.current); };
  }, [searchQuery]);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (searchQuery.trim().length < 2) return;
    
    setIsSearching(true);
    setHasSearched(true);
    setShowSuggestions(false);
    const results = await searchSongs(searchQuery);
    setSearchResults(results);
    setIsSearching(false);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const selectSong = (song: Song, fromSearch: boolean = false) => {
    setPlaylist(prev => {
      const exists = prev.find(s => s.id === song.id);
      if (exists) return prev;
      return [song, ...prev];
    });
    
    // Using setTimeout to ensure playlist state is updated before finding index
    setTimeout(() => {
      setPlaylist(currentPlaylist => {
        const idx = currentPlaylist.findIndex(s => s.id === song.id);
        setCurrentSongIndex(idx);
        return currentPlaylist;
      });
      setIsPlaying(true);
    }, 0);
    
    setShowSuggestions(false);
  };

  const togglePlay = () => setIsPlaying(!isPlaying);

  return (
    <div className="flex h-full w-full bg-[#080808]">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black/40 flex flex-col p-6 hidden md:flex">
        <button onClick={onBack} className="flex items-center gap-2 text-gray-400 hover:text-white mb-10 transition-colors group">
          <i className="fa-solid fa-arrow-left group-hover:-translate-x-1 transition-transform"></i>
          <span className="font-orbitron text-xs">CORE_RETURN</span>
        </button>
        <div className="space-y-8">
          <div className="glass-panel p-4 text-[10px] text-cyan-500 font-orbitron uppercase tracking-widest flex items-center gap-2 border border-cyan-500/20 shadow-[0_0_15px_rgba(6,182,212,0.1)]">
            <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full animate-pulse"></span>
            NEURAL LINK: ACTIVE
          </div>
          <div>
            <h3 className="text-gray-500 text-[10px] uppercase tracking-[0.3em] font-orbitron mb-4">Channels</h3>
            <ul className="space-y-4 text-sm font-medium">
              <li className="flex items-center gap-3 text-purple-400 cursor-pointer font-orbitron text-[10px] uppercase tracking-wider"><i className="fa-solid fa-house"></i> Overview</li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition-colors font-orbitron text-[10px] uppercase tracking-wider"><i className="fa-solid fa-fire"></i> Trending</li>
              <li className="flex items-center gap-3 text-gray-400 hover:text-white cursor-pointer transition-colors font-orbitron text-[10px] uppercase tracking-wider"><i className="fa-solid fa-radio"></i> Node Radio</li>
            </ul>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col relative overflow-hidden">
        {/* Futuristic Search Header */}
        <header className="p-8 flex flex-col md:flex-row gap-6 justify-between items-center z-50">
          <h2 className="text-3xl font-orbitron font-bold text-white tracking-tighter">SONIC_NODE</h2>
          <div ref={searchContainerRef} className="relative w-full max-w-xl">
            <form onSubmit={handleSearch} className="relative group">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => liveSuggestions.length > 0 && setShowSuggestions(true)}
                placeholder="Synchronize with track or artist..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 pr-24 focus:outline-none focus:border-purple-500/50 text-sm transition-all text-white backdrop-blur-xl group-hover:bg-white/[0.08] placeholder:text-gray-600"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {isSearching && <i className="fa-solid fa-circle-notch animate-spin text-purple-400"></i>}
                <button 
                  type="submit"
                  disabled={isSearching}
                  className="bg-white text-black px-5 py-2 rounded-xl text-[10px] font-orbitron font-bold hover:bg-purple-500 hover:text-white transition-all active:scale-95 shadow-lg"
                >
                  SCAN
                </button>
              </div>
            </form>

            {/* Live Suggestions Overlay (Matching Songs Little Too) */}
            {showSuggestions && liveSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-3 glass-panel p-2 shadow-2xl z-[60] border border-white/10 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center justify-between px-3 py-1 mb-1">
                  <p className="text-[9px] text-gray-500 font-orbitron uppercase tracking-[0.2em]">Neural Suggestions</p>
                  <i className="fa-solid fa-bolt text-[8px] text-yellow-500 animate-pulse"></i>
                </div>
                {liveSuggestions.map(song => (
                  <button 
                    key={song.id}
                    onClick={() => selectSong(song, true)}
                    className="w-full flex items-center gap-4 p-2.5 hover:bg-white/5 rounded-xl transition-all text-left group"
                  >
                    <img src={song.cover} className="w-11 h-11 rounded-lg object-cover shadow-md group-hover:scale-105 transition-transform" alt="" />
                    <div className="min-w-0 flex-1">
                      <p className="text-white text-xs font-bold truncate group-hover:text-purple-400 transition-colors">{song.title}</p>
                      <p className="text-[9px] text-gray-500 font-orbitron truncate uppercase tracking-tight">{song.artist}</p>
                    </div>
                    <i className="fa-solid fa-play text-[10px] text-gray-700 opacity-0 group-hover:opacity-100 transition-all mr-2"></i>
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-8 pb-32 scroll-smooth">
          {/* Full Available Songs view */}
          {hasSearched && (
            <div className="mb-12 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="flex items-center justify-between mb-8">
                <div className="flex flex-col">
                  <h3 className="text-xl font-orbitron text-white/90 tracking-[0.2em] uppercase">Scan Results</h3>
                  <p className="text-[10px] text-gray-500 font-mono mt-1">SAMPLES_FOUND: {searchResults.length}</p>
                </div>
                <button 
                  onClick={() => { setHasSearched(false); setSearchResults([]); setSearchQuery(''); }}
                  className="px-4 py-2 border border-white/5 rounded-full text-[9px] text-gray-500 font-orbitron hover:text-white hover:bg-white/5 transition-all uppercase tracking-widest"
                >
                  Clear Results
                </button>
              </div>
              
              {searchResults.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {searchResults.map((song) => (
                    <button 
                      key={song.id} 
                      onClick={() => selectSong(song, true)}
                      className="flex flex-col p-5 glass-panel hover:neon-border hover:bg-white/5 transition-all text-left group h-full border border-white/5 relative overflow-hidden"
                    >
                      <div className="relative mb-5">
                        <img src={song.cover} className="w-full aspect-square rounded-[24px] object-cover shadow-2xl group-hover:scale-[1.03] transition-transform duration-500" alt="" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded-[24px]">
                           <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-black shadow-xl">
                              <i className="fa-solid fa-play ml-1"></i>
                           </div>
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-white font-bold truncate text-sm mb-1 group-hover:text-purple-400 transition-colors">{song.title}</p>
                        <p className="text-[10px] text-gray-500 font-orbitron truncate uppercase tracking-widest">{song.artist}</p>
                      </div>
                      <div className="mt-5 flex items-center justify-between opacity-40 group-hover:opacity-100 transition-opacity">
                         <span className="text-[9px] font-mono text-gray-600 tracking-tighter">DATA_STREAM_{song.id.slice(-4)}</span>
                         <span className="text-[9px] font-mono text-gray-600">{song.duration}</span>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="glass-panel p-20 text-center border-dashed border-white/10">
                  <i className="fa-solid fa-compact-disc text-5xl text-gray-800 mb-6 animate-spin-slow"></i>
                  <p className="text-gray-500 font-orbitron text-xs tracking-[0.2em] uppercase">No matching frequencies detected.</p>
                </div>
              )}
            </div>
          )}

          {/* Large Featured Display */}
          {playlist.length > 0 && !hasSearched && (
            <div className="w-full h-96 rounded-[56px] overflow-hidden relative mb-14 group shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5">
              <img src={currentSong.cover} className="w-full h-full object-cover transition-transform duration-[8000ms] group-hover:scale-110" alt="Cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-black/30 to-transparent flex flex-col justify-end p-16 backdrop-brightness-75">
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-4 py-1.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-400 text-[10px] font-orbitron tracking-[0.2em] font-bold shadow-[0_0_15px_rgba(139,92,246,0.2)]">UPLINK_SYNCHRONIZED</span>
                </div>
                <h1 className="text-7xl font-black mb-3 truncate max-w-4xl text-white tracking-tighter drop-shadow-2xl">{currentSong.title}</h1>
                <p className="text-gray-300 text-2xl mb-10 font-orbitron tracking-tighter opacity-80">{currentSong.artist}</p>
                <div className="flex items-center gap-8">
                  <button 
                    onClick={togglePlay}
                    className="w-28 h-28 rounded-[40px] bg-white text-black flex items-center justify-center text-4xl hover:scale-105 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.5)] active:scale-95 group/play"
                  >
                    <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play ml-1'} group-hover/play:scale-110 transition-transform`}></i>
                  </button>
                  <div className="flex flex-col gap-2">
                     <span className="text-[10px] text-gray-500 font-orbitron uppercase tracking-widest">Mastering Node 04</span>
                     <div className="w-32 h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="w-2/3 h-full bg-purple-500 animate-pulse"></div>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-orbitron text-white/80 tracking-[0.2em] uppercase">Sequence Data</h3>
            <span className="text-[10px] text-gray-600 font-mono">NODE_0{currentSongIndex + 1}</span>
          </div>
          
          <div className="grid grid-cols-1 gap-4">
            {playlist.map((song, idx) => (
              <div 
                key={`${song.id}-${idx}`} 
                onClick={() => selectSong(song)}
                className={`flex items-center p-6 rounded-[32px] cursor-pointer transition-all duration-500 group border ${idx === currentSongIndex ? 'bg-purple-600/5 border-purple-600/30 shadow-[0_0_50px_rgba(139,92,246,0.05)]' : 'hover:bg-white/[0.04] border-transparent'}`}
              >
                <span className={`w-12 font-mono text-[11px] ${idx === currentSongIndex ? 'text-purple-400' : 'text-gray-700'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div className="relative">
                  <img src={song.cover} className="w-16 h-16 rounded-2xl object-cover mr-6 ring-1 ring-white/10 group-hover:rotate-2 group-hover:scale-105 transition-all duration-500 shadow-xl" alt="" />
                  {idx === currentSongIndex && isPlaying && (
                    <div className="absolute -bottom-1 -right-1 flex gap-0.5 items-end h-4 w-4 justify-center">
                      <div className="w-0.5 bg-purple-500 animate-[wave_1s_infinite]"></div>
                      <div className="w-0.5 bg-purple-500 animate-[wave_0.8s_infinite]"></div>
                      <div className="w-0.5 bg-purple-500 animate-[wave_1.2s_infinite]"></div>
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-bold text-lg truncate mb-0.5 ${idx === currentSongIndex ? 'text-purple-400' : 'text-white'}`}>{song.title}</p>
                  <p className="text-[10px] text-gray-500 font-orbitron truncate uppercase tracking-widest leading-none">{song.artist}</p>
                </div>
                <div className="flex items-center gap-10 ml-6">
                  <span className="text-[11px] text-gray-600 font-mono hidden sm:block">{song.duration}</span>
                  <button className="w-12 h-12 rounded-full flex items-center justify-center text-gray-800 hover:text-purple-400 hover:bg-purple-400/10 transition-all">
                    <i className="fa-solid fa-ellipsis-vertical text-xs"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <audio 
          key={currentSong.url}
          ref={audioRef} 
          src={currentSong.url} 
          onTimeUpdate={handleTimeUpdate} 
          onEnded={() => setCurrentSongIndex(p => (p + 1) % playlist.length)}
        />

        {/* Neural Controller Bar */}
        <div className="absolute bottom-0 left-0 right-0 glass-panel h-28 border-t border-white/5 px-12 flex items-center justify-between z-[40] bg-black/50 backdrop-blur-3xl">
           <div className="flex items-center w-1/4">
            <div className="relative">
              <img src={currentSong.cover} className="w-16 h-16 rounded-2xl object-cover mr-6 ring-1 ring-white/10 shadow-2xl transition-transform hover:scale-110 cursor-pointer" alt="" />
              {isPlaying && <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-purple-500 rounded-full border-2 border-black animate-pulse"></div>}
            </div>
            <div className="hidden lg:block overflow-hidden">
              <p className="font-bold text-base text-white truncate mb-0.5">{currentSong.title}</p>
              <p className="text-[10px] text-gray-500 font-orbitron truncate uppercase tracking-[0.2em]">{currentSong.artist}</p>
            </div>
          </div>
          
          <div className="flex flex-col items-center flex-1 max-w-2xl gap-3">
             <div className="flex items-center gap-12 text-gray-400">
               <button onClick={() => setCurrentSongIndex(p => (p - 1 + playlist.length) % playlist.length)} className="hover:text-white transition-all active:scale-90"><i className="fa-solid fa-backward-step text-2xl"></i></button>
               <button onClick={togglePlay} className="w-14 h-14 rounded-[22px] bg-white text-black flex items-center justify-center text-xl hover:scale-110 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] active:scale-95"><i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play ml-1'}`}></i></button>
               <button onClick={() => setCurrentSongIndex(p => (p + 1) % playlist.length)} className="hover:text-white transition-all active:scale-90"><i className="fa-solid fa-forward-step text-2xl"></i></button>
             </div>
             <div className="w-full flex items-center gap-5">
               <span className="text-[9px] text-gray-700 font-mono w-10 text-right">0:00</span>
               <div className="flex-1 h-1 bg-white/5 rounded-full relative overflow-hidden group cursor-pointer">
                 <div className="h-full bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full relative" style={{ width: `${progress}%` }}>
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 h-3 w-1 bg-white shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                 </div>
               </div>
               <span className="text-[9px] text-gray-700 font-mono w-10">{currentSong.duration}</span>
             </div>
          </div>
          
          <div className="w-1/4 flex justify-end items-center gap-8 text-gray-500">
            <button className="hover:text-white transition-colors"><i className="fa-solid fa-shuffle text-xs"></i></button>
            <div className="flex items-center gap-4">
              <i className="fa-solid fa-volume-high text-[10px]"></i>
              <div className="w-24 h-1 bg-white/10 rounded-full cursor-pointer group">
                  <div className="w-3/4 h-full bg-white/30 rounded-full group-hover:bg-purple-500 transition-colors"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes wave {
          0%, 100% { height: 4px; }
          50% { height: 16px; }
        }
        .animate-spin-slow {
          animation: spin 6s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default MusicPlayer;
