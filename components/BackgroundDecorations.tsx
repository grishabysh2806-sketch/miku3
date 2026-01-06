import React from 'react';
import { motion } from 'framer-motion';
import { Star, Trees, Sparkles, Cloud } from 'lucide-react';

const BackgroundDecorations: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Existing Gradient Orbs - Enhanced */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob" />
      <div className="absolute top-0 -right-20 w-96 h-96 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-32 left-20 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-50 rounded-full mix-blend-multiply filter blur-[100px] opacity-20" />

      {/* Bokeh Lights (New) */}
      {[...Array(12)].map((_, i) => (
        <motion.div
            key={`bokeh-${i}`}
            className="absolute rounded-full mix-blend-screen filter blur-xl"
            style={{
                background: ['#fecdd3', '#fde047', '#bfdbfe'][i % 3], // Pink, Yellow, Blue pastel
                width: Math.random() * 150 + 50,
                height: Math.random() * 150 + 50,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
            }}
            animate={{
                opacity: [0.1, 0.3, 0.1],
                scale: [1, 1.1, 1],
                x: [0, 20, 0],
                y: [0, -20, 0]
            }}
            transition={{
                duration: Math.random() * 8 + 5,
                repeat: Infinity,
                delay: Math.random() * 5,
            }}
        />
      ))}

      {/* Floating Stars - Increased Count */}
      {[...Array(25)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute text-yellow-400"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: [0, 0.8, 0], scale: [0.5, 1, 0.5], rotate: [0, 45, 0] }}
          transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 5 }}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        >
          <Star size={Math.random() * 12 + 8} fill="#facc15" strokeWidth={1} />
        </motion.div>
      ))}

       {/* Floating Sparkles - Increased Count */}
       {[...Array(20)].map((_, i) => (
        <motion.div
          key={`sparkle-${i}`}
          className="absolute text-pink-300"
          animate={{ rotate: 360, opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: Math.random() * 4 + 2, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        >
          <Sparkles size={Math.random() * 16 + 8} strokeWidth={1.5} />
        </motion.div>
      ))}

      {/* Scattered Clouds for depth */}
      {[...Array(3)].map((_, i) => (
         <motion.div
            key={`cloud-${i}`}
            className="absolute text-white opacity-40 blur-sm"
            style={{
                top: `${20 + i * 30}%`,
                left: i % 2 === 0 ? '-10%' : '90%',
            }}
            animate={{ x: i % 2 === 0 ? [0, 50, 0] : [0, -50, 0] }}
            transition={{ duration: 20 + i * 5, repeat: Infinity, ease: "easeInOut" }}
         >
             <Cloud size={100 + i * 20} fill="white" stroke="none" />
         </motion.div>
      ))}

      {/* Decorative Mini Trees scattered in background */}
      {[...Array(6)].map((_, i) => (
         <motion.div
            key={`tree-${i}`}
            className="absolute text-green-200/30"
            style={{
                top: `${Math.random() * 90}%`,
                left: `${Math.random() * 90}%`,
                zIndex: -1
            }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity }}
         >
             <Trees size={Math.random() * 30 + 30} />
         </motion.div>
      ))}

      {/* Existing Large Trees kept for anchoring */}
      <motion.div 
        className="absolute bottom-10 left-10 text-green-300/50"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        <Trees size={120} />
      </motion.div>
      <motion.div 
        className="absolute top-32 right-10 text-green-200/50"
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, delay: 1 }}
      >
        <Trees size={80} />
      </motion.div>
    </div>
  );
};

export default BackgroundDecorations;