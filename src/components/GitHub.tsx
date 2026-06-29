import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, GitFork, Circle } from 'lucide-react';
import { SiGithub } from 'react-icons/si';

const repos = [
  {
    name: 'premium-portfolio-kit',
    desc: 'Open source React + Framer Motion component kit for building luxury portfolio websites.',
    stars: 312,
    forks: 47,
    lang: 'TypeScript',
    langColor: '#3178C6',
  },
  {
    name: 'ai-chatbot-langchain',
    desc: 'Production-ready AI chatbot template with LangChain, OpenAI, and streaming responses.',
    stars: 189,
    forks: 31,
    lang: 'Python',
    langColor: '#3776AB',
  },
  {
    name: 'react-native-starter-pro',
    desc: 'Opinionated React Native starter with auth, navigation, theming, and best practices.',
    stars: 94,
    forks: 18,
    lang: 'JavaScript',
    langColor: '#F7DF1E',
  },
];

function ContributionGraph() {
  const weeks = 26;
  const days = 7;
  const intensities = ['bg-primary/10', 'bg-primary/25', 'bg-primary/45', 'bg-primary/65', 'bg-primary/90'];

  return (
    <div className="flex gap-1 overflow-x-auto">
      {[...Array(weeks)].map((_, w) => (
        <div key={w} className="flex flex-col gap-1">
          {[...Array(days)].map((_, d) => {
            const intensity = Math.random() > 0.5 ? intensities[Math.floor(Math.random() * intensities.length)] : 'bg-white/5';
            return (
              <div
                key={d}
                className={`w-3 h-3 rounded-sm ${intensity} hover:ring-1 hover:ring-primary/40 transition-all cursor-pointer`}
                title="contributions"
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export function GitHub() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="github" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Open Source</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            GitHub <span className="text-gradient">Activity</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Consistent contributions and open source projects. Code speaks louder than words.
          </p>
        </motion.div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card rounded-2xl p-6 md:p-8 mb-8"
        >
          <div className="flex items-center gap-3 mb-6">
            <SiGithub size={20} className="text-gray-400" />
            <span className="text-gray-400 text-sm">@deepakjoshi — contribution activity</span>
          </div>
          <ContributionGraph />
          <div className="flex items-center gap-2 mt-4 justify-end">
            <span className="text-gray-600 text-xs">Less</span>
            {['bg-primary/10', 'bg-primary/30', 'bg-primary/55', 'bg-primary/80', 'bg-primary'].map((c, i) => (
              <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
            ))}
            <span className="text-gray-600 text-xs">More</span>
          </div>
        </motion.div>

        {/* Repos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {repos.map((repo, i) => (
            <motion.div
              key={repo.name}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
              className="glass-card rounded-2xl p-6 hover:border-primary/40 transition-all duration-300 group cursor-pointer"
              data-testid={`repo-${i}`}
            >
              <div className="flex items-start justify-between mb-3">
                <SiGithub size={18} className="text-gray-500 group-hover:text-gray-300 transition-colors" />
                <div className="flex items-center gap-3 text-gray-500 text-xs">
                  <span className="flex items-center gap-1"><Star size={12} /> {repo.stars}</span>
                  <span className="flex items-center gap-1"><GitFork size={12} /> {repo.forks}</span>
                </div>
              </div>
              <h3 className="text-primary font-semibold text-sm mb-2">{repo.name}</h3>
              <p className="text-gray-500 text-xs leading-relaxed mb-4">{repo.desc}</p>
              <div className="flex items-center gap-2">
                <Circle size={10} style={{ color: repo.langColor }} className="fill-current" />
                <span className="text-gray-400 text-xs">{repo.lang}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
