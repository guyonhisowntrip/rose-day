import React, { useState, useRef } from 'react';
import { Sparkles, RefreshCw, Volume2, StopCircle } from 'lucide-react';
import { generatePoemFromMessages, generateSpeech } from '../services/geminiService';
import { motion } from 'framer-motion';
import { ROSE_MESSAGES } from '../constants';

// Audio decoding helpers
function decode(base64: string) {
  const binaryString = atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

async function decodeAudioData(
  data: Uint8Array,
  ctx: AudioContext,
  sampleRate: number,
  numChannels: number,
): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);

  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) {
      channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
    }
  }
  return buffer;
}

const GeminiPoemGenerator: React.FC = () => {
  const [poem, setPoem] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const handleGenerateAndPlay = async () => {
    if (isPlaying) {
        stopAudio();
        return;
    }

    setLoading(true);
    setPoem(null);

    // 1. Generate Text Poem
    const messages = ROSE_MESSAGES.map(m => m.text);
    const newPoem = await generatePoemFromMessages(messages);
    setPoem(newPoem);

    // 2. Generate Audio
    const audioData = await generateSpeech(newPoem);
    
    if (audioData) {
        await playAudio(audioData);
    }
    
    setLoading(false);
  };

  const playAudio = async (base64Audio: string) => {
    try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioContextClass({ sampleRate: 24000 });
        audioContextRef.current = ctx;

        const audioBuffer = await decodeAudioData(
            decode(base64Audio),
            ctx,
            24000,
            1
        );

        const source = ctx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(ctx.destination);
        source.onended = () => setIsPlaying(false);
        
        sourceNodeRef.current = source;
        source.start();
        setIsPlaying(true);
    } catch (e) {
        console.error("Audio playback error:", e);
        setIsPlaying(false);
    }
  };

  const stopAudio = () => {
      if (sourceNodeRef.current) {
          sourceNodeRef.current.stop();
          sourceNodeRef.current = null;
      }
      if (audioContextRef.current) {
          audioContextRef.current.close();
          audioContextRef.current = null;
      }
      setIsPlaying(false);
  };

  return (
    <div className="mt-12 max-w-lg mx-auto p-6 bg-white/60 backdrop-blur-md rounded-xl border border-rose-100 shadow-lg text-center">
      <h3 className="text-xl font-serif text-rose-800 mb-2">A Special Rose Day Poem</h3>
      <p className="text-sm text-rose-600 mb-4">Let me compose and read a poem based on your petals.</p>
      
      {!loading && (
        <button
          onClick={handleGenerateAndPlay}
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-full transition-all shadow-md hover:shadow-lg transform hover:-translate-y-1 ${
              isPlaying 
              ? 'bg-rose-100 text-rose-600 hover:bg-rose-200' 
              : 'bg-rose-500 hover:bg-rose-600 text-white'
          }`}
        >
          {isPlaying ? <StopCircle size={18} /> : <Volume2 size={18} />}
          <span>{isPlaying ? "Stop Reading" : "Listen to Our Poem"}</span>
        </button>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center space-y-2 py-4">
            <RefreshCw className="animate-spin text-rose-500" size={24} />
            <span className="text-rose-400 text-sm animate-pulse">Composing & Recording...</span>
        </div>
      )}

      {poem && (
        <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="mt-6 p-6 bg-rose-50/80 rounded-lg border border-rose-100 text-left"
        >
            <p className="font-handwriting text-2xl text-gray-800 leading-relaxed whitespace-pre-line">
                {poem}
            </p>
            {!loading && !isPlaying && (
                 <div className="mt-4 text-center">
                     <button 
                        onClick={handleGenerateAndPlay}
                        className="text-xs text-rose-400 hover:text-rose-600 underline"
                    >
                        Generate a new one
                    </button>
                 </div>
            )}
        </motion.div>
      )}
    </div>
  );
};

export default GeminiPoemGenerator;
