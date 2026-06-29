import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Cpu, Timer, Layers, SearchCheck, Smartphone, LifeBuoy, BrainCircuit, Star } from 'lucide-react';

const reasons = [
  { icon: Cpu, title: 'Modern Technology', desc: 'Built with the latest frameworks, tools, and best practices used by top companies worldwide.' },
  { icon: Timer, title: 'Fast Delivery', desc: 'Efficient workflows and proven processes mean your project ships on time, every time.' },
  { icon: Layers, title: 'Scalable Architecture', desc: 'Code designed to grow with your business — no painful rewrites six months later.' },
  { icon: SearchCheck, title: 'SEO Optimized', desc: 'Every project ships with clean semantic HTML, optimized metadata, and performance scores that rank.' },
  { icon: Smartphone, title: 'Mobile First', desc: 'Flawless experiences on every screen size, from phones to 4K ultra-wide displays.' },
  { icon: LifeBuoy, title: 'Long Term Support', desc: 'Not just a vendor — a partner. Ongoing maintenance, updates, and support for your product.' },
  { icon: BrainCircuit, title: 'AI Integration', desc: 'Future-ready applications with intelligent automation, chatbots, and AI-powered features built in.' },
  { icon: Star, title: 'Premium UI', desc: 'Interfaces that make your competitors look outdated. Design that converts visitors into customers.' },
];

export function WhyChoose() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="why" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/3 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Why ThinkOnCode</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            The Difference Is <span className="text-gradient">In the Details</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Hundreds of developers build websites. Few build experiences. Here's what makes ThinkOnCode different.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group glass-card rounded-2xl p-6 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] transition-all duration-300"
              data-testid={`reason-${r.title.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-pink-500/20 flex items-center justify-center mb-4 group-hover:from-primary/50 group-hover:to-pink-500/30 transition-all duration-300">
                <r.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{r.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
