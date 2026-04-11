import React from 'react';
import { motion } from 'motion/react';
import { Menu, X, Github, Twitter, Linkedin, Languages } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Navbar: React.FC = () => {
  const { lang, setLang, t } = useLanguage();

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] p-4 lg:p-8 flex justify-between items-start pointer-events-none">
      <div className="pointer-events-auto">
        <div className="font-bold text-xl lg:text-2xl tracking-tighter flex items-center gap-2">
          <div className="w-5 h-5 lg:w-6 lg:h-6 bg-brutal-white flex items-center justify-center text-brutal-black text-[10px] lg:text-xs">T</div>
          <span className="hidden sm:inline">TERMINAL_01</span>
        </div>
      </div>

      <div className="flex flex-col items-end gap-4 pointer-events-auto">
        <div className="flex gap-2">
          <button 
            onClick={() => setLang(lang === 'en' ? 'zh' : 'en')}
            className="w-12 h-12 border border-brutal-white/20 flex items-center justify-center hover:bg-brutal-white hover:text-brutal-black transition-colors group"
            title={lang === 'en' ? '切換至中文' : 'Switch to English'}
          >
            <Languages size={20} className="group-hover:scale-110 transition-transform" />
            <span className="absolute -bottom-6 font-mono text-[8px] opacity-0 group-hover:opacity-40 transition-opacity">
              {lang === 'en' ? 'ZH' : 'EN'}
            </span>
          </button>
          <button className="w-12 h-12 border border-brutal-white/20 flex items-center justify-center hover:bg-brutal-white hover:text-brutal-black transition-colors">
            <Menu size={24} />
          </button>
        </div>
        
        <div className="hidden lg:flex flex-col items-end gap-2 font-mono text-[10px] tracking-widest opacity-40">
          <a href="#" className="hover:opacity-100 transition-opacity">{t('about')}</a>
          <a href="#" className="hover:opacity-100 transition-opacity">{t('projects')}</a>
          <a href="#" className="hover:opacity-100 transition-opacity">{t('contact')}</a>
          <a href="#" className="hover:opacity-100 transition-opacity">{t('faq')}</a>
        </div>
      </div>
    </nav>
  );
};

export const StatusBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <footer className="fixed bottom-0 left-0 w-full z-[100] p-4 lg:p-8 flex justify-between items-end pointer-events-none">
      <div className="flex gap-6 pointer-events-auto">
        <Github size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
        <Twitter size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
        <Linkedin size={18} className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity" />
      </div>

      <div className="flex flex-col items-end gap-2 pointer-events-auto">
        <div className="flex items-center gap-4">
          <div className="h-[1px] w-24 bg-brutal-white/20" />
          <span className="font-mono text-[10px] tracking-[0.3em] opacity-40 uppercase">
            {t('status')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-crt-green rounded-full animate-pulse" />
          <span className="font-mono text-[10px] opacity-40">{t('uplink')}</span>
        </div>
      </div>
    </footer>
  );
};
