import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

const projects = [
  { id: '01', title: 'NEON_GENESIS', category: 'DIGITAL_ART', img: 'https://picsum.photos/seed/neon/800/1000' },
  { id: '02', title: 'CYBER_PUNK', category: 'UI_DESIGN', img: 'https://picsum.photos/seed/cyber/800/1000' },
  { id: '03', title: 'BRUTAL_ARCH', category: 'ARCHITECTURE', img: 'https://picsum.photos/seed/arch/800/1000' },
  { id: '04', title: 'DATA_STREAM', category: 'VISUALIZATION', img: 'https://picsum.photos/seed/data/800/1000' },
  { id: '05', title: 'VOID_RUNNER', category: 'MOTION', img: 'https://picsum.photos/seed/void/800/1000' },
];

export const Portfolio: React.FC = () => {
  const { t } = useLanguage();
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-80%"]);

  return (
    <section ref={targetRef} className="relative h-[400vh] bg-brutal-black">
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-8 lg:gap-12 px-8 lg:px-24">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
        
        {/* Background Large Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 pointer-events-none">
          <h2 className="text-[20vw] font-bold opacity-[0.02] whitespace-nowrap leading-none">
            {t('selected_works')}_{t('selected_works')}
          </h2>
        </div>
      </div>
    </section>
  );
};

interface ProjectCardProps {
  project: typeof projects[number];
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.02 }}
      className="relative group w-[85vw] lg:w-[400px] h-[500px] lg:h-[550px] flex-shrink-0"
    >
      <div className="absolute -top-8 left-0 font-mono text-[10px] tracking-widest opacity-40">
        PROJECT_{project.id} // {project.category}
      </div>
      
      <div className="relative w-full h-full overflow-hidden border border-brutal-white/20 grayscale hover:grayscale-0 transition-all duration-700">
        <img 
          src={project.img} 
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
          <h3 className="text-4xl font-bold tracking-tighter mb-2">{project.title}</h3>
          <p className="font-mono text-xs opacity-60">VIEW_DETAILS_01</p>
        </div>
      </div>

      <div className="absolute -bottom-12 right-0 text-right">
        <span className="text-6xl font-bold opacity-10 group-hover:opacity-30 transition-opacity">
          {project.id}
        </span>
      </div>
    </motion.div>
  );
};
