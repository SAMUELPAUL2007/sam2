
import React, { useState, useEffect, useRef } from 'react';

const GAMES_LIST = [
  { id: 'pong', title: 'Cyber Pong', icon: 'fa-table-tennis-paddle-ball', color: 'text-white' },
  { id: 'flappy', title: 'Flappy Droid', icon: 'fa-dove', color: 'text-yellow-400' },
  { id: 'breakout', title: 'Brick Break', icon: 'fa-border-all', color: 'text-red-400' },
  { id: 'memory', title: 'Neural Matrix', icon: 'fa-brain', color: 'text-pink-400' },
  { id: 'tictac', title: 'Nexus Tic-Tac', icon: 'fa-xmark', color: 'text-cyan-400' },
  { id: 'reaction', title: 'Reflex Test', icon: 'fa-bolt', color: 'text-yellow-300' },
  { id: 'catch', title: 'Drop Catch', icon: 'fa-basket-shopping', color: 'text-orange-400' },
  { id: 'math', title: 'Quick Logic', icon: 'fa-calculator', color: 'text-blue-400' },
  { id: 'dodge', title: 'Space Dodge', icon: 'fa-rocket', color: 'text-sky-400' },
  { id: 'clicker', title: 'Hyper Clicker', icon: 'fa-hand-pointer', color: 'text-emerald-400' },
];

const GameCenter: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  const renderActiveGame = () => {
    switch (activeGameId) {
      case 'pong': return <PongGame onQuit={() => setActiveGameId(null)} />;
      case 'flappy': return <FlappyGame onQuit={() => setActiveGameId(null)} />;
      case 'breakout': return <BreakoutGame onQuit={() => setActiveGameId(null)} />;
      case 'memory': return <MemoryGame onQuit={() => setActiveGameId(null)} />;
      case 'tictac': return <TicTacGame onQuit={() => setActiveGameId(null)} />;
      case 'reaction': return <ReactionGame onQuit={() => setActiveGameId(null)} />;
      case 'catch': return <CatchGame onQuit={() => setActiveGameId(null)} />;
      case 'math': return <MathGame onQuit={() => setActiveGameId(null)} />;
      case 'dodge': return <DodgeGame onQuit={() => setActiveGameId(null)} />;
      case 'clicker': return <ClickerGame onQuit={() => setActiveGameId(null)} />;
      default: return null;
    }
  };

  if (activeGameId) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center p-4 bg-[#050505] animate-in fade-in zoom-in duration-300">
        {renderActiveGame()}
      </div>
    );
  }

  return (
    <div className="h-full w-full flex flex-col p-8 overflow-y-auto pb-32">
      <header className="mb-12 flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-orbitron font-bold text-white mb-2 tracking-tighter">NEURAL ARCADE</h2>
          <p className="text-gray-500 font-medium">All modules calibrated and functional. Ready for link.</p>
        </div>
        <button onClick={onBack} className="glass-panel px-6 py-3 font-orbitron text-[10px] hover:bg-white/10 transition-colors tracking-[0.2em] uppercase ring-1 ring-white/10">
          Core Return
        </button>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {GAMES_LIST.map((game) => (
          <button 
            key={game.id}
            onClick={() => setActiveGameId(game.id)}
            className="group glass-panel p-6 flex flex-col items-center text-center hover:scale-105 hover:neon-border transition-all border border-white/5 active:scale-95 h-56 justify-center"
          >
            <div className={`w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors shadow-inner ring-1 ring-white/10`}>
              <i className={`fa-solid ${game.icon} text-2xl ${game.color}`}></i>
            </div>
            <h3 className="font-orbitron font-bold text-xs mb-1 uppercase tracking-wider text-white">{game.title}</h3>
            <span className="text-[8px] uppercase text-gray-600 tracking-widest font-mono">Status: CALIBRATED</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const PongGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [ball, setBall] = useState({ x: 50, y: 50, dx: 1, dy: 1 });
  const [pY, setPY] = useState(40);
  const [aiY, setAiY] = useState(40);
  const [score, setScore] = useState({ p: 0, ai: 0 });

  useEffect(() => {
    const tick = setInterval(() => {
      setBall(b => {
        let nx = b.x + b.dx; let ny = b.y + b.dy;
        let ndx = b.dx; let ndy = b.dy;
        if (ny <= 0 || ny >= 100) ndy *= -1;
        if (nx <= 3 && ny >= pY && ny <= pY + 20) ndx = Math.abs(ndx) * 1.05;
        if (nx >= 97 && ny >= aiY && ny <= aiY + 20) ndx = -Math.abs(ndx) * 1.05;
        if (nx < 0) { setScore(s => ({ ...s, ai: s.ai + 1 })); return { x: 50, y: 50, dx: 1, dy: 1 }; }
        if (nx > 100) { setScore(s => ({ ...s, p: s.p + 1 })); return { x: 50, y: 50, dx: -1, dy: 1 }; }
        return { x: nx, y: ny, dx: ndx, dy: ndy };
      });
      setAiY(curr => curr + (ball.y - (curr + 10)) * 0.12);
    }, 16);
    return () => clearInterval(tick);
  }, [ball, pY, aiY]);

  return (
    <div className="glass-panel p-6 text-center w-full max-w-md border border-white/10">
      <h3 className="font-orbitron mb-4 text-white uppercase text-xs tracking-widest">Cyber Pong</h3>
      <div className="relative bg-black h-64 w-full border border-white/10 overflow-hidden cursor-none" onMouseMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPY(((e.clientY - rect.top) / rect.height) * 100 - 10);
      }}>
        <div className="absolute left-0 w-1 bg-cyan-400 h-1/5 rounded-full" style={{ top: `${pY}%` }}></div>
        <div className="absolute right-0 w-1 bg-red-400 h-1/5 rounded-full" style={{ top: `${aiY}%` }}></div>
        <div className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" style={{ left: `${ball.x}%`, top: `${ball.y}%` }}></div>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 font-orbitron text-4xl">
          {score.p} : {score.ai}
        </div>
      </div>
      <button onClick={onQuit} className="mt-6 text-gray-500 text-[10px] uppercase font-orbitron hover:text-white">Terminate</button>
    </div>
  );
};

const FlappyGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [y, setY] = useState(50);
  const [v, setV] = useState(0);
  const [pipes, setPipes] = useState<{ x: number, h: number }[]>([]);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (over) return;
    const tick = setInterval(() => {
      setY(curr => curr + v);
      setV(curr => curr + 0.2);
      setPipes(curr => curr.map(p => ({ ...p, x: p.x - 1 })).filter(p => p.x > -10));
      if (y < 0 || y > 100) setOver(true);
    }, 20);
    const spawn = setInterval(() => {
      setPipes(curr => [...curr, { x: 100, h: Math.random() * 60 + 10 }]);
      setScore(s => s + 1);
    }, 2000);
    return () => { clearInterval(tick); clearInterval(spawn); };
  }, [y, v, over]);

  useEffect(() => {
    pipes.forEach(p => {
      if (p.x > 15 && p.x < 25 && (y < p.h || y > p.h + 20)) setOver(true);
    });
  }, [pipes, y]);

  return (
    <div className="glass-panel p-8 text-center w-full max-w-sm border border-white/10" onClick={() => setV(-4)}>
      <h3 className="font-orbitron text-xs mb-4 text-yellow-400 uppercase">Flappy Droid</h3>
      <div className="relative bg-black h-80 w-full border border-white/10 overflow-hidden cursor-pointer">
        <div className="absolute w-6 h-6 bg-yellow-400 rounded-lg shadow-[0_0_15px_rgba(250,204,21,0.5)]" style={{ top: `${y}%`, left: '20%' }}></div>
        {pipes.map((p, i) => (
          <React.Fragment key={i}>
            <div className="absolute bg-white/10 w-8 border border-white/5" style={{ left: `${p.x}%`, top: 0, height: `${p.h}%` }}></div>
            <div className="absolute bg-white/10 w-8 border border-white/5" style={{ left: `${p.x}%`, top: `${p.h + 25}%`, bottom: 0 }}></div>
          </React.Fragment>
        ))}
        {over && <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md">
          <p className="text-red-500 font-orbitron mb-4">UPLINK LOST</p>
          <button onClick={() => { setY(50); setV(0); setPipes([]); setOver(false); setScore(0); }} className="bg-white text-black px-6 py-2 rounded-full font-bold">RETRY</button>
        </div>}
      </div>
      <div className="mt-4 font-orbitron text-xs text-gray-500 uppercase">Score: {score}</div>
      <button onClick={onQuit} className="mt-4 text-gray-700 uppercase text-[9px]">Exit Arcade</button>
    </div>
  );
};

const BreakoutGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [paddle, setPaddle] = useState(45);
  const [ball, setBall] = useState({ x: 50, y: 80, dx: 0.8, dy: -0.8 });
  const [bricks, setBricks] = useState(Array(15).fill(true));
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (over) return;
    const tick = setInterval(() => {
      setBall(b => {
        let nx = b.x + b.dx; let ny = b.y + b.dy;
        let ndx = b.dx; let ndy = b.dy;
        if (nx <= 0 || nx >= 100) ndx *= -1;
        if (ny <= 0) ndy *= -1;
        if (ny >= 95 && nx >= paddle && nx <= paddle + 15) ndy = -Math.abs(ndy) * 1.05;
        if (ny > 100) { setOver(true); return b; }
        
        const brickIndex = bricks.findIndex((alive, i) => {
          if (!alive) return false;
          const row = Math.floor(i / 5); const col = i % 5;
          const bx = col * 20; const by = row * 10;
          return nx > bx && nx < bx + 20 && ny > by && ny < by + 10;
        });
        if (brickIndex !== -1) {
          ndy *= -1;
          const nb = [...bricks]; nb[brickIndex] = false;
          setBricks(nb);
        }
        return { x: nx, y: ny, dx: ndx, dy: ndy };
      });
    }, 20);
    return () => clearInterval(tick);
  }, [paddle, bricks, over]);

  return (
    <div className="glass-panel p-6 text-center w-full max-w-sm border border-white/10">
      <h3 className="font-orbitron text-xs mb-4 text-red-500 uppercase">Brick Break</h3>
      <div className="relative bg-black h-80 w-full border border-white/10 overflow-hidden cursor-none" onMouseMove={e => {
        const rect = e.currentTarget.getBoundingClientRect();
        setPaddle(((e.clientX - rect.left) / rect.width) * 100 - 7.5);
      }}>
        {bricks.map((alive, i) => alive && (
          <div key={i} className="absolute bg-red-600/40 border border-white/5" style={{ left: `${(i % 5) * 20}%`, top: `${Math.floor(i / 5) * 10}%`, width: '19%', height: '9%' }}></div>
        ))}
        <div className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_10px_white]" style={{ left: `${ball.x}%`, top: `${ball.y}%` }}></div>
        <div className="absolute bottom-1 bg-white h-2 rounded-full" style={{ left: `${paddle}%`, width: '15%' }}></div>
        {over && <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md">
          <p className="text-red-500 font-orbitron mb-4">SYSTEM DECAY</p>
          <button onClick={() => { setBall({ x: 50, y: 80, dx: 0.8, dy: -0.8 }); setBricks(Array(15).fill(true)); setOver(false); }} className="bg-white text-black px-6 py-2 rounded-full font-bold">REBOOT</button>
        </div>}
      </div>
      <button onClick={onQuit} className="mt-6 text-gray-700 text-[10px] uppercase font-orbitron">Disconnect</button>
    </div>
  );
};

const TicTacGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isX, setIsX] = useState(true);
  const win = (s: any[]) => {
    const l = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    for(const [a,b,c] of l) if(s[a] && s[a]===s[b] && s[a]===s[c]) return s[a];
    return s.every(v => v) ? 'Draw' : null;
  };
  const winner = win(board);

  useEffect(() => {
    if (!isX && !winner) {
      setTimeout(() => {
        const free = board.map((v, i) => v === null ? i : null).filter(v => v !== null) as number[];
        if (free.length) {
          const next = [...board]; next[free[Math.floor(Math.random()*free.length)]] = 'O';
          setBoard(next); setIsX(true);
        }
      }, 500);
    }
  }, [isX, board, winner]);

  return (
    <div className="glass-panel p-8 text-center border border-white/10 shadow-2xl">
      <h3 className="font-orbitron text-xs mb-6 text-cyan-400 uppercase tracking-widest">Nexus Tic-Tac</h3>
      <div className="grid grid-cols-3 gap-3 w-64 h-64 mb-6 mx-auto">
        {board.map((v, i) => (
          <button key={i} onClick={() => { if(!v && isX && !winner) { const nb = [...board]; nb[i]='X'; setBoard(nb); setIsX(false); } }} 
                  className="bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center text-4xl font-bold transition-all hover:bg-white/10 shadow-inner">
            {v === 'X' ? <span className="text-cyan-400 drop-shadow-[0_0_10px_rgba(34,211,238,0.5)]">X</span> : v === 'O' ? <span className="text-red-400 drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]">O</span> : ''}
          </button>
        ))}
      </div>
      <div className="font-orbitron text-[10px] text-gray-500 uppercase tracking-widest">{winner ? `Protocol: ${winner}` : isX ? "User Authorization Required" : "Sam AI Processing"}</div>
      <button onClick={() => setBoard(Array(9).fill(null))} className="mt-6 bg-white text-black px-8 py-2 rounded-full font-bold text-xs uppercase transition-transform active:scale-95">Reset Matrix</button>
      <button onClick={onQuit} className="block mx-auto mt-4 text-[9px] text-gray-700 uppercase hover:text-white transition-colors">Abort Session</button>
    </div>
  );
};

const MemoryGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const icons = ['fa-bolt', 'fa-heart', 'fa-star', 'fa-gem', 'fa-rocket', 'fa-moon', 'fa-sun', 'fa-atom'];
  const [cards, setCards] = useState<{ id: number, icon: string, flipped: boolean, matched: boolean }[]>([]);
  const [flipped, setFlipped] = useState<number[]>([]);

  useEffect(() => {
    const deck = [...icons, ...icons].sort(() => Math.random() - 0.5).map((icon, id) => ({ id, icon, flipped: false, matched: false }));
    setCards(deck);
  }, []);

  const handleFlip = (id: number) => {
    if (flipped.length === 2 || cards[id].flipped || cards[id].matched) return;
    const nc = [...cards]; nc[id].flipped = true; setCards(nc);
    const nf = [...flipped, id]; setFlipped(nf);
    if (nf.length === 2) {
      if (cards[nf[0]].icon === cards[nf[1]].icon) {
        nc[nf[0]].matched = true; nc[nf[1]].matched = true; setCards(nc); setFlipped([]);
      } else {
        setTimeout(() => { nc[nf[0]].flipped = false; nc[nf[1]].flipped = false; setCards(nc); setFlipped([]); }, 800);
      }
    }
  };

  return (
    <div className="glass-panel p-8 text-center max-w-md w-full border border-white/10">
      <h3 className="font-orbitron text-xs mb-6 text-pink-400 uppercase tracking-widest">Neural Matrix</h3>
      <div className="grid grid-cols-4 gap-3">
        {cards.map((c, i) => (
          <div key={i} onClick={() => handleFlip(i)} className={`aspect-square rounded-2xl cursor-pointer flex items-center justify-center text-xl transition-all duration-300 ${c.flipped || c.matched ? 'bg-pink-600/30 text-white shadow-[0_0_15px_rgba(219,39,119,0.3)]' : 'bg-white/5 hover:bg-white/10 shadow-inner'}`}>
            {(c.flipped || c.matched) && <i className={`fa-solid ${c.icon}`}></i>}
          </div>
        ))}
      </div>
      <button onClick={onQuit} className="mt-8 text-gray-700 text-[10px] uppercase font-orbitron hover:text-white">Exit Module</button>
    </div>
  );
};

const ReactionGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [status, setStatus] = useState<'idle' | 'waiting' | 'ready' | 'result'>('idle');
  const [time, setTime] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const timer = useRef<number | null>(null);

  const start = () => {
    setStatus('waiting');
    timer.current = window.setTimeout(() => { setStatus('ready'); setTime(Date.now()); }, Math.random() * 3000 + 1000);
  };

  const click = () => {
    if (status === 'waiting') { if(timer.current) clearTimeout(timer.current); alert('TOO EARLY!'); start(); }
    else if (status === 'ready') {
      const diff = Date.now() - time;
      setTime(diff); setStatus('result');
      if (!best || diff < best) setBest(diff);
    }
  };

  return (
    <div className="glass-panel p-12 text-center w-full max-w-sm border border-white/10">
      <h3 className="font-orbitron text-xs mb-8 text-yellow-300 uppercase tracking-widest">Reflex Test</h3>
      <div onClick={status === 'idle' || status === 'result' ? start : click} className={`h-48 rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-200 ${status === 'ready' ? 'bg-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]' : 'bg-white/5'}`}>
        <span className="font-orbitron font-bold text-xl uppercase tracking-tighter">
          {status === 'idle' ? 'Start Test' : status === 'waiting' ? 'Wait for Green...' : status === 'ready' ? 'CLICK NOW!' : `${time}ms`}
        </span>
      </div>
      {best && <div className="mt-6 text-[10px] text-gray-500 font-mono uppercase tracking-widest">Personal Best: {best}ms</div>}
      <button onClick={onQuit} className="mt-8 text-gray-700 uppercase text-[9px] font-orbitron">Disconnect</button>
    </div>
  );
};

const CatchGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [basket, setBasket] = useState(50);
  const [items, setItems] = useState<{ id: number, x: number, y: number }[]>([]);
  const [score, setScore] = useState(0);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (over) return;
    const tick = setInterval(() => {
      setItems(curr => curr.map(i => ({ ...i, y: i.y + 2 })).filter(i => {
        if (i.y > 90 && i.x > basket - 10 && i.x < basket + 10) { setScore(s => s + 1); return false; }
        if (i.y > 100) { setOver(true); return false; }
        return true;
      }));
    }, 30);
    const spawn = setInterval(() => setItems(c => [...c, { id: Date.now(), x: Math.random() * 90, y: 0 }]), 1000);
    return () => { clearInterval(tick); clearInterval(spawn); };
  }, [basket, over]);

  return (
    <div className="glass-panel p-8 text-center max-w-sm w-full border border-white/10">
      <h3 className="font-orbitron text-xs mb-4 text-orange-400 uppercase">Drop Catch</h3>
      <div className="relative bg-black h-80 w-full border border-white/10 overflow-hidden cursor-none" onMouseMove={e => setBasket((e.nativeEvent.offsetX / e.currentTarget.offsetWidth) * 100)}>
        {items.map(i => <div key={i.id} className="absolute w-4 h-4 bg-orange-500 rounded-full" style={{ left: `${i.x}%`, top: `${i.y}%` }}></div>)}
        <div className="absolute bottom-2 w-16 h-4 bg-white rounded-full shadow-[0_0_10px_white]" style={{ left: `${basket}%`, transform: 'translateX(-50%)' }}></div>
        {over && <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md font-orbitron">
          <p className="text-red-500 mb-4">MISSED DATA</p>
          <button onClick={() => { setOver(false); setScore(0); setItems([]); }} className="bg-white text-black px-6 py-1 rounded-full text-xs font-bold">Retry</button>
        </div>}
      </div>
      <div className="mt-4 font-orbitron text-xs uppercase text-gray-500">Score: {score}</div>
      <button onClick={onQuit} className="mt-4 text-gray-700 text-[9px] uppercase">Back</button>
    </div>
  );
};

const MathGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [prob, setProb] = useState({ q: '2 + 2', a: 4 });
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);

  const gen = () => {
    const n1 = Math.floor(Math.random() * 20); const n2 = Math.floor(Math.random() * 20);
    const ops = ['+', '-', '*']; const op = ops[Math.floor(Math.random() * 3)];
    const q = `${n1} ${op} ${n2}`; setProb({ q, a: eval(q) }); setInput('');
  };
  useEffect(() => gen(), []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (parseInt(input) === prob.a) { setScore(s => s + 1); gen(); }
    else { alert('LOGIC FAILURE'); setScore(0); gen(); }
  };

  return (
    <div className="glass-panel p-10 text-center w-full max-w-xs border border-white/10 shadow-2xl">
      <h3 className="font-orbitron text-xs mb-8 text-blue-400 uppercase tracking-widest">Quick Logic</h3>
      <div className="text-3xl font-orbitron font-bold mb-6 text-white">{prob.q} = ?</div>
      <form onSubmit={submit}>
        <input autoFocus value={input} onChange={e => setInput(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 text-center text-xl mb-6 text-white outline-none focus:border-blue-500/50" />
        <button type="submit" className="w-full bg-blue-600 py-3 rounded-full font-bold uppercase tracking-widest text-xs">Verify</button>
      </form>
      <div className="mt-6 text-[10px] text-gray-600 font-orbitron">SOLUTIONS: {score}</div>
      <button onClick={onQuit} className="mt-6 text-gray-700 text-[9px] uppercase">Abort</button>
    </div>
  );
};

const DodgeGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [ship, setShip] = useState(50);
  const [debris, setDebris] = useState<{ id: number, x: number, y: number }[]>([]);
  const [over, setOver] = useState(false);

  useEffect(() => {
    if (over) return;
    const tick = setInterval(() => {
      setDebris(curr => curr.map(d => ({ ...d, y: d.y + 4 })).filter(d => {
        if (d.y > 80 && d.y < 90 && d.x > ship - 5 && d.x < ship + 5) { setOver(true); }
        return d.y < 100;
      }));
    }, 30);
    const spawn = setInterval(() => setDebris(c => [...c, { id: Date.now(), x: Math.random() * 100, y: 0 }]), 400);
    return () => { clearInterval(tick); clearInterval(spawn); };
  }, [ship, over]);

  return (
    <div className="glass-panel p-8 text-center max-w-sm w-full border border-white/10">
      <h3 className="font-orbitron text-xs mb-4 text-sky-400 uppercase">Space Dodge</h3>
      <div className="relative bg-[#020202] h-80 w-full border border-white/10 overflow-hidden cursor-none" onMouseMove={e => setShip((e.nativeEvent.offsetX / e.currentTarget.offsetWidth) * 100)}>
        <div className="absolute bottom-10 text-sky-400 text-xl" style={{ left: `${ship}%`, transform: 'translateX(-50%)' }}><i className="fa-solid fa-rocket drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]"></i></div>
        {debris.map(d => <div key={d.id} className="absolute w-2 h-6 bg-red-600/30 blur-[1px]" style={{ left: `${d.x}%`, top: `${d.y}%` }}></div>)}
        {over && <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center backdrop-blur-md">
          <p className="text-red-500 font-orbitron mb-4">HULL BREACH</p>
          <button onClick={() => { setDebris([]); setOver(false); }} className="bg-white text-black px-6 py-1 rounded-full text-xs font-bold">Restart</button>
        </div>}
      </div>
      <button onClick={onQuit} className="mt-4 text-gray-700 text-[9px] uppercase">Back</button>
    </div>
  );
};

const ClickerGame: React.FC<{ onQuit: () => void }> = ({ onQuit }) => {
  const [score, setScore] = useState(0);
  const [mult, setMult] = useState(1);
  const cost = Math.floor(10 * Math.pow(1.5, mult - 1));

  return (
    <div className="glass-panel p-12 text-center w-full max-w-xs border border-white/10">
      <h3 className="font-orbitron text-xs mb-10 text-emerald-400 uppercase tracking-widest">Hyper Clicker</h3>
      <div className="text-5xl font-black mb-10 text-white drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]">{score}</div>
      <button onClick={() => setScore(s => s + mult)} className="w-32 h-32 rounded-full bg-emerald-600/20 border-4 border-emerald-500/50 flex items-center justify-center text-4xl text-emerald-400 transition-all hover:scale-105 active:scale-95 shadow-xl mb-10 mx-auto group">
        <i className="fa-solid fa-hand-pointer group-active:scale-110 transition-transform"></i>
      </button>
      <button onClick={() => { if (score >= cost) { setScore(s => s - cost); setMult(m => m + 1); } }} className={`w-full py-3 rounded-2xl font-bold text-[10px] uppercase tracking-wider transition-all ${score >= cost ? 'bg-white text-black hover:bg-emerald-400 transition-colors' : 'bg-white/5 text-gray-600 grayscale'}`}>
        Upgrade Link (Cost: {cost})
      </button>
      <div className="mt-4 text-[9px] text-gray-500 uppercase tracking-widest">Efficiency: x{mult}</div>
      <button onClick={onQuit} className="mt-10 text-gray-700 text-[9px] uppercase">Abort</button>
    </div>
  );
};

export default GameCenter;
