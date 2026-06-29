import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: 20, suffix: '+', label: 'Projects Completed', description: 'Delivered across industries' },
  { value: 10, suffix: '+', label: 'Happy Clients', description: 'Worldwide partnerships' },
  { value: 3, suffix: '+', label: 'Years Experience', description: 'Crafting digital products' },
  { value: 99, suffix: '%', label: 'Client Satisfaction', description: 'Consistent excellence' },
];

function CountUp({ target, suffix, trigger }: { target: number; suffix: string; trigger: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    let start = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [trigger, target]);

  return (
    <span className="text-5xl md:text-6xl font-bold text-gradient">
      {count}{suffix}
    </span>
  );
}

export function Statistics() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="stats" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-pink-500/5 pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="glass-card rounded-2xl p-6 md:p-8 flex flex-col items-center text-center group hover:border-primary/40 transition-all duration-300"
              data-testid={`stat-${stat.label.toLowerCase().replace(/\s+/g, '-')}`}
            >
              <CountUp target={stat.value} suffix={stat.suffix} trigger={isInView} />
              <p className="text-white font-semibold text-lg mt-2">{stat.label}</p>
              <p className="text-gray-500 text-sm mt-1">{stat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
