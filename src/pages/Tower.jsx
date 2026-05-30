import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { TOWER_FLOORS } from '@/lib/towerData';
import { FloorView, FloorProgress } from '@/components/tower/FloorScene';
import { QuestionModal, BossScreen } from '@/components/tower/BattleOverlay';
import { Home, RotateCcw } from 'lucide-react';

function initFloors() {
  return TOWER_FLOORS.map(f => ({
    ...f,
    items: f.items.map(i => ({
      ...i,
      completed: false,
      question_data: { question: i.question, options: i.options, answer: i.answer, explanation: i.explanation },
    })),
  }));
}

export default function Tower() {
  const [floors, setFloors] = useState(initFloors);
  const [floorIndex, setFloorIndex] = useState(0);
  const [activeItem, setActiveItem] = useState(null);
  const [onRoof, setOnRoof] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const currentFloor = floors[floorIndex];
  const allComplete = currentFloor?.items.every(i => i.completed);

  function handleCorrect() {
    setFloors(prev => prev.map((f, fi) =>
      fi !== floorIndex ? f : { ...f, items: f.items.map(i => i.id === activeItem.id ? { ...i, completed: true } : i) }
    ));
    setActiveItem(null);
  }

  function handleClimb() {
    setTransitioning(true);
    setTimeout(() => {
      if (floorIndex >= floors.length - 1) setOnRoof(true);
      else setFloorIndex(floorIndex + 1);
      setTransitioning(false);
    }, 400);
  }

  function handleRestart() {
    setFloors(initFloors());
    setFloorIndex(0);
    setOnRoof(false);
    setActiveItem(null);
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: '#070f09' }}>
      {/* Top bar */}
      <div className="flex items-center justify-between p-3 z-20 relative" style={{ borderBottom: '1px solid #166534' }}>
        <Link to="/">
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:opacity-80"
            style={{ color: '#4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', border: '1px solid #166534', background: 'transparent', cursor: 'pointer' }}>
            <Home className="w-3 h-3 mr-1" />HOME
          </button>
        </Link>
        <div className="flex items-center gap-2">
          {!onRoof && floors.map((_, i) => (
            <div key={i} className="w-2.5 h-2.5"
              style={{ background: i === floorIndex ? '#4ade80' : i < floorIndex ? '#166534' : '#0d2b1a', border: '1px solid #166534' }} />
          ))}
          {onRoof && <div className="w-2.5 h-2.5" style={{ background: '#ef4444', border: '1px solid #ef4444' }} />}
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#4ade80', marginLeft: '4px' }}>
            {onRoof ? 'ROOFTOP' : `F${floorIndex + 1}/3`}
          </span>
        </div>
        <button onClick={handleRestart} className="flex items-center gap-1.5 px-3 py-1.5 hover:opacity-80"
          style={{ color: '#4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', border: '1px solid #166534', background: 'transparent', cursor: 'pointer' }}>
          <RotateCcw className="w-3 h-3 mr-1" />RESTART
        </button>
      </div>

      {/* Game area */}
      <div className="flex-1 flex items-center justify-center p-3 pb-20">
        <div className="relative w-full max-w-4xl aspect-video"
          style={{ border: '4px solid #4ade80', boxShadow: '6px 6px 0px #052e16, 12px 12px 0px #000, 0 0 60px rgba(74,222,128,0.15)' }}>
          {onRoof ? <BossScreen /> : <FloorView floor={currentFloor} onItemClick={setActiveItem} />}
        </div>
      </div>

      {!onRoof && !transitioning && (
        <FloorProgress floorNumber={floorIndex + 1} items={currentFloor.items} canClimb={allComplete} onClimb={handleClimb} />
      )}

      <AnimatePresence>
        {activeItem && (
          <QuestionModal item={activeItem} onCorrect={handleCorrect} onClose={() => setActiveItem(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}