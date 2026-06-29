import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Search, ClipboardList, PenTool, Code2, FlaskConical, Rocket, Wrench } from 'lucide-react';

const steps = [
  { icon: Search, number: '01', title: 'Discovery', desc: 'Deep-dive into your business goals, target audience, and project requirements. No assumptions — just clarity.' },
  { icon: ClipboardList, number: '02', title: 'Planning', desc: 'Architecture design, tech stack selection, project timeline, and deliverable milestones.' },
  { icon: PenTool, number: '03', title: 'UI Design', desc: 'Wireframes and high-fidelity prototypes crafted to convert — reviewed and refined until perfect.' },
  { icon: Code2, number: '04', title: 'Development', desc: 'Clean, modular code built with modern best practices. Regular progress updates throughout.' },
  { icon: FlaskConical, number: '05', title: 'Testing', desc: 'Rigorous QA across devices, browsers, and edge cases. Performance and accessibility validation.' },
  { icon: Rocket, number: '06', title: 'Deployment', desc: 'Smooth launch with zero downtime, monitoring setup, and post-go-live verification.' },
  { icon: Wrench, number: '07', title: 'Maintenance', desc: 'Ongoing support, updates, feature additions, and performance tuning — we stay with you.' },
];

export function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="process" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[600px] bg-primary/8 rounded-full blur-[160px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">How It Works</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            The <span className="text-gradient">Development Process</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            A battle-tested process that delivers predictable results. No surprises, no delays.
          </p>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical connecting line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-primary/20 to-transparent -translate-x-1/2 pointer-events-none hidden md:block" />

          <div className="flex flex-col gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Card — desktop only */}
                <div className={`hidden md:block md:w-[calc(50%-48px)] glass-card rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 ${i % 2 === 0 ? 'md:mr-12' : 'md:ml-12'}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-4xl font-bold text-primary/20">{step.number}</span>
                    <div className="w-9 h-9 rounded-lg bg-primary/20 flex items-center justify-center">
                      <step.icon size={18} className="text-primary" />
                    </div>
                  </div>
                  <h3 className="text-white font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>

                {/* Center node */}
                <div className="absolute left-1/2 top-8 -translate-x-1/2 hidden md:flex w-12 h-12 rounded-full bg-primary/20 border-2 border-primary/50 items-center justify-center z-10 shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                  <step.icon size={18} className="text-primary" />
                </div>

                {/* Mobile step indicator */}
                <div className="shrink-0 md:hidden w-10 h-10 rounded-full bg-primary/20 border-2 border-primary/50 flex items-center justify-center">
                  <span className="text-primary text-xs font-bold">{i + 1}</span>
                </div>

                {/* Mobile card wrapper */}
                <div className="flex-1 md:hidden glass-card rounded-2xl p-5 hover:border-primary/40 transition-all duration-300">
                  <h3 className="text-white font-bold text-base mb-1">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
