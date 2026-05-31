import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const BG_IMAGE = 'https://media.base44.com/images/public/6a1b4616a7ebee39e4b55835/a6f071a86_generated_image.png';
const QUIZ_IMAGE = 'https://media.base44.com/images/public/6a1b4616a7ebee39e4b55835/48c4c046a_generated_image.png';
const TOWER_IMAGE = 'https://media.base44.com/images/public/6a1b4616a7ebee39e4b55835/bb4e321b8_generated_image.png';
const GEMINI_IMAGE = 'https://media.base44.com/images/public/6a1b4616a7ebee39e4b55835/a6f071a86_generated_image.png';

function QuestCard({ to, image, questLabel, title, subtitle, playLabel }) {
  return (
    <Link to={to} className="block group flex-1 min-w-0">
      <motion.div whileHover={{ scale: 1.02, y: -3 }} whileTap={{ scale: 0.98 }}
        className="relative overflow-hidden h-full"
        style={{ border: '3px solid #4ade80', boxShadow: '4px 4px 0px #14532d, 0 0 20px #4ade8033' }}>
        <div className="overflow-hidden relative" style={{ height: '160px' }}>
          <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 border-green-400" />
          <div className="absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 border-green-400" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 border-green-400" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 border-green-400" />
          <motion.div className="absolute top-3 right-3" animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <div className="px-2 py-1"
              style={{ background: '#4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#0d2b1a', boxShadow: '2px 2px 0px #14532d' }}>
              ▶ {playLabel}
            </div>
          </motion.div>
        </div>
        <div className="px-3 py-2.5" style={{ background: '#0d2b1a', borderTop: '2px solid #4ade80' }}>
          <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#4ade80', fontSize: '7px', letterSpacing: '0.1em' }}>{questLabel}</p>
          <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', fontSize: '8px', marginTop: '5px', lineHeight: 1.4 }}>{title}</p>
          <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#86efac', fontSize: '6px', marginTop: '4px', opacity: 0.7, lineHeight: 1.5 }}>{subtitle}</p>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden"
      style={{ backgroundImage: `url(${BG_IMAGE})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#0d2b1a' }}>
      <div className="absolute inset-0 bg-black/55 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)' }} />

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-2xl">

        {/* Title */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
          <motion.div animate={{ opacity: [0.7, 1, 0.7] }} transition={{ duration: 2, repeat: Infinity }}
            className="text-xs mb-3"
            style={{ fontFamily: "'Press Start 2P', monospace", color: '#4ade80', letterSpacing: '0.15em', textShadow: '0 0 10px #4ade80, 0 0 20px #16a34a' }}>
            ✦ SELECT YOUR QUEST ✦
          </motion.div>
          <h1 style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', textShadow: '3px 3px 0px #14532d, 0 0 30px #4ade8066', fontSize: 'clamp(1rem, 4vw, 1.75rem)', lineHeight: 1.4 }}>
            DUNGEON<br />ARCADE
          </h1>
        </motion.div>

        {/* Two quest cards side by side */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
          className="w-full flex flex-wrap gap-4 justify-center">
          <div className="flex-1 min-w-60 max-w-xs">
            <QuestCard
              to="/quiz"
              image={QUIZ_IMAGE}
              questLabel="QUEST I"
              title="MOCK INTERVIEW"
              subtitle="9 questions. Prove your CS knowledge."
              playLabel="START"
            />
          </div>
          <div className="flex-1 min-w-60 max-w-xs">
            <QuestCard
              to="/tower"
              image={TOWER_IMAGE}
              questLabel="QUEST II"
              title="DUNGEON SEEKER"
              subtitle="3 floors. Click items. Defeat the boss."
              playLabel="PLAY"
            />
          </div>
          <div className="flex-1 min-w-60 max-w-xs">
            <QuestCard
              to="/gemini"
              image={GEMINI_IMAGE}
              questLabel="QUEST III"
              title="ARIA ORACLE"
              subtitle="Ask the ancient AI oracle for wisdom."
              playLabel="CONSULT"
            />
          </div>
        </motion.div>

        {/* Footer */}
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.5 }} transition={{ delay: 0.8 }}
          style={{ fontFamily: "'Press Start 2P', monospace", color: '#4ade80', fontSize: '7px', letterSpacing: '0.1em' }}>
          © DUNGEON ARCADE · v0.1
        </motion.p>
      </div>
    </div>
  );
}
