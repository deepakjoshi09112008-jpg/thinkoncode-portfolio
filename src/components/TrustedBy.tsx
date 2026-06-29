import { motion } from 'framer-motion';

const COMPANIES = ['TechCorp', 'StartupXYZ', 'DigitalHub', 'InnovateAI', 'GlobalSystems', 'NextGenTech', 'WebSolutions', 'FutureApp'];

export function TrustedBy() {
  return (
    <section className="py-12 border-y border-white/5 bg-background/50 relative overflow-hidden">
      <div className="container mx-auto px-4 mb-8">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-widest">
          Trusted by companies worldwide
        </p>
      </div>
      
      <div className="flex w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <motion.div 
          className="flex flex-none gap-16 pr-16"
          animate={{ x: ['0%', '-100%'] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        >
          {[...COMPANIES, ...COMPANIES].map((company, i) => (
            <div 
              key={i} 
              className="text-xl md:text-2xl font-bold text-gray-700 whitespace-nowrap"
            >
              {company}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
