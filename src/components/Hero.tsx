import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Power, Cpu, Activity } from 'lucide-react';
import { cn } from '../lib/utils';
import { useLanguage } from '../context/LanguageContext';

interface HeroProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
}

export const Hero: React.FC<HeroProps> = ({ isDarkMode, setIsDarkMode }) => {
  const { t, lang } = useLanguage();
  const [text, setText] = useState('');
  const fullText = t('hero_boot');
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, [fullText]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 grid grid-cols-[repeat(20,minmax(0,1fr))] grid-rows-[repeat(20,minmax(0,1fr))] opacity-10 pointer-events-none">
        {Array.from({ length: 400 }).map((_, i) => (
          <div key={i} className="border-[0.5px] border-brutal-white" />
        ))}
      </div>

      {/* Micro Computer Container */}
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[320px] h-[240px] bg-brutal-gray border-4 border-brutal-white rounded-lg shadow-[20px_20px_0px_rgba(255,255,255,0.1)] flex flex-col p-4 mx-4"
      >
        {/* Screen */}
        <div className={cn(
          "flex-1 bg-black rounded border-2 border-brutal-white/20 p-3 font-mono text-[10px] overflow-hidden relative",
          isDarkMode ? "text-crt-green" : "text-white"
        )}>
          <div className="flex items-center gap-2 mb-2 border-b border-brutal-white/10 pb-1">
            <Terminal size={12} />
            <span>{t('hero_terminal')}</span>
          </div>
          <div className="space-y-1">
            <p className="opacity-50">{">"} BOOT_SEQUENCE_INIT</p>
            <p className="opacity-50">{">"} KERNEL_LOADED</p>
            <p className={cn(
              "animate-pulse",
              isDarkMode ? "glitch-text" : ""
            )} data-text={text}>
              {">"} {text}
              <span className="inline-block w-1.5 h-3 bg-current ml-1" />
            </p>
          </div>
          
          {/* Screen Flicker Effect on Toggle */}
          <AnimatePresence mode="wait">
            <motion.div
              key={isDarkMode ? 'dark' : 'light'}
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute inset-0 bg-white z-20 pointer-events-none"
            />
          </AnimatePresence>
        </div>

        {/* Buttons/Controls */}
        <div className="mt-4 flex items-center justify-between px-2">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-[0_0_5px_rgba(239,68,68,0.5)]" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
          </div>
          <div className="flex items-center gap-3">
            <Cpu size={14} className="text-brutal-white/40" />
            <Activity size={14} className="text-brutal-white/40" />
          </div>
        </div>
      </motion.div>

      {/* Toggle Switch */}
      <div className="mt-16 flex flex-col items-center gap-4">
        <span className="font-mono text-[10px] tracking-[0.2em] opacity-50 uppercase">
          {t('hero_switch')}: {isDarkMode ? t('hero_night') : t('hero_day')}
        </span>
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="relative w-20 h-10 bg-brutal-gray border-4 border-brutal-white rounded-lg p-1 transition-all active:scale-95 shadow-[4px_4px_0px_rgba(255,255,255,0.2)]"
        >
          <motion.div 
            animate={{ x: isDarkMode ? 36 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="w-8 h-full bg-brutal-white rounded flex items-center justify-center shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.3)]"
          >
            <Power size={14} className="text-brutal-black" />
          </motion.div>
        </button>
      </div>

      {/* Status Info */}
      <div className="absolute bottom-8 right-8 flex flex-col items-end font-mono text-[10px] opacity-40">
        <span>LAT: 35.6895° N</span>
        <span>LON: 139.6917° E</span>
        <span>TIME: {new Date().toLocaleTimeString(lang === 'zh' ? 'zh-TW' : 'en-US')}</span>
      </div>
      
      <div className="absolute top-8 left-8 font-mono text-[10px] tracking-[0.3em] opacity-60">
        TERMINAL_01 // PORTFOLIO_V2
      </div>
    </section>
  );
};
