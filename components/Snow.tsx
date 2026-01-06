import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Snow: React.FC = () => {
  const [snowflakes, setSnowflakes] = useState<any[]>([]);

  useEffect(() => {
    // Create an array of 75 items for snowflakes with variations
    const count = 75;
    const newSnowflakes = Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 10, // Slow fall: 10-25s
      delay: Math.random() * 15,
      size: Math.random() * 20 + 10, // 10-30px
      type: Math.random() > 0.6 ? 'char' : 'dot', // Mix of characters and dots
      char: ['❄', '❅', '❆'][Math.floor(Math.random() * 3)],
      // Palette: White, Soft Pink, Soft Gold, Ice Blue
      color: ['#ffffff', '#ffffff', '#ffe4e6', '#fef3c7', '#e0f2fe'][Math.floor(Math.random() * 5)]
    }));
    setSnowflakes(newSnowflakes);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden font-sans select-none">
      {snowflakes.map((flake) => (
        <motion.div
          key={flake.id}
          className="absolute flex items-center justify-center"
          style={{
            left: `${flake.left}%`,
            top: -40,
            color: flake.color,
            fontSize: flake.type === 'char' ? flake.size : undefined,
            width: flake.type === 'dot' ? flake.size / 2 : undefined,
            height: flake.type === 'dot' ? flake.size / 2 : undefined,
            backgroundColor: flake.type === 'dot' ? flake.color : undefined,
            borderRadius: flake.type === 'dot' ? '50%' : undefined,
            filter: flake.type === 'dot' ? 'blur(1px)' : undefined,
            opacity: Math.random() * 0.5 + 0.4, // Random opacity 0.4 - 0.9
          }}
          animate={{
            y: ['-10vh', '110vh'],
            x: [0, Math.random() * 100 - 50, 0], // Larger sway
            rotate: flake.type === 'char' ? 360 : 0,
          }}
          transition={{
            duration: flake.duration,
            repeat: Infinity,
            ease: "linear",
            delay: flake.delay,
          }}
        >
          {flake.type === 'char' ? flake.char : null}
        </motion.div>
      ))}
    </div>
  );
};

export default Snow;