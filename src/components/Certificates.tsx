import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

const certs = [
  {
    title: 'Full Stack Development Certification',
    issuer: 'Meta Professional Certificate',
    date: 'December 2023',
    gradient: 'from-blue-600 to-indigo-700',
    skills: ['React', 'Node.js', 'Databases', 'APIs'],
  },
  {
    title: 'React Advanced Certification',
    issuer: 'Scrimba & Zero to Mastery',
    date: 'August 2023',
    gradient: 'from-cyan-500 to-blue-600',
    skills: ['Advanced Hooks', 'Performance', 'Testing', 'Architecture'],
  },
  {
    title: 'AI & Machine Learning Foundations',
    issuer: 'DeepLearning.AI',
    date: 'March 2024',
    gradient: 'from-violet-600 to-purple-700',
    skills: ['LLMs', 'Prompt Engineering', 'LangChain', 'RAG'],
  },
];

export function Certificates() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="certificates" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Credentials</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Certificates & <span className="text-gradient">Qualifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {certs.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="group glass-card rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300"
              data-testid={`cert-${i}`}
            >
              <div className={`h-2 bg-gradient-to-r ${cert.gradient}`} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center`}>
                    <Award size={22} className="text-white" />
                  </div>
                  <button className="text-gray-600 hover:text-primary transition-colors">
                    <ExternalLink size={16} />
                  </button>
                </div>
                <h3 className="text-white font-bold text-base mb-1 leading-snug">{cert.title}</h3>
                <p className="text-primary text-sm font-medium mb-1">{cert.issuer}</p>
                <p className="text-gray-500 text-xs mb-4">{cert.date}</p>
                <div className="flex flex-wrap gap-2">
                  {cert.skills.map(skill => (
                    <span key={skill} className="px-2 py-1 rounded-md text-xs bg-white/5 text-gray-400 border border-white/10">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
