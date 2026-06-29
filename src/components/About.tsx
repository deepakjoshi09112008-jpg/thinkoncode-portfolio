import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Code2, Lightbulb, Heart, Globe } from 'lucide-react';

const pillars = [
  { icon: Code2, label: 'Clean Code', desc: 'Every line intentional' },
  { icon: Lightbulb, label: 'Innovation', desc: 'AI-first approach' },
  { icon: Heart, label: 'Partnership', desc: 'Long-term relationships' },
  { icon: Globe, label: 'Global Reach', desc: 'International clients' },
];

export function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Outer glow rings */}
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-primary via-purple-600 to-pink-500 blur-2xl opacity-30 animate-pulse" />
              <div className="relative w-full h-full rounded-3xl bg-gradient-to-br from-primary/20 to-pink-500/20 border border-primary/20 overflow-hidden glass-card">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 mx-auto rounded-full overflow-hidden border-4 border-primary/40 mb-4">
                      <img src="/deepak.jpeg" alt="Deepak Joshi" className="w-full h-full object-cover object-top" />
                    </div>
                    <p className="text-gradient font-bold text-xl">Deepak Joshi</p>
                    <p className="text-gray-400 text-sm mt-1">Full Stack Developer</p>
                  </div>
                </div>
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-10"
                  style={{ backgroundImage: 'radial-gradient(circle, rgba(139,92,246,0.5) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
              </div>

              {/* Floating badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-6 glass-card px-4 py-3 rounded-2xl border border-primary/30"
              >
                <p className="text-xs text-gray-400">Currently</p>
                <p className="text-sm font-semibold text-primary">Open to work</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-6 -left-6 glass-card px-4 py-3 rounded-2xl border border-primary/30"
              >
                <p className="text-xs text-gray-400">Based in</p>
                <p className="text-sm font-semibold text-white">Punjab, India</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-6"
          >
            <div>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase">About Me</span>
              <h2 className="text-3xl md:text-5xl font-bold text-white mt-2 leading-tight">
                Crafting Digital <br/><span className="text-gradient">Experiences</span> That Matter
              </h2>
            </div>

            <p className="text-gray-400 text-lg leading-relaxed">
              I'm Deepak Joshi — a developer who believes software should be as beautiful as it is powerful. ThinkOnCode was born from a simple conviction: businesses deserve digital products that don't just work, but truly impress.
            </p>

            <p className="text-gray-400 leading-relaxed">
              With expertise spanning full-stack web development, mobile apps, and AI automation, I help ambitious businesses transform their digital presence. From sleek landing pages to complex enterprise platforms, I build with precision, passion, and an obsession for quality.
            </p>

            <p className="text-gray-400 leading-relaxed">
              What sets ThinkOnCode apart is the long-term partnership approach. I don't just deliver a project and disappear — I become a trusted technology partner, supporting businesses as they grow, evolve, and scale.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-4">
              {pillars.map((pillar, i) => (
                <motion.div
                  key={pillar.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                  className="glass-card rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                    <pillar.icon size={18} className="text-primary" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{pillar.label}</p>
                    <p className="text-gray-500 text-xs">{pillar.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
