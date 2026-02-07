import React from 'react';
import { motion } from 'framer-motion';

interface RoseProps {
  onPetalClick: (id: number) => void;
  activePetalId: number | null;
}

const Rose: React.FC<RoseProps> = ({ onPetalClick, activePetalId }) => {
  // Helper for petal animation props
  const getPetalProps = (id: number, origin: string) => ({
    onClick: () => onPetalClick(id),
    initial: { scale: 0, opacity: 0 },
    animate: { 
      scale: activePetalId === id ? 1.1 : 1, 
      opacity: 1,
      filter: activePetalId === id ? "url(#glow)" : "url(#shadow)",
      zIndex: activePetalId === id ? 50 : 1
    },
    whileHover: { scale: 1.05, filter: "url(#glow)" },
    transition: { duration: 0.8, delay: id * 0.15, type: "spring", stiffness: 40 },
    style: { transformOrigin: origin, cursor: 'pointer' }
  });

  return (
    <div className="relative w-full max-w-md mx-auto aspect-[4/5] filter drop-shadow-2xl">
      <svg viewBox="0 0 400 500" className="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="stemGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="40%" stopColor="#15803d" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>
          
          <linearGradient id="leafGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#16a34a" />
            <stop offset="100%" stopColor="#064e3b" />
          </linearGradient>

          {/* Rich Red for outer petals */}
          <radialGradient id="petalGradientOuter" cx="50%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="40%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </radialGradient>

          {/* Slightly lighter for center */}
          <radialGradient id="petalGradientInner" cx="50%" cy="20%" r="80%">
            <stop offset="0%" stopColor="#fda4af" />
            <stop offset="50%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#9f1239" />
          </radialGradient>

           <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" floodOpacity="0.3" floodColor="#000"/>
           </filter>

           <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="0" stdDeviation="10" floodOpacity="0.8" floodColor="#f43f5e"/>
           </filter>
        </defs>

        {/* Stem */}
        <motion.path 
          d="M200,500 Q210,400 200,280" 
          stroke="url(#stemGradient)" 
          strokeWidth="8" 
          fill="none"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Thorns */}
        <motion.path d="M205,420 L215,415 L205,410" fill="#064e3b" initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1.2}} />
        <motion.path d="M195,380 L185,375 L195,370" fill="#064e3b" initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 1.3}} />

        {/* Leaves */}
        <motion.g
             initial={{ scale: 0, rotate: -20, opacity: 0 }}
             animate={{ scale: 1, rotate: 0, opacity: 1 }}
             transition={{ delay: 1, type: "spring" }}
             style={{ transformOrigin: "200px 450px" }}
        >
            <path
                d="M200,450 Q140,440 120,480 Q160,500 200,460"
                fill="url(#leafGradient)"
                stroke="#064e3b"
                strokeWidth="0.5"
            />
             {/* Leaf Veins */}
            <path d="M200,450 Q160,470 120,480" stroke="#064e3b" strokeWidth="0.5" fill="none" opacity="0.5" />
        </motion.g>

         <motion.g
             initial={{ scale: 0, rotate: 20, opacity: 0 }}
             animate={{ scale: 1, rotate: 0, opacity: 1 }}
             transition={{ delay: 1.2, type: "spring" }}
             style={{ transformOrigin: "200px 400px" }}
        >
            <path
                d="M200,400 Q260,380 280,420 Q240,440 200,410"
                fill="url(#leafGradient)"
                stroke="#064e3b"
                strokeWidth="0.5"
            />
            {/* Leaf Veins */}
            <path d="M200,400 Q240,410 280,420" stroke="#064e3b" strokeWidth="0.5" fill="none" opacity="0.5" />
        </motion.g>

        {/* Sepals (Green bits under the rose head) */}
        <motion.g 
            transform="translate(200, 280)"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.8 }}
        >
            <path d="M-5,0 Q-15,25 0,35 Q15,25 5,0 Z" fill="#15803d" />
            <path d="M-8,-2 Q-25,10 -15,20 Z" fill="#15803d" transform="rotate(-30)" />
            <path d="M8,-2 Q25,10 15,20 Z" fill="#15803d" transform="rotate(30)" />
        </motion.g>

        {/* Rose Head Group - Centered at roughly 200, 180 */}
        <g transform="translate(0, -20)">
            {/* Petal 5: Back Left - Healthy Habits */}
            <motion.path
                d="M200,200 C140,210 80,140 120,80 C160,40 200,100 200,200"
                fill="url(#petalGradientOuter)"
                stroke="#881337"
                strokeWidth="0.5"
                {...getPetalProps(5, "200px 200px")}
            />

            {/* Petal 2: Back Right - Beautiful Soul */}
            <motion.path
                d="M200,200 C260,210 320,140 280,80 C240,40 200,100 200,200"
                fill="url(#petalGradientOuter)"
                stroke="#881337"
                strokeWidth="0.5"
                {...getPetalProps(2, "200px 200px")}
            />

             {/* Petal 4: Mid Left - Financial Guru */}
            <motion.path
                d="M200,200 C140,220 80,280 130,320 C180,300 200,250 200,200"
                fill="url(#petalGradientOuter)"
                stroke="#881337"
                strokeWidth="0.5"
                {...getPetalProps(4, "200px 200px")}
            />

            {/* Petal 3: Mid Right - Hot Toddy */}
            <motion.path
                d="M200,200 C260,220 320,280 270,320 C220,300 200,250 200,200"
                fill="url(#petalGradientOuter)"
                stroke="#881337"
                strokeWidth="0.5"
                {...getPetalProps(3, "200px 200px")}
            />

            {/* Petal 1: Center Bud - Best Mom (The Heart) */}
            {/* Complex layered bud shape */}
            <g onClick={() => onPetalClick(1)} style={{ cursor: 'pointer' }}>
                 <motion.path
                    d="M200,220 C160,200 140,100 200,60 C260,100 240,200 200,220"
                    fill="url(#petalGradientInner)"
                    stroke="#881337"
                    strokeWidth="0.5"
                    {...getPetalProps(1, "200px 220px")}
                />
                {/* Inner decorative swirls for the bud - non-interactive but attached to petal 1 visually */}
                <motion.path
                     d="M200,100 Q180,140 200,170"
                     fill="none"
                     stroke="#9f1239"
                     strokeWidth="1.5"
                     initial={{ opacity: 0, pathLength: 0 }}
                     animate={{ opacity: 0.6, pathLength: 1 }}
                     transition={{ delay: 1.8, duration: 1 }}
                />
                 <motion.path
                     d="M200,100 Q220,130 200,160"
                     fill="none"
                     stroke="#9f1239"
                     strokeWidth="1.5"
                     initial={{ opacity: 0, pathLength: 0 }}
                     animate={{ opacity: 0.6, pathLength: 1 }}
                     transition={{ delay: 2.0, duration: 1 }}
                />
            </g>
        </g>
      </svg>
      
      {/* Interaction Hint */}
      <motion.div 
        className="absolute bottom-1/4 right-0 md:-right-10 bg-white/90 backdrop-blur px-4 py-2 rounded-xl text-rose-700 text-sm font-handwriting border border-rose-200 shadow-lg"
        initial={{ opacity: 0, x: -20, rotate: -5 }}
        animate={{ opacity: 1, x: 0, rotate: 5 }}
        transition={{ delay: 2.5 }}
      >
        Tap my petals... 🌹
      </motion.div>
    </div>
  );
};

export default Rose;