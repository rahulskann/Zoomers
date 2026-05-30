import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, Skull } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BOSS } from '@/lib/towerData';

// Shared answer button
function AnswerBtn({ opt, index, selected, submitted, correctIdx, onSelect }) {
  let border = '#166534', bg = '#052e16', color = '#86efac';
  if (submitted) {
    if (index === correctIdx) { border = '#4ade80'; bg = '#14532d'; color = '#f0fdf4'; }
    else if (index === selected && selected !== correctIdx) { border = '#ef4444'; bg = '#3b0000'; color = '#fca5a5'; }
  } else if (selected === index) { border = '#4ade80'; bg = '#166634'; color = '#f0fdf4'; }
  return (
    <button disabled={submitted} onClick={() => onSelect(index)} className="w-full text-left px-4 py-2.5 transition-colors"
      style={{ border: `2px solid ${border}`, background: bg, color, fontFamily: 'Crimson Text, serif', fontSize: '14px', cursor: submitted ? 'default' : 'pointer' }}>
      <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '8px', marginRight: '10px', opacity: 0.6 }}>{String.fromCharCode(65 + index)}.</span>
      {opt}
    </button>
  );
}

function Feedback({ submitted, isCorrect, explanation }) {
  return (
    <AnimatePresence>
      {submitted && (
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
          className="mb-4 p-3 flex items-start gap-2"
          style={{ border: `2px solid ${isCorrect ? '#4ade80' : '#ef4444'}`, background: isCorrect ? '#052e16' : '#1a0000' }}>
          {isCorrect ? <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" /> : <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />}
          <p style={{ fontFamily: 'Crimson Text, serif', color: isCorrect ? '#86efac' : '#fca5a5', fontSize: '13px', lineHeight: 1.5 }}>
            {isCorrect ? `✓ Correct! ${explanation}` : `✗ Not quite. ${explanation}`}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── QuestionModal ──────────────────────────────────────────────────────────
export function QuestionModal({ item, onCorrect, onClose }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const qd = item.question_data;
  const isCorrect = selected === qd.answer;

  function handleSubmit() {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect) setTimeout(() => onCorrect(), 1800);
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && !submitted && onClose()}>
      <motion.div initial={{ scale: 0.85, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.85, y: 30 }}
        className="w-full max-w-md overflow-hidden"
        style={{ border: '4px solid #4ade80', boxShadow: '6px 6px 0px #052e16, 10px 10px 0px #000', background: '#0a1f0f' }}>
        <div className="p-4 border-b-2 border-green-700 flex items-center gap-3">
          <span className="text-3xl">{item.emoji}</span>
          <div>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#4ade80', fontSize: '8px' }}>ITEM FOUND</p>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', fontSize: '10px', marginTop: '4px' }}>{item.name}</p>
          </div>
        </div>
        <div className="p-5">
          <p style={{ fontFamily: 'Crimson Text, serif', color: '#bbf7d0', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' }}>{qd.question}</p>
          <div className="space-y-2 mb-5">
            {qd.options.map((opt, i) => (
              <AnswerBtn key={i} opt={opt} index={i} selected={selected} submitted={submitted} correctIdx={qd.answer} onSelect={setSelected} />
            ))}
          </div>
          <Feedback submitted={submitted} isCorrect={isCorrect} explanation={qd.explanation} />
          {!submitted ? (
            <button onClick={handleSubmit} disabled={selected === null} className="w-full py-3"
              style={{ background: selected !== null ? '#4ade80' : '#166534', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace",
                fontSize: '9px', opacity: selected === null ? 0.5 : 1, cursor: selected === null ? 'not-allowed' : 'pointer',
                boxShadow: selected !== null ? '3px 3px 0px #14532d' : 'none' }}>
              CONFIRM ANSWER
            </button>
          ) : !isCorrect && (
            <button onClick={() => { setSelected(null); setSubmitted(false); }} className="w-full py-3"
              style={{ background: '#1a3a1a', color: '#86efac', border: '2px solid #166534', fontFamily: "'Press Start 2P', monospace", fontSize: '9px', cursor: 'pointer' }}>
              TRY AGAIN
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── BossScreen ──────────────────────────────────────────────────────────────
export function BossScreen() {
  const [phase, setPhase] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [bossHp, setBossHp] = useState(3);

  const currentQ = BOSS.questions[qIndex];
  const isCorrect = selected === currentQ?.answer;

  function handleSubmit() {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect) {
      const newHp = bossHp - 1;
      setBossHp(newHp);
      setTimeout(() => {
        if (newHp <= 0) { setPhase(2); }
        else { setQIndex(qIndex + 1); setSelected(null); setSubmitted(false); }
      }, 2000);
    }
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative w-full h-full">
      <div className="absolute inset-0">
        <img src={BOSS.image} alt="Boss" className="w-full h-full object-cover" style={{ imageRendering: 'auto' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/50 pointer-events-none" />
        <div className="absolute inset-0 pointer-events-none opacity-5"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.5) 3px, rgba(0,0,0,0.5) 4px)' }} />
      </div>

      {/* Intro */}
      {phase === 0 && (
        <motion.div className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
          <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 2, repeat: Infinity }} className="text-6xl mb-4">{BOSS.emoji}</motion.div>
          <div className="max-w-sm" style={{ background: 'rgba(10,31,15,0.97)', border: '4px solid #ef4444', boxShadow: '6px 6px 0px #450a0a, 10px 10px 0px #000', padding: '24px' }}>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#ef4444', fontSize: '8px', marginBottom: '8px' }}>FINAL BOSS</p>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', fontSize: '12px', marginBottom: '12px' }}>{BOSS.name}</p>
            <p style={{ fontFamily: 'Crimson Text, serif', color: '#bbf7d0', fontSize: '14px', lineHeight: 1.6, marginBottom: '20px' }}>{BOSS.description}</p>
            <button onClick={() => setPhase(1)} className="w-full py-3"
              style={{ background: '#ef4444', color: '#fff', fontFamily: "'Press Start 2P', monospace", fontSize: '9px', boxShadow: '3px 3px 0px #7f1d1d', cursor: 'pointer' }}>
              FACE THE DRAGON
            </button>
          </div>
        </motion.div>
      )}

      {/* Battle */}
      {phase === 1 && (
        <div className="absolute inset-0 flex flex-col items-end justify-center z-10 p-6 pr-8">
          <div className="w-full max-w-sm">
            <div className="mb-4 flex items-center gap-2">
              <Skull className="w-4 h-4 text-red-400" />
              <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#ef4444' }}>{BOSS.name.toUpperCase()}</span>
              <div className="flex gap-1 ml-auto">
                {[0,1,2].map(i => (
                  <motion.div key={i} animate={i >= bossHp ? { scale: [1,1.3,0], opacity: 0 } : {}}
                    className="w-5 h-5 flex items-center justify-center text-xs"
                    style={{ border: '2px solid #ef4444', background: i < bossHp ? '#7f1d1d' : 'transparent' }}>
                    {i < bossHp ? '♥' : ''}
                  </motion.div>
                ))}
              </div>
            </div>
            <div style={{ background: 'rgba(10,31,15,0.97)', border: '4px solid #4ade80', boxShadow: '6px 6px 0px #052e16, 10px 10px 0px #000', padding: '20px' }}>
              <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#fbbf24', fontSize: '7px', marginBottom: '10px' }}>
                CHALLENGE {qIndex + 1} OF {BOSS.questions.length}
              </p>
              <p style={{ fontFamily: 'Crimson Text, serif', color: '#f0fdf4', fontSize: '15px', lineHeight: 1.6, marginBottom: '16px' }}>{currentQ.question}</p>
              <div className="space-y-2 mb-4">
                {currentQ.options.map((opt, i) => (
                  <AnswerBtn key={i} opt={opt} index={i} selected={selected} submitted={submitted} correctIdx={currentQ.answer} onSelect={setSelected} />
                ))}
              </div>
              <Feedback submitted={submitted} isCorrect={isCorrect} explanation={currentQ.explanation} />
              {!submitted ? (
                <button onClick={handleSubmit} disabled={selected === null} className="w-full py-2.5"
                  style={{ background: selected !== null ? '#4ade80' : '#166534', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace",
                    fontSize: '8px', opacity: selected === null ? 0.5 : 1, cursor: selected === null ? 'not-allowed' : 'pointer',
                    boxShadow: selected !== null ? '3px 3px 0px #14532d' : 'none' }}>
                  STRIKE THE DRAGON
                </button>
              ) : !isCorrect && (
                <button onClick={() => { setSelected(null); setSubmitted(false); }} className="w-full py-2.5"
                  style={{ background: '#1a3a1a', color: '#86efac', border: '2px solid #166634', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', cursor: 'pointer' }}>
                  TRY AGAIN
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Victory */}
      {phase === 2 && (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
          className="absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center">
          <motion.div animate={{ rotate: [0,-10,10,-10,0] }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 2 }} className="text-6xl mb-4">🏆</motion.div>
          <div className="max-w-sm" style={{ background: 'rgba(10,31,15,0.97)', border: '4px solid #fbbf24', boxShadow: '6px 6px 0px #78350f, 10px 10px 0px #000', padding: '24px' }}>
            <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#fbbf24', fontSize: '10px', marginBottom: '8px' }}>TOWER CLEARED!</p>
            <p style={{ fontFamily: 'Crimson Text, serif', color: '#bbf7d0', fontSize: '15px', lineHeight: 1.6, marginBottom: '20px' }}>
              You have defeated Ignarath the Eternal and claimed the tower! Your wisdom and bravery are legend.
            </p>
            <div className="flex gap-3">
              <Link to="/" className="flex-1">
                <button className="w-full py-2.5" style={{ background: '#0d2b1a', color: '#4ade80', border: '2px solid #4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', cursor: 'pointer' }}>HOME</button>
              </Link>
              <button onClick={() => window.location.reload()} className="flex-1 py-2.5"
                style={{ background: '#fbbf24', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', boxShadow: '3px 3px 0px #92400e', cursor: 'pointer' }}>
                PLAY AGAIN
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}