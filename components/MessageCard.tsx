import React from 'react';
import { motion } from 'framer-motion';
import { Message } from '../types';
import { X, Heart } from 'lucide-react';

interface MessageCardProps {
  message: Message;
  onClose: () => void;
}

const MessageCard: React.FC<MessageCardProps> = ({ message, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.9 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        className="bg-white/90 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl border-2 border-rose-200 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        layoutId={`petal-${message.id}`}
      >
        {/* Background decorative elements */}
        <div className="absolute -top-10 -left-10 w-32 h-32 bg-rose-100 rounded-full opacity-50 blur-xl"></div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-red-100 rounded-full opacity-50 blur-xl"></div>

        <button 
          onClick={onClose}
          className="absolute top-3 right-3 p-1 rounded-full hover:bg-rose-100 transition-colors text-rose-500"
        >
          <X size={24} />
        </button>

        <div className="mb-4 flex justify-center">
            <div className="p-3 bg-rose-100 rounded-full">
                <Heart className="text-rose-600 fill-rose-600" size={32} />
            </div>
        </div>

        <h3 className="text-2xl font-bold text-rose-800 mb-4 font-serif">{message.title}</h3>
        
        <p className="text-lg text-gray-800 font-handwriting leading-relaxed text-2xl">
          "{message.text}"
        </p>

        <div className="mt-6 text-sm text-rose-400 font-medium">
          With all my love ❤️
        </div>
      </motion.div>
    </motion.div>
  );
};

export default MessageCard;
