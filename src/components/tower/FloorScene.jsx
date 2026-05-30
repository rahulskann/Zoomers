import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, ChevronUp } from 'lucide-react';

// ── FloorView ──────────────────────────────────────────────────────────────
export function FloorView({ floor, onItemClick }) {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <AnimatePresence mode="wait">
      <motion.div key={floor.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.5 }} className="relative w-full h-full">
        <div className="absolute inset-0 overflow-hidden">
          <img src={floor.image} alt={floor.name} className="w-full h-full object-cover" style={{ imageRendering: 'auto' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 pointer-events-none" />
          <div className="absolute inset-0 pointer-events-none opacity-5"
            style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.5) 3px, rgba(0,0,0,0.5) 4px)' }} />
        </div>

        {/* Floor title */}
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 text-center">
          <div className="px-5 py-2.5"
            style={{ background: 'rgba(13,43,26,0.92)', border: '4px solid #4ade80', boxShadow: '4px 4px 0px #052e16, 8px 8px 0px #000' }}>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#4ade80', fontSize: '7px', letterSpacing: '0.15em' }}>
              TOWER FLOOR {floor.number}
            </p>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', fontSize: '10px', marginTop: '5px' }}>
              {floor.name.toUpperCase()}
            </p>
            <p style={{ fontFamily: 'Crimson Text, serif', color: '#86efac', fontSize: '12px', fontStyle: 'italic', marginTop: '3px' }}>
              {floor.description}
            </p>
          </div>
        </div>

        {/* Clickable items */}
        {floor.items.map((item) => (
          <motion.div key={item.id} className="absolute cursor-pointer"
            style={{ left: `${item.x}%`, top: `${item.y}%`, width: `${item.w}%`, height: `${item.h}%` }}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => !item.completed && onItemClick(item)}>
            {!item.completed && (
              <motion.div className="absolute inset-0 rounded-full blur-md"
                style={{ background: 'rgba(74, 222, 128, 0.25)' }}
                animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.9, 1.2, 0.9] }}
                transition={{ duration: 2.2, repeat: Infinity }} />
            )}
            {item.completed && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute inset-0 flex items-center justify-center">
                <div className="w-7 h-7 flex items-center justify-center text-sm"
                  style={{ background: '#14532d', border: '2px solid #4ade80' }}>✓</div>
              </motion.div>
            )}
            {!item.completed && (
              <div className="absolute inset-0 transition-all duration-200"
                style={{ border: hoveredId === item.id ? '2px solid #4ade80' : '2px solid transparent',
                  background: hoveredId === item.id ? 'rgba(74,222,128,0.08)' : 'transparent' }} />
            )}
            <AnimatePresence>
              {hoveredId === item.id && !item.completed && (
                <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                  className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap z-20">
                  <div className="px-3 py-1.5" style={{ background: 'rgba(13,43,26,0.95)', border: '1px solid #4ade80' }}>
                    <p style={{ fontFamily: 'Crimson Text, serif', color: '#86efac', fontSize: '12px', fontStyle: 'italic' }}>
                      {item.hint}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}

// ── FloorProgress ──────────────────────────────────────────────────────────
export function FloorProgress({ floorNumber, items, onClimb, canClimb }) {
  const completed = items.filter(i => i.completed).length;
  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-4 px-5 py-3"
      style={{ background: '#0a1f0f', border: '4px solid #4ade80', boxShadow: '4px 4px 0px #052e16, 8px 8px 0px #000' }}>
      <div className="flex items-center gap-2">
        <Flame className="w-4 h-4 text-amber-400" />
        <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '8px', color: '#4ade80' }}>
          FLOOR {floorNumber}
        </span>
      </div>
      <div className="w-px h-6 bg-green-800" />
      <div className="flex items-center gap-2">
        {items.map((item) => (
          <motion.div key={item.id} className="w-8 h-8 flex items-center justify-center text-sm"
            animate={item.completed ? { scale: [1, 1.3, 1] } : {}}
            style={{ border: `2px solid ${item.completed ? '#4ade80' : '#166534'}`,
              background: item.completed ? '#14532d' : '#052e16',
              filter: item.completed ? 'none' : 'grayscale(0.5)' }} title={item.name}>
            {item.completed ? item.emoji : '❓'}
          </motion.div>
        ))}
      </div>
      <div className="w-px h-6 bg-green-800" />
      <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#86efac' }}>
        {completed}/{items.length}
      </span>
      {canClimb && (
        <motion.button onClick={onClimb} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-4 py-2 ml-2"
          style={{ background: '#4ade80', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace",
            fontSize: '8px', boxShadow: '3px 3px 0px #14532d', cursor: 'pointer' }}>
          <ChevronUp className="w-3.5 h-3.5" />CLIMB UP
        </motion.button>
      )}
    </div>
  );
}