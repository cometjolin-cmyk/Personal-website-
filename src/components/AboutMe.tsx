import React, { useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';

// 3D Logic Core Component
const LogicCore = ({ progress, index }: { progress: any, index: number }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Change color and speed based on scroll phase
  const color = useTransform(
    progress,
    [0, 0.25, 0.5, 0.75, 1],
    ["#ffffff", "#ff00ff", "#00ffff", "#ffff00", "#ffffff"]
  );

  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.x = time * 0.5;
    meshRef.current.rotation.y = time * 0.3;
    
    // Pulse effect
    const scale = 1.5 + Math.sin(time * 2) * 0.1;
    meshRef.current.scale.set(scale, scale, scale);

    // Update color from motion value
    if (meshRef.current.material instanceof THREE.MeshBasicMaterial) {
      meshRef.current.material.color.set(color.get());
    }
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <octahedronGeometry args={[1, 2]} />
        <meshBasicMaterial wireframe transparent opacity={0.1} />
      </mesh>
      <Sphere args={[1.2, 32, 32]}>
        <MeshDistortMaterial
          color="#ffffff"
          speed={2}
          distort={0.4}
          radius={1}
          transparent
          opacity={0.05}
        />
      </Sphere>
    </group>
  );
};

// Hologram Avatar Component (More character-like)
const HologramAvatar = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Gentle floating
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime()) * 0.15;
    
    // Look at mouse (limited to 15 degrees)
    const targetX = (state.mouse.x * Math.PI) / 8;
    const targetY = (state.mouse.y * Math.PI) / 8;
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetX, 0.1);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -targetY, 0.1);
  });

  const materialProps = {
    wireframe: true,
    transparent: true,
    opacity: 0.6, // Increased opacity
    toneMapped: false,
  };

  return (
    <group 
      ref={groupRef}
      onPointerOver={() => setHovered(true)} 
      onPointerOut={() => setHovered(false)}
    >
      <Float speed={3} rotationIntensity={0.3} floatIntensity={0.8}>
        {/* Head */}
        <mesh position={[0, 1.3, 0]}>
          <sphereGeometry args={[0.35, 20, 20]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.8} />
        </mesh>
        {/* Torso */}
        <mesh position={[0, 0.4, 0]}>
          <boxGeometry args={[0.9, 1.3, 0.4]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.6} />
        </mesh>
        {/* Arms */}
        <mesh position={[-0.65, 0.6, 0]} rotation={[0, 0, 0.2]}>
          <boxGeometry args={[0.2, 0.9, 0.2]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.5} />
        </mesh>
        <mesh position={[0.65, 0.6, 0]} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.2, 0.9, 0.2]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.5} />
        </mesh>
        {/* Legs */}
        <mesh position={[-0.25, -0.7, 0]}>
          <boxGeometry args={[0.3, 1.1, 0.3]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.5} />
        </mesh>
        <mesh position={[0.25, -0.7, 0]}>
          <boxGeometry args={[0.3, 1.1, 0.3]} />
          <meshBasicMaterial color={hovered ? "#ff00ff" : "#00ffff"} {...materialProps} opacity={0.5} />
        </mesh>

        {/* Scanning Line Effect - More visible */}
        <gridHelper args={[6, 40, 0x00ffff, 0x00ffff]} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0.4]} />
      </Float>
      
      {hovered && (
        <mesh position={[0, 2, 0]}>
          <planeGeometry args={[1.5, 0.4]} />
          <meshBasicMaterial color="#ff00ff" transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  );
};

export const AboutMeSection: React.FC = () => {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScanning, setIsScanning] = useState(false);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const phases = useMemo(() => [
    { title: t('bio_phase_1_title'), text: t('bio_phase_1_text') },
    { title: t('bio_phase_2_title'), text: t('bio_phase_2_text') },
    { title: t('bio_phase_3_title'), text: t('bio_phase_3_text') },
    { title: t('bio_phase_4_title'), text: t('bio_phase_4_text') },
  ], [t]);

  const skills = [
    "PYTHON", "C#", "UNITY", "CYBERSECURITY", "GLASSMORPHISM", "UI/UX",
    "REACT", "TYPESCRIPT", "AI_ENGINEERING", "SYSTEM_DESIGN"
  ];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[400vh] bg-brutal-black text-brutal-white border-t border-brutal-white/20"
    >
      <div className="sticky top-0 h-[100dvh] w-full grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
        
        {/* 📍 Area 1: Identity Matrix (Left Wing) */}
        <div className="hidden lg:flex lg:col-span-3 border-r border-brutal-white/20 flex-col bg-brutal-black relative overflow-hidden">
          {/* Scanline Overlay for Left Wing */}
          <div className="absolute inset-0 pointer-events-none opacity-5 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]" />

          {/* Top Label */}
          <div className="p-8 border-b border-brutal-white/20 bg-brutal-white/[0.02]">
            <span className="font-mono text-xs font-bold tracking-widest text-[#ff00ff] drop-shadow-[0_0_8px_rgba(255,0,255,0.5)]">
              [ {t('bio_identity')} ]
            </span>
          </div>

          {/* System Info Area */}
          <div className="p-8 space-y-3 font-mono text-[10px] opacity-60 border-b border-brutal-white/20 bg-brutal-white/[0.01]">
            <div className="space-y-1">
              <span className="block opacity-40">&gt; LOCATION:</span>
              <span className="text-brutal-white block pl-4">{t('bio_location')}</span>
            </div>
            <div className="space-y-1">
              <span className="block opacity-40">&gt; STATUS:</span>
              <span className="text-brutal-white block pl-4">{t('bio_status')}</span>
            </div>
            <div className="space-y-1">
              <span className="block opacity-40">&gt; ENROLLMENT:</span>
              <span className="text-brutal-white block pl-4">{t('bio_enrollment')}</span>
            </div>
            <div className="space-y-1">
              <span className="block opacity-40">&gt; CLASS:</span>
              <span className="text-brutal-white block pl-4">{t('bio_class')}</span>
            </div>
          </div>

          {/* Bio Text Area */}
          <div className="flex-1 p-8 space-y-8 overflow-y-auto scrollbar-hide">
            <div className="space-y-2">
              <div className="font-mono text-[10px] text-[#ff00ff]">{t('bio_objective_label')}</div>
              <p className="text-sm leading-relaxed opacity-80 italic">
                &gt; {t('bio_objective_text')}
              </p>
            </div>

            <div className="space-y-4">
              <div className="font-mono text-[10px] text-[#ff00ff]">{t('bio_strengths_label')}</div>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-1">
                    <div className="text-xs font-bold">{t(`bio_strength_${i}_title`)}</div>
                    <div className="text-[11px] opacity-60 leading-snug">{t(`bio_strength_${i}_text`)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Bottom Animation: Status Pulse */}
          <div className="p-8 border-t border-brutal-white/20 bg-brutal-white/[0.02] flex flex-col items-center justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-[#00ff00] rounded-full animate-pulse shadow-[0_0_10px_#00ff00]" />
              <span className="font-mono text-[10px] tracking-widest">STATUS: ACTIVE</span>
            </div>
            <div className="font-mono text-[10px] opacity-40">
              {new Date().toLocaleTimeString()} // 0x{Math.floor(Math.random() * 0xffffff).toString(16).toUpperCase()}
            </div>
          </div>
        </div>

        {/* 📍 Area 2: Core Narrative Engine (Center Stage) */}
        <div className="col-span-1 lg:col-span-6 flex flex-col relative border-r border-brutal-white/20">
          
          {/* Mobile Identity Overlay (Visible only on mobile) */}
          <div className="lg:hidden p-4 border-b border-brutal-white/10 bg-brutal-white/[0.02] flex justify-between items-center">
            <span className="font-mono text-[10px] font-bold text-[#ff00ff]">
              [ {t('bio_identity')} ]
            </span>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-[#00ff00] rounded-full animate-pulse" />
              <span className="font-mono text-[8px] opacity-40">ACTIVE</span>
            </div>
          </div>

          {/* Background 3D Logic Core */}
          <div className="absolute inset-0 pointer-events-none z-0">
            <Canvas style={{ height: '100%', width: '100%' }}>
              <PerspectiveCamera makeDefault position={[0, 0, 5]} />
              <LogicCore progress={scrollYProgress} index={0} />
            </Canvas>
          </div>

          {/* Top: Scroll-triggered Narrative */}
          <div className="h-[45%] p-8 lg:p-12 flex flex-col justify-center relative z-10 border-b border-brutal-white/10">
            <div className="relative h-48 lg:h-64">
              {phases.map((phase, i) => (
                <PhaseText 
                  key={i} 
                  phase={phase} 
                  index={i} 
                  progress={scrollYProgress} 
                  total={phases.length}
                />
              ))}
            </div>
          </div>
          
          {/* Bottom: Interactive Avatar Hub */}
          <div 
            className="flex-1 relative flex items-center justify-center overflow-hidden group cursor-crosshair z-20"
            onMouseEnter={() => setIsScanning(true)}
            onMouseLeave={() => setIsScanning(false)}
            style={{ minHeight: '350px' }}
          >
            <div className="absolute inset-0 bg-gradient-to-t from-[#00ffff]/10 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.05)_0%,transparent_70%)] pointer-events-none" />
            
            <Canvas 
              style={{ height: '100%', width: '100%', background: 'transparent' }}
              camera={{ position: [0, 0, 5], fov: 50 }}
            >
              <ambientLight intensity={0.5} />
              <pointLight position={[10, 10, 10]} />
              <HologramAvatar />
            </Canvas>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-mono text-[8px] tracking-[0.2em] opacity-20 pointer-events-none">
              AVATAR_SYSTEM_v1.0.4_ONLINE
            </div>

            {/* Scanning UI Overlay */}
            <AnimatePresence>
              {isScanning && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center"
                >
                  <div className="w-full h-[1px] bg-[#ff00ff] absolute top-1/2 animate-[scan_2s_linear_infinite]" />
                  <div className="mt-32 font-mono text-[10px] text-[#ff00ff] tracking-[0.5em] animate-pulse">
                    [ SCANNING_BIOMETRICS... ]
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Column (3 cols) - Skills Matrix */}
        <div className="hidden lg:flex lg:col-span-3 flex-col">
          <div className="h-2/3 border-b border-brutal-white/20 relative overflow-hidden flex flex-col">
            <div className="p-8 border-b border-brutal-white/20 bg-brutal-white/[0.02]">
               <span className="font-mono text-[10px] tracking-[0.3em] opacity-40 uppercase">
                {t('skills_label')}
              </span>
            </div>
            <div className="flex-1 relative overflow-hidden">
              <motion.div 
                animate={{ y: ["0%", "-50%"] }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="flex flex-col gap-8 p-8"
              >
                {[...skills, ...skills].map((skill, i) => (
                  <div key={i} className="font-bold text-4xl tracking-tighter opacity-10 hover:opacity-100 hover:text-[#00ffff] transition-all duration-500 cursor-default">
                    {skill}
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
          
          <div className="flex-1 p-4 grid grid-cols-2 gap-2 overflow-hidden bg-brutal-white/[0.01]">
            <div className="space-y-2">
              <div className="h-32 border border-brutal-white/10 overflow-hidden grayscale hover:grayscale-0 transition-all group">
                <img src="https://picsum.photos/seed/ui1/300/400" alt="UI" className="w-full h-full object-cover opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="h-48 border border-brutal-white/10 overflow-hidden grayscale hover:grayscale-0 transition-all group">
                <img src="https://picsum.photos/seed/ui2/300/500" alt="UI" className="w-full h-full object-cover opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
            <div className="space-y-2 pt-8">
              <div className="h-48 border border-brutal-white/10 overflow-hidden grayscale hover:grayscale-0 transition-all group">
                <img src="https://picsum.photos/seed/ui3/300/500" alt="UI" className="w-full h-full object-cover opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="h-32 border border-brutal-white/10 overflow-hidden grayscale hover:grayscale-0 transition-all group">
                <img src="https://picsum.photos/seed/ui4/300/400" alt="UI" className="w-full h-full object-cover opacity-20 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

interface PhaseTextProps {
  phase: { title: string; text: string };
  index: number;
  progress: any;
  total: number;
}

const PhaseText: React.FC<PhaseTextProps> = ({ phase, index, progress, total }) => {
  const start = index / total;
  const end = (index + 1) / total;
  
  const fadeInStart = start;
  const fadeInEnd = start + (end - start) * 0.2;
  const fadeOutStart = start + (end - start) * 0.8;
  const fadeOutEnd = end;

  const opacity = useTransform(
    progress, 
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd], 
    [0, 1, 1, 0]
  );
  
  const y = useTransform(
    progress, 
    [fadeInStart, fadeInEnd, fadeOutStart, fadeOutEnd], 
    [30, 0, 0, -30]
  );

  return (
    <motion.div 
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col justify-center px-6 lg:px-0"
    >
      <h3 className="text-xl lg:text-2xl font-mono font-bold text-[#ff00ff] mb-4 drop-shadow-[0_0_5px_rgba(255,0,255,0.3)]">
        {phase.title}
      </h3>
      <p className="text-base lg:text-lg font-sans opacity-90 leading-relaxed max-w-xl border-l-2 border-[#ff00ff] pl-4 lg:pl-6 py-2 bg-gradient-to-r from-[#ff00ff]/5 to-transparent">
        {phase.text}
      </p>
    </motion.div>
  );
};
