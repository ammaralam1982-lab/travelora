import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plane, Compass } from 'lucide-react';

export const LoadingScreen: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6 } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 text-white overflow-hidden"
        >
          {/* Subtle background world grid pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-30 pointer-events-none" />

          {/* Animated Glowing Ring */}
          <div className="relative flex items-center justify-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 8, ease: 'linear' }}
              className="w-28 h-28 rounded-full border-2 border-dashed border-amber-500/40 border-t-amber-400"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.div
                animate={{ scale: [0.9, 1.1, 0.9] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="p-4 bg-amber-500/10 rounded-full text-amber-400 border border-amber-500/30"
              >
                <Compass className="w-10 h-10" />
              </motion.div>
            </div>
            {/* Plane Orbiting */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
              className="absolute w-36 h-36 flex items-start justify-center"
            >
              <Plane className="w-5 h-5 text-amber-400 transform -rotate-45" />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-center"
          >
            <h1 className="font-serif text-3xl md:text-4xl tracking-widest font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100">
              TRAVELORA
            </h1>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mt-2">
              Luxury Travel & Curated Journeys
            </p>
          </motion.div>

          <div className="w-48 h-1 bg-slate-800 rounded-full mt-6 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="w-full h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
