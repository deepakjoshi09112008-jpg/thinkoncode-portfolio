import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiMongodb, SiPostgresql, SiFirebase, SiSupabase,
  SiTailwindcss, SiRedux, SiPython, SiOpenai, SiDocker, SiGit,
  SiVercel, SiCloudflare
} from 'react-icons/si';
import { Cloud } from 'lucide-react';

const techs = [
  { icon: SiHtml5, name: 'HTML5', color: '#E34F26' },
  { icon: SiCss, name: 'CSS3', color: '#1572B6' },
  { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { icon: SiTypescript, name: 'TypeScript', color: '#3178C6' },
  { icon: SiReact, name: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, name: 'Next.js', color: '#ffffff' },
  { icon: SiReact, name: 'React Native', color: '#61DAFB' },
  { icon: SiNodedotjs, name: 'Node.js', color: '#339933' },
  { icon: SiExpress, name: 'Express', color: '#ffffff' },
  { icon: SiMongodb, name: 'MongoDB', color: '#47A248' },
  { icon: SiPostgresql, name: 'PostgreSQL', color: '#4169E1' },
  { icon: SiFirebase, name: 'Firebase', color: '#FFCA28' },
  { icon: SiSupabase, name: 'Supabase', color: '#3ECF8E' },
  { icon: SiTailwindcss, name: 'Tailwind CSS', color: '#06B6D4' },
  { icon: SiRedux, name: 'Redux', color: '#764ABC' },
  { icon: SiPython, name: 'Python', color: '#3776AB' },
  { icon: SiOpenai, name: 'OpenAI', color: '#ffffff' },
  { icon: SiDocker, name: 'Docker', color: '#2496ED' },
  { icon: SiGit, name: 'Git', color: '#F05032' },
  { icon: Cloud, name: 'AWS', color: '#FF9900' },
  { icon: SiVercel, name: 'Vercel', color: '#ffffff' },
  { icon: SiCloudflare, name: 'Cloudflare', color: '#F48120' },
];

export function TechStack() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="tech" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Tools & Technologies</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            My <span className="text-gradient">Tech Stack</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A curated arsenal of modern technologies, chosen for performance, scalability, and developer experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4">
          {techs.map((tech, i) => (
            <motion.div
              key={tech.name + i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              className="group glass-card rounded-2xl p-4 flex flex-col items-center gap-2 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.2)] transition-all duration-300 cursor-default"
              data-testid={`tech-${tech.name.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <tech.icon
                size={28}
                style={{ color: tech.color }}
                className="transition-transform duration-300 group-hover:scale-110"
              />
              <span className="text-gray-400 text-xs text-center font-medium leading-tight">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
