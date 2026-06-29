import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ['All', 'Website', 'Mobile App', 'AI', 'Dashboard', 'E-Commerce'];

const projects = [
  {
    id: 1, title: 'Portfolio Website',
    category: 'Website',
    gradient: 'from-purple-600 via-violet-600 to-indigo-700',
    stack: ['React', 'Next.js', 'Tailwind', 'Framer'],
    desc: 'Award-winning portfolio with premium animations, glassmorphism, and smooth scroll effects.',
  },
  {
    id: 2, title: 'Restaurant Website',
    category: 'Website',
    gradient: 'from-orange-500 via-red-500 to-pink-600',
    stack: ['React', 'Tailwind', 'Node.js', 'MongoDB'],
    desc: 'Elegant fine-dining website with online reservation system and menu management.',
  },
  {
    id: 3, title: 'Real Estate Platform',
    category: 'Website',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    stack: ['Next.js', 'PostgreSQL', 'Prisma', 'Maps API'],
    desc: 'Full-featured property listing platform with advanced search and virtual tours.',
  },
  {
    id: 4, title: 'AI Chatbot System',
    category: 'AI',
    gradient: 'from-violet-500 via-purple-600 to-blue-700',
    stack: ['Python', 'OpenAI', 'LangChain', 'FastAPI'],
    desc: 'Intelligent multi-domain chatbot with context memory and RAG-powered knowledge base.',
  },
  {
    id: 5, title: 'Doctor Appointment App',
    category: 'Mobile App',
    gradient: 'from-sky-400 via-blue-500 to-indigo-600',
    stack: ['React Native', 'Node.js', 'PostgreSQL', 'Firebase'],
    desc: 'Patient-first mobile app with appointment booking, health records, and telemedicine.',
  },
  {
    id: 6, title: 'Trading Analytics Dashboard',
    category: 'Dashboard',
    gradient: 'from-amber-500 via-orange-500 to-red-500',
    stack: ['React', 'Node.js', 'WebSocket', 'Recharts'],
    desc: 'Real-time trading dashboard with live charts, portfolio tracking, and market alerts.',
  },
];

export function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All' ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-pink-500/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Selected Work</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Projects That <span className="text-gradient">Speak for Themselves</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A curated selection of projects across industries and technologies.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-[0_0_20px_rgba(139,92,246,0.4)]'
                  : 'glass-card text-gray-400 hover:text-white hover:border-primary/30'
              }`}
              data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group glass-card rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] transition-all duration-300"
                data-testid={`project-card-${project.id}`}
              >
                {/* Gradient image */}
                <div className={`relative h-48 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20"
                    style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                  <div className="absolute inset-0 bg-black/20" />
                  <div className="absolute bottom-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/40 text-white backdrop-blur-sm border border-white/20">
                      {project.category}
                    </span>
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-4 group-hover:translate-y-0">
                    <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors" data-testid={`project-demo-${project.id}`}>
                      <ExternalLink size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors" data-testid={`project-github-${project.id}`}>
                      <Github size={18} />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-colors" data-testid={`project-case-${project.id}`}>
                      <BookOpen size={18} />
                    </button>
                  </div>
                </div>
                {/* Content */}
                <div className="p-6">
                  <h3 className="text-white font-bold text-lg mb-2">{project.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-4">{project.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map(tech => (
                      <span key={tech} className="px-2 py-1 rounded-md text-xs bg-primary/10 text-primary border border-primary/20">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <Button variant="outline" size="lg" className="rounded-full border-primary/30 text-primary hover:bg-primary/10 px-8">
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
