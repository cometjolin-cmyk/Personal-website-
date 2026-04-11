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
    <section className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 border-t border-brutal-white/10">
      {/* Left Column: Interactive Diagram */}
      <div className="relative h-[50vh] lg:h-auto border-r border-brutal-white/10 flex items-center justify-center overflow-hidden bg-brutal-white/[0.02]">
        <div className="absolute inset-0 flex items-center justify-center">
          {/* Coordinate System */}
          <div className="w-full h-[1px] bg-brutal-white/10 absolute" />
          <div className="h-full w-[1px] bg-brutal-white/10 absolute" />
          
          {/* Moving Point */}
          <motion.div 
            animate={{ 
              x: (mousePos.x - 50) * 4, 
              y: (mousePos.y - 50) * 4 
            }}
            className="w-12 h-12 border border-brutal-white rounded-full flex items-center justify-center z-10 bg-brutal-black"
          >
            <div className="w-1 h-1 bg-brutal-white rounded-full animate-ping" />
          </motion.div>

          {/* Data Labels */}
          <div className="absolute top-12 left-12 font-mono text-[10px] space-y-1 opacity-40">
            <p>X_AXIS: {mousePos.x.toFixed(2)}%</p>
            <p>Y_AXIS: {mousePos.y.toFixed(2)}%</p>
            <p>VECTOR_STRENGTH: 0.842</p>
          </div>
        </div>

        {/* Decorative Circles */}
        <div className="w-[80%] aspect-square border border-brutal-white/5 rounded-full absolute animate-[spin_20s_linear_infinite]" />
        <div className="w-[60%] aspect-square border border-brutal-white/5 rounded-full absolute animate-[spin_15s_linear_infinite_reverse]" />
      </div>

      {/* Right Column: Content */}
      <div className="p-8 lg:p-24 flex flex-col justify-center">
        <div className="max-w-xl">
          <span className="font-mono text-xs tracking-[0.4em] text-brutal-white/40 uppercase mb-6 block">
            02 // {t('mission_title')}
          </span>
          <h2 className="text-4xl lg:text-7xl font-bold tracking-tighter mb-12 leading-[0.9]">
            {t('mission_desc').split(t('mission_digital')).map((part, i, arr) => (
              <React.Fragment key={i}>
                {part}
                {i < arr.length - 1 && (
                  <span className="text-brutal-white/40 italic font-light">{t('mission_digital')}</span>
                )}
              </React.Fragment>
            ))}
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            <FeatureItem 
              icon={<Zap size={20} />}
              title={t('feature_1_title')}
              desc={t('feature_1_desc')}
            />
            <FeatureItem 
              icon={<Globe size={20} />}
              title={t('feature_2_title')}
              desc={t('feature_2_desc')}
            />
            <FeatureItem 
              icon={<Shield size={20} />}
              title={t('feature_3_title')}
              desc={t('feature_3_desc')}
            />
            <FeatureItem 
              icon={<Activity size={20} />}
              title={t('feature_4_title')}
              desc={t('feature_4_desc')}
            />
          </div>

          <button className="group flex items-center gap-4 bg-brutal-white text-brutal-black px-8 py-4 font-bold tracking-tighter hover:bg-transparent hover:text-brutal-white border-2 border-brutal-white transition-all">
            {t('get_in_touch')}
            <ArrowRight className="group-hover:translate-x-2 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};

const FeatureItem = ({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) => (
  <div className="space-y-4">
    <div className="w-10 h-10 border border-brutal-white/20 flex items-center justify-center">
      {icon}
    </div>
    <h4 className="font-mono text-xs font-bold tracking-widest">{title}</h4>
    <p className="text-sm text-brutal-white/60 leading-relaxed">{desc}</p>
  </div>
);
