import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const projects = [
  { 
    id: '01', 
    title: "阿爸的家園 (Aba's Healthy Food)", 
    catchphrase: "Redefining the Digital Dining Experience with AI and Boutique Aesthetics.",
    category: 'FULL-STACK / AI / UI', 
    img: 'https://images.unsplash.com/photo-1569058242253-92a9c71f9867?auto=format&fit=crop&q=80&w=1200&h=1600',
    tech: ['React 18', 'TypeScript', 'Tailwind', 'Gemini API', 'Recharts'],
    details: {
      role: "Full-stack Developer / UI Designer",
      challenge: "解決健康飲食中的「資訊疲勞」，讓選餐不再是數學題。",
      action: "整合 Gemini API 實現智能助手，導入 Bento Grid 佈局與微互動音效，使用 Recharts 製作數據儀表板。",
      result: "成功將訂餐流程轉化為「互動式健康管理」，展現跨領域技術整合能力。"
    }
  },
  { 
    id: '02', 
    title: 'MBTI Interactive Analytics', 
    catchphrase: "Breaking the Static: Engaging Personality Analytics.",
    category: 'WEB / INTERACTIVE', 
    img: 'https://picsum.photos/seed/mbti/1200/1600',
    tech: ['React', 'JavaScript', 'Vercel', 'CSS Animation'],
    details: {
      role: "Front-end Developer / UX Designer",
      challenge: "傳統 MBTI 或性格測驗多為靜態表單，使用者需要長時間填寫且缺乏即時回饋，導致體驗單調、完成率偏低。",
      action: "重新設計測驗流程為「分段式互動流程」，導入動態轉場與即時回饋，並透過色彩配置強化沉浸感。",
      result: "成功將傳統靜態測驗轉化為具互動性的數位體驗，提升完成動機，並建立從「功能」轉向「體驗設計」的思維。"
    }
  },
  { 
    id: '03', 
    title: 'CNN Image Recognition', 
    catchphrase: "Decoding Pixels: The Logic Behind Visual Intelligence.",
    category: 'AI / DEEP LEARNING', 
    img: 'https://picsum.photos/seed/cnn/1200/1600',
    tech: ['Python', 'TensorFlow', 'NumPy', 'Matplotlib'],
    details: {
      role: "AI Developer / Machine Learning Practitioner",
      challenge: "機器學習理論較為抽象，初學者難以將數學模型轉化為實際系統，且圖像辨識涉及多個複雜環節。",
      action: "設計實作 CNN 模型（卷積/池化層），建立資料處理流水線，並透過 Matplotlib 將訓練過程視覺化。",
      result: "成功建立可運作的圖像分類模型，掌握深度學習開發全流程，為未來 AI 整合打下基礎。"
    }
  },
];

export const Portfolio: React.FC = () => {
  const { t } = useLanguage();
  const targetRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = React.useState<typeof projects[number] | null>(null);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);
  
  // Skew effect based on scroll velocity
  const scrollVelocity = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const skewX = useTransform(scrollYProgress, [0, 1], [0, -5]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-brutal-black">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        {/* Background Large Text with Overlap Effect */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <motion.h2 
            style={{ x: useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]) }}
            className="text-[30vw] font-bold opacity-[0.03] whitespace-nowrap leading-none select-none"
          >
            {t('selected_works')} {t('selected_works')}
          </motion.h2>
        </div>

        <motion.div 
          style={{ x, skewX }} 
          className="flex gap-16 lg:gap-32 px-12 lg:px-48 relative z-10"
        >
          {projects.map((project) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* Project Detail Overlay */}
      <AnimatePresence mode="wait">
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
            onNext={() => {
              const currentIndex = projects.findIndex(p => p.id === selectedProject.id);
              const nextIndex = (currentIndex + 1) % projects.length;
              setSelectedProject(projects[nextIndex]);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

interface ProjectCardProps {
  project: typeof projects[number];
  onClick: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, onClick }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02, rotateY: 5 }}
      className="relative group w-[80vw] lg:w-[600px] h-[60vh] lg:h-[70vh] flex-shrink-0 cursor-pointer"
      onClick={onClick}
    >
      <div className="absolute -top-12 left-0 flex items-baseline gap-4">
        <span className="font-mono text-4xl opacity-20">{project.id}</span>
        <span className="font-mono text-[10px] tracking-[0.3em] opacity-40 uppercase">
          {project.category}
        </span>
      </div>
      
      <div className="relative w-full h-full overflow-hidden border border-brutal-white/10 bg-brutal-black transition-all duration-1000 group-hover:border-brutal-white/40">
        {/* Custom Visuals based on Project ID */}
        {project.id === '02' && <MBTRubyVisual />}
        {project.id === '01' && <AbaFoodVisual />}
        {project.id === '03' && <CNNVisual />}
        
        {/* Magazine Style Typography Overlay */}
        <div className="absolute inset-0 p-6 lg:p-12 flex flex-col justify-between pointer-events-none z-20">
          <div className="overflow-hidden">
            <motion.h3 
              initial={{ y: "100%" }}
              whileInView={{ y: 0 }}
              className="text-4xl lg:text-8xl font-bold tracking-tighter leading-[0.8] mb-4 drop-shadow-lg"
            >
              {project.title.split(' ').map((word, i) => (
                <span key={i} className="block">{word}</span>
              ))}
            </motion.h3>
          </div>
          
          <div className="max-w-xs">
            <p className="font-mono text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 bg-black/20 backdrop-blur-sm p-2">
              &gt; {project.catchphrase}
            </p>
          </div>
        </div>

        {/* Bento Grid Overlay */}
        <div className="absolute top-8 right-8 flex flex-wrap gap-2 max-w-[200px] justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20">
          {project.tech.map((t, i) => (
            <span key={i} className="px-2 py-1 bg-brutal-white text-brutal-black font-mono text-[8px] font-bold">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="absolute -bottom-8 right-0 flex items-center gap-4 opacity-40 group-hover:opacity-100 transition-opacity">
        <span className="font-mono text-[10px]">VIEW_PROJECT_DETAILS</span>
        <div className="w-12 h-[1px] bg-brutal-white" />
      </div>
    </motion.div>
  );
};

// --- Custom Visual Components ---

const MBTRubyVisual = () => (
  <div className="absolute inset-0 bg-[#F5F5F5] flex items-center justify-center overflow-hidden">
    <motion.div 
      animate={{ 
        y: [0, -30, 0],
        rotateY: [0, 360]
      }}
      transition={{ 
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        rotateY: { duration: 15, repeat: Infinity, ease: "linear" }
      }}
      className="relative w-48 h-48 preserve-3d"
    >
      {/* 3D Cube Simulation */}
      <div className="absolute inset-0 bg-[#E0115F]/90 backdrop-blur-md border-2 border-white/30 shadow-[0_0_60px_rgba(224,17,95,0.4)] flex items-center justify-center">
        <div className="relative w-full h-full flex items-center justify-center">
          <span className="text-white font-bold text-5xl tracking-tighter">MBTI</span>
          {/* Flickering Letters on Surface */}
          {['E','N','F','P','I','S','T','J'].map((l, i) => (
            <motion.span 
              key={i}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0.8, 1.2, 0.8]
              }}
              transition={{ 
                duration: 0.5, 
                delay: Math.random() * 5, 
                repeat: Infinity,
                repeatDelay: Math.random() * 2
              }}
              className="absolute text-white/40 font-mono text-lg font-bold"
              style={{ 
                top: `${Math.random() * 80 + 10}%`, 
                left: `${Math.random() * 80 + 10}%` 
              }}
            >
              {l}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
    {/* Soft Contact Shadow */}
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: [0.1, 0.05, 0.1]
      }}
      transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-20 w-40 h-6 bg-black/20 blur-2xl rounded-full" 
    />
  </div>
);

const AbaFoodVisual = () => (
  <div className="absolute inset-0 bg-black overflow-hidden group">
    <img 
      src="https://images.unsplash.com/photo-1569058242253-92a9c71f9867?auto=format&fit=crop&q=80&w=1200&h=1600" 
      alt="Bento Food" 
      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100 brightness-75 group-hover:brightness-100"
      referrerPolicy="no-referrer"
    />
    {/* 1px Bento Grid Overlay */}
    <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 pointer-events-none">
      {Array.from({ length: 16 }).map((_, i) => (
        <div key={i} className="border-[0.5px] border-white/10 group-hover:border-white/40 group-hover:shadow-[inset_0_0_10px_rgba(255,255,255,0.1)] transition-all duration-500" />
      ))}
    </div>
    {/* AI Scanning Dot & Line */}
    <motion.div 
      animate={{ 
        top: ["0%", "100%", "0%"],
      }}
      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
      className="absolute left-0 right-0 h-[1px] bg-[#00ffff]/30 shadow-[0_0_15px_#00ffff] z-10"
    />
    <motion.div 
      animate={{ 
        top: ["10%", "90%", "10%"],
        left: ["10%", "90%", "10%"]
      }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      className="absolute w-3 h-3 bg-[#00ffff] rounded-full shadow-[0_0_20px_#00ffff] z-20"
    />
    <div className="absolute top-6 left-6 font-mono text-[10px] text-[#00ffff] opacity-0 group-hover:opacity-100 transition-opacity tracking-widest">
      [ GEMINI_AI_ANALYSIS_ACTIVE ]
    </div>
  </div>
);

const CNNVisual = () => (
  <div className="absolute inset-0 bg-[#0A0A0A] flex flex-col items-center justify-center overflow-hidden">
    {/* Film Reel / Slot Machine Effect */}
    <motion.div 
      animate={{ y: [0, -1000] }}
      transition={{ 
        duration: 20, 
        repeat: Infinity, 
        ease: "linear" 
      }}
      whileHover={{ y: -2000, transition: { duration: 2 } }}
      className="flex flex-col gap-12 py-20"
    >
      {[7, 3, 9, 1, 5, 0, 4, 2, 8, 6, 7, 3, 9, 1, 5].map((n, i) => (
        <div key={i} className="relative w-40 h-40 border-2 border-[#00ff00]/10 flex items-center justify-center group-hover:border-[#00ff00]/40 transition-colors bg-white/[0.02]">
          <span className="text-[#00ff00] font-mono text-7xl opacity-30 group-hover:opacity-100 transition-opacity">{n}</span>
          {/* Bounding Box Corners */}
          <div className="absolute -top-1 -left-1 w-6 h-6 border-t-2 border-l-2 border-[#00ff00]" />
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-[#00ff00]" />
          {/* Confidence Label */}
          <div className="absolute top-2 right-2 font-mono text-[9px] text-[#00ff00] opacity-0 group-hover:opacity-80 bg-black/60 px-1">
            DIGIT: {n} | CONF: 99.8%
          </div>
        </div>
      ))}
    </motion.div>
    {/* Film Grain & Scanlines */}
    <div className="absolute inset-0 pointer-events-none opacity-30 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(0,255,0,0.05),rgba(0,255,0,0.02),rgba(0,255,0,0.05))] bg-[length:100%_3px,4px_100%]" />
    <div className="absolute inset-0 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
  </div>
);

const ProjectDetail: React.FC<{ 
  project: typeof projects[number], 
  onClose: () => void,
  onNext: () => void 
}> = ({ project, onClose, onNext }) => {
  return (
    <motion.div 
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "-100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 z-[100] bg-brutal-black overflow-y-auto scrollbar-hide"
    >
      <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left: Visuals */}
        <div className="w-full lg:w-1/2 h-[50vh] lg:h-screen sticky top-0 bg-brutal-white/[0.02] border-r border-brutal-white/10 z-10">
          {project.id === '02' && <MBTRubyVisual />}
          {project.id === '01' && <AbaFoodVisual />}
          {project.id === '03' && <CNNVisual />}
          <div className="absolute inset-0 bg-gradient-to-r from-brutal-black to-transparent pointer-events-none" />
          
          <button 
            onClick={onClose}
            className="absolute top-8 left-8 lg:top-12 lg:left-12 z-[110] font-mono text-sm hover:line-through flex items-center gap-4 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10"
          >
            <span className="text-2xl">←</span> BACK_TO_ARCHIVE
          </button>
        </div>

        {/* Right: Content (Magazine Layout) */}
        <div className="w-full lg:w-1/2 p-6 lg:p-24 space-y-16 lg:space-y-24 bg-brutal-black">
          <header className="space-y-8">
            <div className="flex items-center gap-4 font-mono text-xs opacity-40">
              <span>PROJECT_{project.id}</span>
              <div className="w-8 h-[1px] bg-brutal-white/20" />
              <span>{project.category}</span>
            </div>
            <h2 className="text-5xl lg:text-[10vw] font-bold tracking-tighter leading-none">
              {project.title}
            </h2>
            <p className="text-xl lg:text-3xl font-light opacity-60 max-w-xl italic">
              "{project.catchphrase}"
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-brutal-white/10 pt-12">
            <div className="space-y-2">
              <span className="font-mono text-[10px] opacity-40 uppercase">Role</span>
              <p className="font-bold">{project.details.role}</p>
            </div>
            <div className="space-y-2">
              <span className="font-mono text-[10px] opacity-40 uppercase">Technology</span>
              <div className="flex flex-wrap gap-2">
                {project.tech.map(t => (
                  <span key={t} className="text-xs border border-brutal-white/20 px-2 py-1">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-12 lg:space-y-16">
            <section className="space-y-4">
              <h4 className="font-mono text-xs text-[#ff00ff] uppercase tracking-widest">01 / The Challenge</h4>
              <p className="text-lg lg:text-2xl leading-relaxed opacity-80">
                {project.details.challenge}
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="font-mono text-xs text-[#00ffff] uppercase tracking-widest">02 / The Action</h4>
              <p className="text-lg lg:text-2xl leading-relaxed opacity-80">
                {project.details.action}
              </p>
            </section>

            <section className="space-y-4">
              <h4 className="font-mono text-xs text-[#00ff00] uppercase tracking-widest">03 / The Result</h4>
              <p className="text-lg lg:text-2xl leading-relaxed opacity-80">
                {project.details.result}
              </p>
            </section>

            {/* Bento Grid Visual for Aba's Healthy Food */}
            {project.id === '01' && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-12">
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ffff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">AI_NUTRITION_ASSISTANT</span>
                  <p className="text-lg font-bold">整合 Gemini API 實現智能讀餐與個人化建議</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#ff00ff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">DATA_VIZ</span>
                  <p className="text-lg font-bold">Recharts 儀表板</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ff00] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">UX_SOUND</span>
                  <p className="text-lg font-bold">微互動音效系統</p>
                </div>
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-brutal-white/40 transition-colors">
                  <span className="font-mono text-[10px] opacity-40">LAYOUT</span>
                  <p className="text-lg font-bold">Bento Grid 佈局實踐</p>
                </div>
              </div>
            )}

            {/* Bento Grid Visual for MBTI Interactive Analytics */}
            {project.id === '02' && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-12">
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ffff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">INTERACTIVE_UX</span>
                  <p className="text-lg font-bold">分段式互動流程，降低填答疲勞感</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#ff00ff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">DEPLOYMENT</span>
                  <p className="text-lg font-bold">Vercel 高效部署</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ff00] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">EMOTION_DESIGN</span>
                  <p className="text-lg font-bold">沉浸式色彩與動畫</p>
                </div>
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-brutal-white/40 transition-colors">
                  <span className="font-mono text-[10px] opacity-40">RESULT_DRIVEN</span>
                  <p className="text-lg font-bold">顯著提升測驗完測率</p>
                </div>
              </div>
            )}

            {/* Bento Grid Visual for CNN Image Recognition */}
            {project.id === '03' && (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 pt-12">
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ffff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">MODEL_ARCH</span>
                  <p className="text-lg font-bold">手動設計卷積層與池化層架構</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#ff00ff] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">PIPELINE</span>
                  <p className="text-lg font-bold">資料清理與標準化流水線</p>
                </div>
                <div className="h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-[#00ff00] transition-colors">
                  <span className="font-mono text-[10px] opacity-40">VISUALIZATION</span>
                  <p className="text-lg font-bold">Matplotlib 效能分析圖表</p>
                </div>
                <div className="col-span-2 h-48 bg-brutal-white/[0.03] border border-brutal-white/10 p-6 flex flex-col justify-between group hover:border-brutal-white/40 transition-colors">
                  <span className="font-mono text-[10px] opacity-40">AI_FOUNDATION</span>
                  <p className="text-lg font-bold">掌握深度學習完整開發生命週期</p>
                </div>
              </div>
            )}
          </div>

          <footer className="pt-24 border-t border-brutal-white/10 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
             <button 
              onClick={onNext}
              className="group flex items-center gap-4 text-3xl lg:text-4xl font-bold hover:text-[#00ffff] transition-colors text-left"
            >
              NEXT_PROJECT <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>
            <div className="font-mono text-[10px] opacity-20">
              © 2026_TERMINAL_01
            </div>
          </footer>
        </div>
      </div>
    </motion.div>
  );
};
