import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Gemini() {
  const [messages, setMessages] = useState([
    { type: 'ai', text: 'Greetings, traveler. I am ARIA, an ancient AI oracle. Ask me anything about coding, computer science, or your quest ahead.' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput('');
    setMessages((prev) => [...prev, { type: 'user', text: userMessage }]);
    setLoading(true);

    try {
      const res = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userMessage }),
      });

      const data = await res.json();
      if (data.error) {
        setMessages((prev) => [
          ...prev,
          { type: 'ai', text: `⚠️ Oracle Error: ${data.error}` }
        ]);
      } else {
        setMessages((prev) => [...prev, { type: 'ai', text: data.answer }]);
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { type: 'ai', text: `⚠️ Connection failed: ${err.message}` }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col p-6 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
      }}
    >
      {/* Animated background grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(74,222,128,0.2) 2px, rgba(74,222,128,0.2) 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(74,222,128,0.2) 2px, rgba(74,222,128,0.2) 4px)',
        }}
      />

      <div className="relative z-10 flex flex-col h-full max-w-2xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 text-center border-b border-green-500/30 pb-4"
        >
          <div
            className="text-xs mb-2 animate-pulse"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              color: '#4ade80',
              letterSpacing: '0.15em',
              textShadow: '0 0 10px #4ade80',
            }}
          >
            ◆ ARIA ORACLE ◆
          </div>
          <h1
            style={{
              fontFamily: "'Press Start 2P', monospace",
              color: '#f0fdf4',
              fontSize: 'clamp(1rem, 3vw, 1.5rem)',
              textShadow: '2px 2px 0px #0d2b1a, 0 0 20px #4ade8066',
            }}
          >
            ASK THE ORACLE
          </h1>
          <Link to="/" className="text-xs text-green-400 hover:text-green-300 mt-2 inline-block">
            ← Return to Dungeon
          </Link>
        </motion.div>

        {/* Chat messages container */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 overflow-y-auto mb-4 space-y-4 pr-2"
          style={{
            scrollbarWidth: 'thin',
            scrollbarColor: '#4ade80 #0d2b1a',
          }}
        >
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: msg.type === 'user' ? 20 : -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg border-2 ${
                  msg.type === 'user'
                    ? 'bg-green-900/30 border-green-500 text-green-100'
                    : 'bg-slate-900/50 border-green-400/50 text-green-100'
                }`}
                style={{
                  fontFamily: "'Courier New', monospace",
                  fontSize: '0.875rem',
                  lineHeight: '1.5',
                }}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}
          {loading && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex justify-start"
            >
              <div className="bg-slate-900/50 border-2 border-green-400/50 px-4 py-3 rounded-lg">
                <motion.div
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  style={{
                    fontFamily: "'Courier New', monospace",
                    color: '#4ade80',
                    fontSize: '0.875rem',
                  }}
                >
                  ▌ Oracle is consulting the ancient knowledge...
                </motion.div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </motion.div>

        {/* Input form */}
        <form onSubmit={handleSendMessage} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a question..."
            disabled={loading}
            className="flex-1 px-4 py-3 bg-slate-900/70 border-2 border-green-500/50 text-green-100 placeholder-green-700 focus:outline-none focus:border-green-400 rounded-lg"
            style={{
              fontFamily: "'Courier New', monospace",
            }}
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3 bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed text-black font-bold rounded-lg transition-colors"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '0.75rem',
              boxShadow: '3px 3px 0px rgba(0,0,0,0.3)',
            }}
          >
            {loading ? '...' : 'SEND'}
          </button>
        </form>
      </div>
    </div>
  );
}
