import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Heart, Snowflake, Gift, PartyPopper } from 'lucide-react';
// @ts-ignore
import confetti from 'canvas-confetti';
import Snow from './components/Snow';
import BackgroundDecorations from './components/BackgroundDecorations';
import RibbonGallery from './components/RibbonGallery';
import { GREETING_TEXT } from './constants';

const App: React.FC = () => {
  // We use window scroll by default for better reliability
  const { scrollYProgress } = useScroll({
    offset: ["start start", "end end"]
  });

  // Parallax Y movement: Moves down slowly as we scroll
  // Opacity: Removed (stays 1) to ensure visibility
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 500]); 
  
  // Fade out the scroll indicator quickly
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  // Main Fireworks Effect for Button Click
  const triggerFireworks = () => {
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 100 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);

    confetti({
      origin: { y: 0.7 },
      zIndex: 100
    });
  };

  // Small Surprise Burst when scrolling to the bottom
  const triggerSurprise = () => {
    const colors = ['#ffe4e6', '#fda4af', '#f43f5e', '#fbbf24', '#ffffff'];
    
    // Left burst
    confetti({
      particleCount: 80,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.8 },
      colors: colors,
      zIndex: 100
    });
    
    // Right burst
    confetti({
      particleCount: 80,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.8 },
      colors: colors,
      zIndex: 100
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-100 text-gray-800 font-sans selection:bg-pink-200 overflow-x-hidden relative">
      
      {/* Background Audio */}
      <audio autoPlay loop>
        <source src="/bg-music.mp3" type="audio/mpeg" />
      </audio>

      {/* Layer 0: Global Background Effects */}
      <Snow />
      <BackgroundDecorations />

      {/* Layer 1: Fixed Hero Title Section (z-10) */}
      {/* Sit on top of decorations, but behind content */}
      <motion.div 
        style={{ y: heroY }}
        className="fixed inset-0 flex flex-col items-center justify-center z-10 pointer-events-none px-4 will-change-transform"
      >
          <motion.div
             animate={{ scale: [0.8, 1], opacity: [0, 1] }}
             transition={{ duration: 1.5, type: "spring" }}
             className="relative"
          >
             {/* Static Title (Animation Removed) */}
             <h1 className="text-4xl md:text-7xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-cute-red to-cute-dark-pink drop-shadow-md py-4 leading-tight">
               {GREETING_TEXT}
             </h1>
          </motion.div>

          <motion.div 
            animate={{ opacity: [0, 1], y: [20, 0] }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-8 flex gap-4 text-cute-red"
          >
            <Snowflake className="animate-spin-slow" size={32} />
            <Gift className="animate-bounce" size={32} />
            <Heart className="animate-pulse fill-current" size={32} />
            <Snowflake className="animate-spin-slow" size={32} />
          </motion.div>

          {/* Scroll Down Indicator */}
          <motion.div 
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            style={{ opacity: scrollIndicatorOpacity }}
          >
            <p className="text-gray-400 text-sm mb-2">Листай вниз</p>
            <div className="w-6 h-10 border-2 border-cute-dark-pink rounded-full flex justify-center pt-2">
                <div className="w-1.5 h-1.5 bg-cute-red rounded-full animate-bounce" />
            </div>
          </motion.div>
      </motion.div>

      {/* Layer 2: Main Scrolling Content (z-20) */}
      {/* The spacer allows us to see the fixed hero initially. As we scroll, the content moves up and covers it. */}
      <main className="relative z-20 w-full">
        
        {/* Transparent Spacer */}
        <div className="h-[100vh] w-full" />

        {/* Content Section */}
        <div className="relative">
          {/* Backdrop to ensure text readability when scrolling over photos if needed */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/40 to-white/80 pointer-events-none" />
          
          <div className="max-w-6xl mx-auto px-4 md:px-8 pb-20 relative z-30">
            <RibbonGallery />

            {/* URA Button Section - Triggers surprise on view */}
            <motion.div 
              className="flex flex-col items-center justify-center py-20 gap-8"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              onViewportEnter={triggerSurprise}
              transition={{ duration: 0.8 }}
            >
               <motion.button
                 whileHover={{ scale: 1.1, rotate: [-2, 2, -2] }}
                 whileTap={{ scale: 0.9 }}
                 onClick={triggerFireworks}
                 className="relative group bg-gradient-to-br from-cute-red to-pink-500 text-white text-3xl md:text-5xl font-bold py-6 px-16 rounded-full shadow-2xl hover:shadow-pink-500/50 transition-all border-4 border-white ring-4 ring-pink-200 cursor-pointer"
               >
                 <span className="relative z-10 flex items-center gap-4">
                   <PartyPopper size={48} className="animate-bounce" />
                   УРА!!!
                   <PartyPopper size={48} className="animate-bounce" style={{ animationDelay: '0.2s' }} />
                 </span>
                 <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 animate-pulse" />
               </motion.button>
               <p className="text-gray-500 text-lg">Нажми меня!</p>
            </motion.div>

            {/* Footer */}
            <footer className="py-20 text-center relative">
               <motion.div
                 whileInView={{ scale: [0.9, 1.1, 1], rotate: [0, 5, -5, 0] }}
                 transition={{ duration: 0.8 }}
                 className="inline-block bg-white/80 backdrop-blur-md p-6 rounded-full shadow-xl border-4 border-pink-100"
               >
                  <h2 className="text-2xl md:text-4xl font-bold text-cute-red">
                    С Новым 2025 Годом!
                  </h2>
               </motion.div>
            </footer>
          </div>
        </div>

      </main>

      {/* Decorative Sidebar Trees (Fixed on top of everything or bottom? Let's put them z-50 to be safe side decorations) */}
      <div className="fixed bottom-0 left-0 p-4 pointer-events-none hidden xl:block z-50">
        <img src="https://img.icons8.com/color/96/christmas-tree.png" alt="Tree" className="w-24 h-24 animate-float" />
      </div>
      <div className="fixed bottom-0 right-0 p-4 pointer-events-none hidden xl:block z-50">
        <img src="https://img.icons8.com/color/96/christmas-tree.png" alt="Tree" className="w-32 h-32 animate-float" style={{ animationDelay: '1s' }} />
      </div>
      
    </div>
  );
};

export default App;