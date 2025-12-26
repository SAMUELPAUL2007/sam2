
import React, { useState, useEffect, useRef } from 'react';
import { View } from './types';
import Home from './components/Home';
import MusicPlayer from './components/MusicPlayer';
import GameCenter from './components/GameCenter';
import ChatSam from './components/ChatSam';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [showNav, setShowNav] = useState(true);
  const lastScrollY = useRef(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const currentScrollY = containerRef.current.scrollTop;
      const scrollDiff = currentScrollY - lastScrollY.current;
      
      // If scrolling up significantly, show nav
      if (scrollDiff < -15) {
        setShowNav(true);
      } 
      // If scrolling down significantly, hide nav
      else if (scrollDiff > 15 && currentScrollY > 100) {
        setShowNav(false);
      }
      
      lastScrollY.current = currentScrollY;
    };

    const scrollArea = containerRef.current;
    if (scrollArea) {
      scrollArea.addEventListener('scroll', handleScroll);
    }
    return () => {
      if (scrollArea) scrollArea.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderView = () => {
    switch (currentView) {
      case View.MUSIC: return <MusicPlayer onBack={() => setCurrentView(View.HOME)} />;
      case View.GAMES: return <GameCenter onBack={() => setCurrentView(View.HOME)} />;
      case View.CHAT: return <ChatSam onBack={() => setCurrentView(View.HOME)} />;
      default: return <Home onViewChange={setCurrentView} />;
    }
  };

  return (
    <div className="relative h-screen w-screen overflow-hidden flex flex-col bg-[#050505]">
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <main 
        ref={containerRef}
        className="flex-1 relative z-10 w-full h-full overflow-y-auto overflow-x-hidden scroll-smooth"
      >
        {renderView()}
        <div className="h-32 w-full"></div>
      </main>

      {/* Navigation Pill */}
      <nav 
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out ${
          showNav ? 'translate-y-0 opacity-100' : 'translate-y-32 opacity-0'
        }`}
      >
        <div className="bg-black/60 backdrop-blur-3xl border border-white/10 rounded-full p-2 flex items-center gap-1 shadow-2xl ring-1 ring-white/5">
          <NavItem 
            active={currentView === View.HOME} 
            onClick={() => setCurrentView(View.HOME)} 
            icon="fa-house" 
          />
          <NavItem 
            active={currentView === View.MUSIC} 
            onClick={() => setCurrentView(View.MUSIC)} 
            icon="fa-music" 
          />
          <NavItem 
            active={currentView === View.GAMES} 
            onClick={() => setCurrentView(View.GAMES)} 
            icon="fa-gamepad" 
          />
          <NavItem 
            active={currentView === View.CHAT} 
            onClick={() => setCurrentView(View.CHAT)} 
            icon="fa-robot" 
          />
          
          <div className="w-[1px] h-8 bg-white/10 mx-1"></div>
          
          {/* Manual Hide Button */}
          <button 
            onClick={() => setShowNav(false)}
            title="Minimize Bar"
            className="w-12 h-12 rounded-[22px] flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/10 transition-all"
          >
            <i className="fa-solid fa-chevron-down text-sm"></i>
          </button>
        </div>
        <div className="text-center mt-3 text-[8px] text-gray-600 font-orbitron tracking-[0.3em] uppercase pointer-events-none opacity-50">
          V2.0 STABLE SYSTEM
        </div>
      </nav>
    </div>
  );
};

const NavItem: React.FC<{ active: boolean; onClick: () => void; icon: string }> = ({ active, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`w-14 h-14 rounded-[22px] flex items-center justify-center transition-all duration-300 relative group ${
      active ? 'bg-[#8B5CF6] shadow-lg shadow-purple-500/20' : 'text-gray-500 hover:text-white hover:bg-white/5'
    }`}
  >
    <i className={`fa-solid ${icon} ${active ? 'text-white' : 'text-current'} text-lg z-10`}></i>
    {active && (
      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent animate-pulse rounded-[22px]"></div>
    )}
  </button>
);

export default App;
