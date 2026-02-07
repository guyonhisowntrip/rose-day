import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Rose from './components/Rose';
import MessageCard from './components/MessageCard';
import GeminiPoemGenerator from './components/GeminiPoemGenerator';
import { ROSE_MESSAGES } from './constants';
import { Heart } from 'lucide-react';

const App: React.FC = () => {
  const [activePetalId, setActivePetalId] = useState<number | null>(null);

  const handlePetalClick = (id: number) => {
    setActivePetalId(id);
  };

  const handleCloseMessage = () => {
    setActivePetalId(null);
  };

  const activeMessage = ROSE_MESSAGES.find(m => m.id === activePetalId);

  return (
    <div className="min-h-screen pb-12 overflow-x-hidden relative">
      {/* Decorative floating hearts background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-rose-200/40"
            initial={{ 
              y: '100vh', 
              x: Math.random() * window.innerWidth 
            }}
            animate={{ 
              y: '-10vh',
              x: Math.random() * window.innerWidth
            }}
            transition={{ 
              duration: 10 + Math.random() * 10, 
              repeat: Infinity,
              ease: "linear",
              delay: Math.random() * 10
            }}
          >
            <Heart size={30 + Math.random() * 50} fill="currentColor" />
          </motion.div>
        ))}
      </div>

      <header className="pt-12 pb-6 text-center px-4 relative z-10">
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
        >
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-rose-900 mb-2">
            Happy Rose Day
            </h1>
            <p className="text-rose-600 text-lg md:text-xl italic font-serif">
            To my beautiful wife
            </p>
        </motion.div>
      </header>

      <main className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-8">
            <p className="text-gray-600 mb-6 animate-pulse">
                Click a petal to reveal a secret message
            </p>
        </div>

        <div className="flex justify-center mb-10">
          <Rose 
            onPetalClick={handlePetalClick} 
            activePetalId={activePetalId} 
          />
        </div>

        <GeminiPoemGenerator />
      </main>

      <AnimatePresence>
        {activeMessage && (
          <MessageCard 
            message={activeMessage} 
            onClose={handleCloseMessage} 
          />
        )}
      </AnimatePresence>

      <footer className="text-center py-8 text-rose-400 text-sm relative z-10">
        <p>Made with ❤️ & Code</p>
      </footer>
    </div>
  );
};

export default App;
