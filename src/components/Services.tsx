import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Globe, Smartphone, Bot, Palette, Layout, Building2,
  ShoppingCart, Search, Code2, LayoutDashboard, MessageSquare,
  Zap, Database, Wrench
} from 'lucide-react';

const services = [
  { icon: Globe, title: 'Website Development', desc: 'High-performance websites built with modern frameworks and best practices.' },
  { icon: Smartphone, title: 'Mobile App Development', desc: 'Cross-platform apps for iOS and Android with React Native.' },
  { icon: Bot, title: 'AI Automation', desc: 'Intelligent automation systems that save time and increase efficiency.' },
  { icon: Palette, title: 'UI/UX Design', desc: 'Beautiful, intuitive interfaces that users love to interact with.' },
  { icon: Layout, title: 'Landing Pages', desc: 'Conversion-optimized pages that turn visitors into customers.' },
  { icon: Building2, title: 'Business Websites', desc: 'Professional corporate websites that establish credibility and trust.' },
  { icon: ShoppingCart, title: 'E-Commerce Development', desc: 'Scalable online stores with seamless checkout experiences.' },
  { icon: Search, title: 'SEO Optimization', desc: 'Rank higher on search engines and drive organic traffic growth.' },
  { icon: Code2, title: 'API Development', desc: 'Robust, secure REST and GraphQL APIs for any application.' },
  { icon: LayoutDashboard, title: 'Dashboard Development', desc: 'Data-rich admin panels and analytics dashboards.' },
  { icon: MessageSquare, title: 'AI Chatbots', desc: 'Intelligent conversational bots powered by the latest AI models.' },
  { icon: Zap, title: 'WhatsApp Automation', desc: 'Automated WhatsApp workflows for marketing and customer support.' },
  { icon: Database, title: 'Custom CRM', desc: 'Tailor-made CRM systems built around your business workflows.' },
  { icon: Wrench, title: 'Website Maintenance', desc: 'Ongoing support, updates, and performance optimization.' },
];

export function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="services" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-[400px] h-[400px] bg-pink-500/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">What We Build</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Services That <span className="text-gradient">Drive Results</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            From concept to launch, we deliver end-to-end digital solutions that help your business thrive.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group glass-card rounded-2xl p-6 hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.15)] transition-all duration-300 cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
              onMouseMove={(e) => {
                const el = e.currentTarget;
                const rect = el.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
                const y = ((e.clientY - rect.top) / rect.height - 0.5) * -12;
                el.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) scale(1.02)`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
              }}
              data-testid={`service-card-${i}`}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors duration-300">
                <service.icon size={22} className="text-primary" />
              </div>
              <h3 className="text-white font-semibold text-base mb-2">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
