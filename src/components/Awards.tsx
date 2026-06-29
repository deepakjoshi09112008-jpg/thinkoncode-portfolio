import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Trophy, Medal, Star } from 'lucide-react';

const awards = [
  {
    icon: Trophy,
    title: 'Top Freelancer 2024',
    issuer: 'Upwork Platform',
    year: '2024',
    desc: 'Recognized as a top-rated developer with 100% job success and exceptional client reviews.',
    gradient: 'from-amber-400 to-orange-500',
  },
  {
    icon: Medal,
    title: 'Best UI Portfolio Award',
    issuer: 'Awwwards Community',
    year: '2023',
    desc: 'Portfolio design recognized for outstanding visual quality, animation, and user experience.',
    gradient: 'from-primary to-pink-600',
  },
  {
    icon: Star,
    title: 'Rising Developer Award',
    issuer: 'Dev.to Community',
    year: '2023',
    desc: 'Community recognition for consistent high-quality open source contributions and tutorials.',
    gradient: 'from-cyan-400 to-blue-600',
  },
];

export function Awards() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="awards" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/6 rounded-full blur-[160px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Recognition</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Awards & <span className="text-gradient">Honors</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group glass-card rounded-2xl p-8 text-center hover:border-primary/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] transition-all duration-300"
              data-testid={`award-${i}`}
            >
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${award.gradient} flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                <award.icon size={28} className="text-white" />
              </div>
              <span className="text-xs text-gray-600 font-mono">{award.year}</span>
              <h3 className="text-white font-bold text-lg mt-1 mb-1">{award.title}</h3>
              <p className={`text-sm font-medium mb-3 bg-gradient-to-r ${award.gradient} bg-clip-text text-transparent`}>{award.issuer}</p>
              <p className="text-gray-500 text-sm leading-relaxed">{award.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
