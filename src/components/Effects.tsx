import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'motion/react';

export const CRT: React.FC = () => {
  return (
    <>
      <div className="crt-overlay" />
      <div className="scanline" />
      <div className="fixed inset-0 pointer-events-none z-[10000] opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </>
  );
};

export const Cursor: React.FC = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  
  const springConfig = { damping: 25, stiffness: 200 };
  const x = useSpring(0, springConfig);
  const y = useSpring(0, springConfig);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      x.set(e.clientX);
      y.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-brutal-white rounded-full pointer-events-none z-[9999] mix-blend-difference flex items-center justify-center"
        style={{ x: x, y: y, translateX: '-50%', translateY: '-50%' }}
      >
        <div className="w-1 h-1 bg-brutal-white rounded-full" />
      </motion.div>
      
      {/* Horizontal Crosshair Line */}
      <motion.div 
        className="fixed left-0 w-full h-[1px] bg-brutal-white/10 pointer-events-none z-[9998]"
        style={{ top: mousePos.y }}
      />
      
      {/* Vertical Crosshair Line */}
      <motion.div 
        className="fixed top-0 h-full w-[1px] bg-brutal-white/10 pointer-events-none z-[9998]"
        style={{ left: mousePos.x }}
      />
    </>
  );
};
