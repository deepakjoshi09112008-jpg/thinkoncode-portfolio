import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const plans = [
  {
    name: 'Starter',
    price: '$499',
    period: 'per project',
    desc: 'Perfect for small businesses and personal projects.',
    highlighted: false,
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
      '1 month support',
      'Source code delivery',
      'Basic animations',
    ],
  },
  {
    name: 'Professional',
    price: '$999',
    period: 'per project',
    desc: 'The complete package for growing businesses.',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Up to 15 pages',
      'Premium UI/UX design',
      'Advanced SEO optimization',
      'CMS integration',
      '3 months support',
      'Performance optimization',
      'Analytics setup',
      'Custom animations',
      'API integrations',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'tailored for you',
    desc: 'Full-scale solutions for complex business needs.',
    highlighted: false,
    features: [
      'Unlimited pages',
      'Custom architecture',
      'AI/ML integrations',
      'Mobile app included',
      '12 months support',
      'Priority development',
      'Dedicated team',
      'Maintenance plan',
      'SLA guarantee',
    ],
  },
];

export function Pricing() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="pricing" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/4 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Investment</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Transparent <span className="text-gradient">Pricing</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            No hidden fees. No surprises. Just clear, honest pricing for exceptional work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`relative rounded-2xl p-8 flex flex-col transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-gradient-to-b from-primary/20 to-pink-500/10 border-2 border-primary/60 shadow-[0_0_60px_rgba(139,92,246,0.25)]'
                  : 'glass-card hover:border-primary/30'
              }`}
              data-testid={`pricing-${plan.name.toLowerCase()}`}
            >
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="px-4 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-primary to-pink-500 text-white flex items-center gap-1">
                    <Zap size={12} /> {plan.badge}
                  </span>
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-gray-300 font-semibold text-sm tracking-widest uppercase mb-2">{plan.name}</h3>
                <div className="flex items-end gap-2 mb-1">
                  <span className={`text-4xl md:text-5xl font-bold ${plan.highlighted ? 'text-gradient' : 'text-white'}`}>
                    {plan.price}
                  </span>
                </div>
                <p className="text-gray-500 text-sm">{plan.period}</p>
                <p className="text-gray-400 text-sm mt-3">{plan.desc}</p>
              </div>

              <ul className="flex flex-col gap-3 mb-8 flex-1">
                {plan.features.map(feature => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${plan.highlighted ? 'bg-primary/30' : 'bg-primary/20'}`}>
                      <Check size={12} className="text-primary" />
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button
                className={`w-full rounded-full h-12 font-semibold ${
                  plan.highlighted
                    ? 'bg-gradient-to-r from-primary to-pink-600 text-white border-0 shadow-lg shadow-primary/30 hover:shadow-primary/50'
                    : 'variant-outline border-primary/30 text-primary hover:bg-primary/10'
                }`}
                variant={plan.highlighted ? 'default' : 'outline'}
                data-testid={`pricing-cta-${plan.name.toLowerCase()}`}
              >
                {plan.name === 'Enterprise' ? 'Get a Quote' : 'Get Started'}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
