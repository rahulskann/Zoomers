import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, RotateCcw, CheckCircle2, XCircle } from 'lucide-react';

const BG_IMAGE = 'https://media.base44.com/images/public/6a1b4616a7ebee39e4b55835/a6f071a86_generated_image.png';

const QUESTIONS = [
  {
    id: 1, difficulty: 'EASY', topic: 'Memory',
    question: 'What is the primary difference between RAM and a hard drive (or SSD)?',
    options: [
      'RAM is permanent; hard drives are temporary',
      'RAM is fast temporary memory used while programs run; storage is slow but permanent',
      'RAM stores the operating system; hard drives store user files only',
      'They are functionally identical but differ in physical size',
    ],
    answer: 1,
    explanation: 'RAM holds data the CPU actively uses — fast but volatile. Storage is persistent but much slower. When you launch a program, the OS loads it from storage into RAM.',
  },
  {
    id: 2, difficulty: 'EASY', topic: 'Systems',
    question: 'Which of the following best describes the role of an operating system?',
    options: [
      'It is a browser that manages internet connections',
      'It translates high-level code directly into assembly',
      'It manages hardware resources and provides a consistent interface for applications',
      'It is responsible only for displaying the user interface',
    ],
    answer: 2,
    explanation: 'An OS sits between hardware and applications. It manages CPU time, memory, and I/O, and exposes abstractions like file systems and system calls so apps don\'t need hardware-specific code.',
  },
  {
    id: 3, difficulty: 'EASY', topic: 'Languages',
    question: 'What is the key difference between a compiled language and an interpreted language?',
    options: [
      'Compiled languages are always faster to write; interpreted languages are always faster to run',
      'Compiled languages produce a standalone binary before execution; interpreted languages execute source line-by-line at runtime',
      'Compiled languages cannot handle errors; interpreted languages can',
      'There is no meaningful difference in modern systems',
    ],
    answer: 1,
    explanation: 'Compiled languages (C, Rust) translate all source code to machine code before running. Interpreted languages (Python) read and run code at runtime via an interpreter.',
  },
  {
    id: 4, difficulty: 'MID', topic: 'Concurrency',
    question: 'What is the main advantage of using threads over processes for concurrency?',
    options: [
      'Threads have completely isolated memory, preventing all data races',
      'Threads are heavier weight but more secure than processes',
      'Threads share memory within a process, making communication faster and creation cheaper',
      'Threads are the only way to use multiple CPU cores',
    ],
    answer: 2,
    explanation: 'Threads share the same memory space so inter-thread communication is cheap and creation overhead is low. The tradeoff: shared memory makes race conditions harder to catch.',
  },
  {
    id: 5, difficulty: 'MID', topic: 'Data Structures',
    question: 'What is the average-case time complexity of a lookup in a well-implemented hash table?',
    options: ['O(log n)', 'O(n)', 'O(1)', 'O(n log n)'],
    answer: 2,
    explanation: 'A hash function maps the key directly to a bucket index — O(1) on average. Worst-case is O(n) when many keys collide.',
  },
  {
    id: 6, difficulty: 'MID', topic: 'Distributed Systems',
    question: 'According to the CAP theorem, a distributed system experiencing a network partition must choose between:',
    options: [
      'Speed and security',
      'Consistency and availability',
      'Replication and sharding',
      'Latency and throughput',
    ],
    answer: 1,
    explanation: 'CAP: you must choose Consistency or Availability during a partition. PostgreSQL clusters favor C; Cassandra/DynamoDB favor A.',
  },
  {
    id: 7, difficulty: 'HARD', topic: 'Networking',
    question: 'When you type a URL and press Enter, which is the correct order of early steps?',
    options: [
      'TCP handshake → DNS resolution → HTTP request → TLS handshake',
      'DNS resolution → TCP handshake → TLS handshake → HTTP request',
      'HTTP request → DNS resolution → TCP handshake → TLS handshake',
      'TLS handshake → DNS resolution → TCP handshake → HTTP request',
    ],
    answer: 1,
    explanation: 'First DNS resolves the domain to an IP. Then TCP connects (3-way handshake). For HTTPS, TLS negotiates next. Only then is the HTTP GET sent.',
  },
  {
    id: 8, difficulty: 'HARD', topic: 'Computer Architecture',
    question: 'What problem does cache coherence solve in a multi-core CPU system?',
    options: [
      'It ensures the L1 cache is always larger than L2',
      'It prevents different CPU cores from holding inconsistent copies of the same memory location',
      'It compresses data so more fits in cache',
      'It schedules which process gets CPU time next',
    ],
    answer: 1,
    explanation: 'Without coherence, core A could write a value while core B still reads the old cached copy. Protocols like MESI track cache line state across cores.',
  },
  {
    id: 9, difficulty: 'HARD', topic: 'Distributed Systems',
    question: 'In the Raft consensus algorithm, when is a log entry considered committed?',
    options: [
      'As soon as the leader writes it to its own log',
      'When the entry is persisted to disk on the leader',
      'When a majority (quorum) of nodes have acknowledged the entry',
      'When all nodes in the cluster have acknowledged the entry',
    ],
    answer: 2,
    explanation: 'Raft requires only a majority to commit — not all nodes. This allows progress even if some nodes are slow or down.',
  },
];

const DIFFICULTY_COLOR = { EASY: '#4ade80', MID: '#fbbf24', HARD: '#ef4444' };
const DIFFICULTY_BG = { EASY: '#052e16', MID: '#422006', HARD: '#450a0a' };

function AnswerBtn({ opt, index, selected, submitted, correctIdx, onSelect }) {
  let border = '#166534', bg = '#052e16', color = '#86efac';
  if (submitted) {
    if (index === correctIdx) { border = '#4ade80'; bg = '#14532d'; color = '#f0fdf4'; }
    else if (index === selected && selected !== correctIdx) { border = '#ef4444'; bg = '#3b0000'; color = '#fca5a5'; }
  } else if (selected === index) { border = '#4ade80'; bg = '#166634'; color = '#f0fdf4'; }
  return (
    <button disabled={submitted} onClick={() => onSelect(index)}
      className="w-full text-left px-4 py-3 transition-colors"
      style={{ border: `2px solid ${border}`, background: bg, color, fontFamily: 'Crimson Text, serif', fontSize: '15px', cursor: submitted ? 'default' : 'pointer', lineHeight: 1.4 }}>
      <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '8px', marginRight: '10px', opacity: 0.6 }}>
        {String.fromCharCode(65 + index)}.
      </span>
      {opt}
    </button>
  );
}

export default function Quiz() {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [answers, setAnswers] = useState([]);

  const q = QUESTIONS[qIndex];
  const isCorrect = selected === q?.answer;
  const progress = ((qIndex) / QUESTIONS.length) * 100;

  function handleSubmit() {
    if (selected === null) return;
    setSubmitted(true);
    const correct = selected === q.answer;
    if (correct) setScore(s => s + 1);
    setAnswers(prev => [...prev, { correct, topic: q.topic, difficulty: q.difficulty }]);
  }

  function handleNext() {
    if (qIndex >= QUESTIONS.length - 1) {
      setDone(true);
    } else {
      setQIndex(i => i + 1);
      setSelected(null);
      setSubmitted(false);
    }
  }

  function handleRestart() {
    setQIndex(0); setSelected(null); setSubmitted(false);
    setScore(0); setDone(false); setAnswers([]);
  }

  const grade = score >= 8 ? { label: 'HIRED', color: '#4ade80', bg: '#052e16', border: '#4ade80' }
    : score >= 6 ? { label: 'STRONG', color: '#fbbf24', bg: '#422006', border: '#fbbf24' }
    : score >= 4 ? { label: 'NEEDS WORK', color: '#f97316', bg: '#431407', border: '#f97316' }
    : { label: 'KEEP STUDYING', color: '#ef4444', bg: '#450a0a', border: '#ef4444' };

  return (
    <div className="min-h-screen flex flex-col"
      style={{ backgroundImage: `url(${BG_IMAGE})`, backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#0d2b1a' }}>
      <div className="absolute inset-0 bg-black/70 pointer-events-none" />
      <div className="absolute inset-0 pointer-events-none opacity-10"
        style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.4) 2px, rgba(0,0,0,0.4) 4px)' }} />

      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between p-3" style={{ borderBottom: '1px solid #166534' }}>
        <Link to="/">
          <button className="flex items-center gap-1.5 px-3 py-1.5 hover:opacity-80"
            style={{ color: '#4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', border: '1px solid #166534', background: 'transparent', cursor: 'pointer' }}>
            <Home className="w-3 h-3 mr-1" />HOME
          </button>
        </Link>
        {!done && (
          <div style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#4ade80' }}>
            Q{qIndex + 1} / {QUESTIONS.length}
          </div>
        )}
        <button onClick={handleRestart} className="flex items-center gap-1.5 px-3 py-1.5 hover:opacity-80"
          style={{ color: '#4ade80', fontFamily: "'Press Start 2P', monospace", fontSize: '8px', border: '1px solid #166534', background: 'transparent', cursor: 'pointer' }}>
          <RotateCcw className="w-3 h-3 mr-1" />RESTART
        </button>
      </div>

      {/* Progress bar */}
      {!done && (
        <div className="relative z-10 w-full h-1" style={{ background: '#052e16' }}>
          <motion.div className="h-full" style={{ background: '#4ade80' }}
            animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} />
        </div>
      )}

      <div className="relative z-10 flex-1 flex items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={qIndex} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }}
              className="w-full max-w-lg"
              style={{ border: '4px solid #4ade80', boxShadow: '6px 6px 0px #052e16, 10px 10px 0px #000', background: '#0a1f0f' }}>

              {/* Question header */}
              <div className="p-4 flex items-center gap-3" style={{ borderBottom: '2px solid #166534' }}>
                <div style={{ background: DIFFICULTY_BG[q.difficulty], border: `2px solid ${DIFFICULTY_COLOR[q.difficulty]}`, padding: '4px 8px' }}>
                  <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: DIFFICULTY_COLOR[q.difficulty] }}>
                    {q.difficulty}
                  </span>
                </div>
                <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#86efac', opacity: 0.7 }}>
                  {q.topic.toUpperCase()}
                </span>
                <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: '#4ade80', marginLeft: 'auto' }}>
                  SCORE {score}
                </span>
              </div>

              {/* Question body */}
              <div className="p-5">
                <p style={{ fontFamily: 'Crimson Text, serif', color: '#bbf7d0', fontSize: '17px', lineHeight: 1.6, marginBottom: '20px' }}>
                  {q.question}
                </p>
                <div className="space-y-2 mb-5">
                  {q.options.map((opt, i) => (
                    <AnswerBtn key={i} opt={opt} index={i} selected={selected}
                      submitted={submitted} correctIdx={q.answer} onSelect={setSelected} />
                  ))}
                </div>

                {/* Feedback */}
                <AnimatePresence>
                  {submitted && (
                    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-3 flex items-start gap-2"
                      style={{ border: `2px solid ${isCorrect ? '#4ade80' : '#ef4444'}`, background: isCorrect ? '#052e16' : '#1a0000' }}>
                      {isCorrect
                        ? <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
                        : <XCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />}
                      <p style={{ fontFamily: 'Crimson Text, serif', color: isCorrect ? '#86efac' : '#fca5a5', fontSize: '13px', lineHeight: 1.5 }}>
                        {isCorrect ? `✓ Correct! ` : `✗ Not quite. `}{q.explanation}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {!submitted ? (
                  <button onClick={handleSubmit} disabled={selected === null} className="w-full py-3"
                    style={{ background: selected !== null ? '#4ade80' : '#166534', color: '#0d2b1a',
                      fontFamily: "'Press Start 2P', monospace", fontSize: '9px',
                      opacity: selected === null ? 0.5 : 1, cursor: selected === null ? 'not-allowed' : 'pointer',
                      boxShadow: selected !== null ? '3px 3px 0px #14532d' : 'none' }}>
                    CONFIRM ANSWER
                  </button>
                ) : (
                  <button onClick={handleNext} className="w-full py-3"
                    style={{ background: '#4ade80', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace",
                      fontSize: '9px', boxShadow: '3px 3px 0px #14532d', cursor: 'pointer' }}>
                    {qIndex >= QUESTIONS.length - 1 ? 'SEE RESULTS →' : 'NEXT QUESTION →'}
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            /* Results screen */
            <motion.div key="results" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-lg"
              style={{ border: `4px solid ${grade.border}`, boxShadow: `6px 6px 0px ${grade.bg}, 10px 10px 0px #000`, background: '#0a1f0f' }}>

              <div className="p-5 text-center" style={{ borderBottom: '2px solid #166534' }}>
                <motion.div animate={{ rotate: [0, -10, 10, -10, 0] }} transition={{ duration: 1, repeat: Infinity, repeatDelay: 3 }}
                  className="text-5xl mb-3">{score >= 7 ? '🏆' : score >= 4 ? '⚔️' : '📖'}</motion.div>
                <p style={{ fontFamily: "'Press Start 2P', monospace", color: grade.color, fontSize: '14px', marginBottom: '6px' }}>
                  {grade.label}
                </p>
                <p style={{ fontFamily: "'Press Start 2P', monospace", color: '#f0fdf4', fontSize: '10px' }}>
                  {score} / {QUESTIONS.length} correct
                </p>
              </div>

              <div className="p-5">
                {/* Per-question breakdown */}
                <div className="space-y-1.5 mb-5">
                  {answers.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 px-3 py-2"
                      style={{ border: `1px solid ${a.correct ? '#166534' : '#3b0000'}`, background: a.correct ? '#052e16' : '#1a0000' }}>
                      {a.correct
                        ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400 shrink-0" />
                        : <XCircle className="w-3.5 h-3.5 text-red-400 shrink-0" />}
                      <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '7px', color: DIFFICULTY_COLOR[a.difficulty] }}>
                        {a.difficulty}
                      </span>
                      <span style={{ fontFamily: 'Crimson Text, serif', color: '#86efac', fontSize: '13px' }}>
                        Q{i + 1} — {a.topic}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link to="/" className="flex-1">
                    <button className="w-full py-2.5"
                      style={{ background: '#0d2b1a', color: '#4ade80', border: '2px solid #4ade80',
                        fontFamily: "'Press Start 2P', monospace", fontSize: '8px', cursor: 'pointer' }}>
                      HOME
                    </button>
                  </Link>
                  <button onClick={handleRestart} className="flex-1 py-2.5"
                    style={{ background: '#4ade80', color: '#0d2b1a', fontFamily: "'Press Start 2P', monospace",
                      fontSize: '8px', boxShadow: '3px 3px 0px #14532d', cursor: 'pointer' }}>
                    TRY AGAIN
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
