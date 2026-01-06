import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { PHOTOS } from '../constants';
import { Heart } from 'lucide-react';

const RibbonGallery: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Create a smoother path drawing experience
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div ref={containerRef} className="relative w-full py-20 overflow-hidden">
      
      {/* The Ribbon Path Generator */}
      <div className="absolute left-1/2 top-0 bottom-0 w-24 -translate-x-1/2 hidden md:block z-10">
         <svg className="w-full h-full" viewBox={`0 0 100 ${PHOTOS.length * 400}`} preserveAspectRatio="none">
             <defs>
                 <linearGradient id="ribbonGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                     <stop offset="0%" stopColor="#f43f5e" />
                     <stop offset="50%" stopColor="#fda4af" />
                     <stop offset="100%" stopColor="#f43f5e" />
                 </linearGradient>
             </defs>
             {/* Background guide path (lighter) */}
            <motion.path
                d={generateWavyPath(PHOTOS.length)}
                fill="none"
                stroke="#ffe4e6"
                strokeWidth="12"
                strokeLinecap="round"
            />
            {/* The Active Drawing Ribbon */}
            <motion.path
                d={generateWavyPath(PHOTOS.length)}
                fill="none"
                stroke="url(#ribbonGradient)"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray="20 10"
                style={{ pathLength }}
            />
         </svg>
      </div>

      <div className="flex flex-col gap-32 md:gap-48 relative z-20">
        {PHOTOS.map((photo, index) => (
          <PhotoCard key={photo.id} photo={photo} index={index} />
        ))}
      </div>
      
      <div className="h-48 flex items-center justify-center">
         <motion.div
           initial={{ scale: 0 }}
           whileInView={{ scale: 1.5, rotate: [0, 10, -10, 0] }}
           transition={{ duration: 0.5 }}
         >
             <Heart size={64} className="text-cute-red fill-cute-red animate-pulse" />
         </motion.div>
      </div>
    </div>
  );
};

// Helper to generate a long wavy SVG path down the center
function generateWavyPath(count: number) {
    let path = "M 50 0";
    const heightPerItem = 400; // Matches CSS spacing approximation
    for (let i = 0; i < count; i++) {
        const yStart = i * heightPerItem;
        const yEnd = (i + 1) * heightPerItem;
        const cp1y = yStart + heightPerItem / 3;
        const cp2y = yStart + (heightPerItem * 2) / 3;
        
        // Zig Zag Control Points
        // Even items curve left, Odd items curve right
        const xAmplitude = 40; 
        const cp1x = i % 2 === 0 ? 50 - xAmplitude : 50 + xAmplitude;
        const cp2x = i % 2 === 0 ? 50 + xAmplitude : 50 - xAmplitude;

        path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, 50 ${yEnd}`;
    }
    return path;
}

interface PhotoCardProps {
  photo: typeof PHOTOS[0];
  index: number;
}

const PhotoCard: React.FC<PhotoCardProps> = ({ photo, index }) => {
    const isEven = index % 2 === 0;

    // Parallax Motion Values
    const mouseX = useMotionValue(0.5);
    const mouseY = useMotionValue(0.5);

    // Map mouse (0..1) to translation (-12..12) - Inverted for depth
    const imgX = useTransform(mouseX, [0, 1], [12, -12]); 
    const imgY = useTransform(mouseY, [0, 1], [12, -12]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = (e.clientX - rect.left) / rect.width;
        const yPct = (e.clientY - rect.top) / rect.height;
        mouseX.set(xPct);
        mouseY.set(yPct);
    };
    
    const handleMouseLeave = () => {
        mouseX.set(0.5);
        mouseY.set(0.5);
    };

    return (
        <div className={`flex w-full ${isEven ? 'justify-start md:justify-end md:pr-[55%]' : 'justify-end md:justify-start md:pl-[55%]'} px-4 relative`}>
             <motion.div
                initial={{ opacity: 0, x: isEven ? -100 : 100, rotate: 0 }}
                whileInView={{ 
                    opacity: 1, 
                    x: 0, 
                    rotate: photo.rotation,
                    transition: { type: "spring", bounce: 0.4, duration: 1.5 }
                }}
                whileHover={{ scale: 1.1, rotate: 0, zIndex: 30 }}
                viewport={{ once: true, margin: "-100px" }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="relative bg-white p-3 md:p-5 pb-12 md:pb-16 shadow-2xl rounded-sm group max-w-[300px] md:max-w-sm cursor-pointer"
             >
                {/* Tape Effect */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-8 bg-white/40 backdrop-blur-sm border border-white/50 rotate-[-2deg] shadow-sm z-10" />

                <div className="overflow-hidden rounded-sm aspect-[3/4] relative z-0">
                    <motion.img 
                        src={photo.url} 
                        alt="Memories" 
                        className="w-full h-full object-cover"
                        style={{ 
                            x: imgX, 
                            y: imgY, 
                            scale: 1.2 
                        }}
                    />
                    
                    {/* Shininess overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10" />
                </div>

                <div className="absolute bottom-4 left-0 right-0 text-center font-sans text-gray-500 text-sm md:text-lg">
                    {photo.caption || '❤️ ❤️ ❤️'}
                </div>

                {/* Corner Decoration */}
                <motion.div 
                    className="absolute -bottom-4 -right-4 text-cute-red"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                >
                   {index % 3 === 0 ? <Heart fill="#f43f5e" size={32} /> : null}
                </motion.div>
             </motion.div>
             
             {/* Mobile ribbon connector (dots) */}
             <div className="md:hidden absolute top-1/2 left-1/2 w-4 h-4 bg-cute-red rounded-full -translate-x-1/2 -translate-y-1/2 opacity-50" />
        </div>
    )
}

export default RibbonGallery;