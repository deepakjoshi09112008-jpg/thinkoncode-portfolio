import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

const ROLES = ['Full Stack Developer', 'Mobile App Developer', 'AI Automation Expert'];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setMousePos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="hero" 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
    >
      {/* Dynamic Background Spotlight */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 600px at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.15), transparent 80%)`
        }}
      />
      
      {/* Background blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-[128px] pointer-events-none animate-pulse delay-1000" />

      <div className="container mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-medium text-gray-300">Available for new projects</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
            Building Premium <br/>
            <span className="text-gradient">Websites, Mobile Apps</span> <br/>
            & AI Automations.
          </h1>

          <div className="text-xl md:text-2xl font-medium text-gray-400 h-8">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="inline-block"
            >
              {ROLES[roleIndex]}
            </motion.span>
          </div>

          <p className="text-lg text-gray-400 max-w-xl leading-relaxed">
            Hi, I am Deepak Joshi. I build premium digital products that help businesses automate processes, increase revenue, and create exceptional user experiences.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-4">
            <Button size="lg" className="bg-gradient-to-r from-primary to-pink-600 hover:from-primary/90 hover:to-pink-600/90 text-white rounded-full px-8 h-12 text-base shadow-lg shadow-primary/25 border-0">
              See Our Projects
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 h-12 text-base border-white/20 hover:bg-white/5">
              Contact Us
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative flex justify-center items-center h-[500px]"
        >
          {/* Avatar Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] border border-primary/20 rounded-full animate-[spin_10s_linear_infinite]" />
            <div className="absolute w-[350px] h-[350px] md:w-[450px] md:h-[450px] border border-pink-500/20 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
          </div>

          {/* Avatar Image Placeholder */}
          <motion.div 
            className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-primary via-purple-500 to-pink-500"
            whileHover={{ scale: 1.05, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="w-full h-full rounded-full bg-card flex items-center justify-center overflow-hidden border-4 border-background">
              <img
                src="/deepak.jpeg"
                alt="Deepak Joshi"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>
          
          {/* Floating tags */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-0 md:right-10 glass-card px-4 py-2 rounded-2xl flex items-center gap-2"
          >
            <div className="w-3 h-3 rounded-full bg-blue-500" />
            <span className="text-sm font-medium">React & Next.js</span>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-1/4 left-0 md:-left-4 glass-card px-4 py-2 rounded-2xl flex items-center gap-2"
          >
            <div className="w-3 h-3 rounded-full bg-purple-500" />
            <span className="text-sm font-medium">AI Integration</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
