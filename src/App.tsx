import React, { useState, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { CRT, Cursor } from './components/Effects';
import { Hero } from './components/Hero';
import { AboutMeSection } from './components/AboutMe';
import { Portfolio } from './components/Portfolio';
import { About } from './components/About';
import { Navbar, StatusBar } from './components/Navigation';
import { cn } from './lib/utils';
import { useLanguage } from './context/LanguageContext';

export default function App() {
  const { t } = useLanguage();
  const [isDarkMode, setIsDarkMode] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Spatial Zoom Effect
  // 0 to 0.15: Zoom into the computer screen
  const scale = useTransform(smoothProgress, [0, 0.1], [1, 15]);
  const opacity = useTransform(smoothProgress, [0.08, 0.1], [1, 0]);
  const contentOpacity = useTransform(smoothProgress, [0.1, 0.12], [0, 1]);
  const contentY = useTransform(smoothProgress, [0.1, 0.15], [100, 0]);

  return (
    <div 
      ref={containerRef} 
      className={cn(
        "relative min-h-[1000vh] transition-colors duration-700",
        isDarkMode ? "bg-brutal-black" : "bg-brutal-white"
      )}
    >
      <CRT />
      <Cursor />
      <Navbar />
      <StatusBar />

      {/* Hero Section with Zoom Effect */}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden flex items-center justify-center">
        <motion.div 
          style={{ scale, opacity }}
          className="w-full h-full flex items-center justify-center"
        >
          <Hero isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
        </motion.div>

        {/* The "Inside the Screen" Content Placeholder */}
        <motion.div 
          style={{ opacity: contentOpacity, y: contentY }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="w-full h-full flex items-center justify-center">
             <div className="font-mono text-[10px] tracking-[1em] opacity-20 uppercase">
                ENTERING_SYSTEM...
             </div>
          </div>
        </motion.div>
      </div>

      {/* Content Sections - These appear after the zoom */}
      <motion.div 
        style={{ opacity: contentOpacity }}
        className="relative z-50"
      >
        <div className="h-screen" /> {/* Spacer for the zoom effect */}
        <AboutMeSection />
        <Portfolio />
        <About />
        
        {/* Contact / Footer Section */}
        <section className="h-screen flex flex-col items-center justify-center bg-brutal-white text-brutal-black p-12 text-center">
          <motion.h2 
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            className="text-[10vw] font-bold tracking-tighter leading-none mb-12"
          >
            {t('get_in_touch')}
          </motion.h2>
          <p className="font-mono text-xl max-w-2xl mb-12 opacity-60">
            {t('footer_ready')}
          </p>
          <div className="flex gap-8">
            <a href="mailto:hello@terminal01.io" className="text-2xl font-bold border-b-4 border-brutal-black hover:opacity-50 transition-opacity">
              HELLO@TERMINAL01.IO
            </a>
          </div>
        </section>
      </motion.div>
    </div>
  );
}
