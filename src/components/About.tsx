import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Globe, Shield, Zap, Activity } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const About: React.FC = () => {
  const { t } = useLanguage();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 border-t border-brutal-white/10 bg-brutal-black">
      {/* Left Column: Technical Diagram */}
      <div className="relative h-[60vh] lg:h-auto border-r border-brutal-white/10 flex items-center justify-center overflow-hidden bg-brutal-white/[0.01]">
        {/* Grid Background */}
        <div className="absolute inset-0 opacity-10" 
          style={{ 
            backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
            backgroundSize: '40px 40px' 
          }} 
        />

        <div className="relative w-[90%] lg:w-[80%] h-[70%] lg:h-[80%] border border-brutal-white/10 flex items-center justify-center">
          {/* Coordinate System */}
          <div className="w-full h-[1px] bg-brutal-white/20 absolute" />
          <div className="h-full w-[1px] bg-brutal-white/20 absolute" />
          
          {/* Dynamic Coordinate Lines */}
          <motion.div 
            style={{ 
              left: `${mousePos.x}%`,
              top: 0,
              bottom: 0,
              width: '1px'
            }}
            className="absolute bg-[#00ffff]/30 z-0"
          />
          <motion.div 
            style={{ 
              top: `${mousePos.y}%`,
              left: 0,
              right: 0,
              height: '1px'
            }}
            className="absolute bg-[#ff00ff]/30 z-0"
          />

          {/* Moving Point & Label */}
          <motion.div 
            animate={{ 
              x: (mousePos.x - 50) * 3, 
              y: (mousePos.y - 50) * 3 
            }}
            className="relative z-10"
          >
            <div className="w-4 h-4 bg-brutal-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.5)]" />
            <div className="absolute top-6 left-6 bg-brutal-white text-brutal-black px-2 py-1 font-mono text-[8px] font-bold whitespace-nowrap">
              LOC: {mousePos.x.toFixed(1)}, {mousePos.y.toFixed(1)}
            </div>
          </motion.div>

          {/* Decorative Technical Elements */}
          <div className="absolute top-4 left-4 font-mono text-[8px] opacity-20 space-y-1">
            <p>[ SYSTEM_ALIGNMENT_ACTIVE ]</p>
            <p>[ DATA_PRECISION: 0.9998 ]</p>
          </div>
          
          <div className="absolute bottom-4 right-4 flex gap-4">
            <div className="w-12 h-12 border border-brutal-white/10 rounded-full animate-pulse" />
            <div className="w-12 h-12 border border-brutal-white/10 flex items-center justify-center rotate-45">
              <div className="w-4 h-4 border border-brutal-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Content */}
      <div className="p-6 lg:p-24 flex flex-col justify-center bg-brutal-black">
        <div className="max-w-xl space-y-12 lg:space-y-16">
          <header className="space-y-4">
            <span className="font-mono text-xs tracking-[0.4em] text-[#ff00ff] uppercase block">
              02 // {t('mission_title')}
            </span>
            <h2 className="text-4xl lg:text-8xl font-bold tracking-tighter leading-[0.85]">
              {t('mission_desc')}
            </h2>
          </header>
          
          <div className="space-y-8 lg:space-y-12">
            <FeatureItem 
              index="01"
              icon={<Zap size={16} />}
              title={t('feature_1_title')}
              desc={t('feature_1_desc')}
            />
            <FeatureItem 
              index="02"
              icon={<Globe size={16} />}
              title={t('feature_2_title')}
              desc={t('feature_2_desc')}
            />
            <FeatureItem 
              index="03"
              icon={<Shield size={16} />}
              title={t('feature_3_title')}
              desc={t('feature_3_desc')}
            />
          </div>

          <div className="pt-12 border-t border-brutal-white/10">
            <button className="group relative w-full lg:w-auto h-20 lg:h-24 bg-brutal-white text-brutal-black flex items-center justify-center px-8 lg:px-12 overflow-hidden">
              <div className="absolute inset-0 bg-[#00ffff] translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
              <span className="relative z-10 text-2xl lg:text-4xl font-bold tracking-tighter">
                {t('get_in_touch')}
              </span>
              <ArrowRight className="relative z-10 ml-4 group-hover:translate-x-2 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ index, icon, title, desc }: { index: string, icon: React.ReactNode, title: string, desc: string }) => (
  <div className="group flex gap-4 lg:gap-8 items-start">
    <div className="font-mono text-xs opacity-20 pt-1">{index}</div>
    <div className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 border border-brutal-white/20 flex items-center justify-center group-hover:border-[#00ffff] transition-colors">
          {icon}
        </div>
        <h4 className="font-mono text-sm font-bold tracking-widest uppercase">{title}</h4>
      </div>
      <p className="text-sm lg:text-base text-brutal-white/60 leading-relaxed max-w-md">{desc}</p>
    </div>
  </div>
);
