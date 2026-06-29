import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = [
  {
    q: 'What services does ThinkOnCode offer?',
    a: 'ThinkOnCode offers a comprehensive range of digital services including website development, mobile app development (iOS & Android), AI automation, UI/UX design, SEO optimization, e-commerce solutions, API development, dashboard creation, AI chatbots, WhatsApp automation, custom CRM systems, and ongoing website maintenance.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'Project timelines vary based on complexity. A standard landing page typically takes 1-2 weeks, a full website 3-6 weeks, and complex apps or AI integrations 8-16 weeks. After our discovery call, I provide a detailed timeline tailored to your specific project.',
  },
  {
    q: 'How is pricing determined?',
    a: 'Pricing is based on project scope, complexity, and timeline. Starter projects begin at $499, professional solutions at $999, and enterprise projects are priced custom after a consultation. I provide a detailed quote after understanding your requirements — no hidden fees.',
  },
  {
    q: 'What technologies do you use?',
    a: 'The primary stack includes React, Next.js, TypeScript, Node.js, and Tailwind CSS for web; React Native for mobile; PostgreSQL and MongoDB for databases; and OpenAI, LangChain, and n8n for AI automation. The technology choice always aligns with your business requirements.',
  },
  {
    q: 'How many revision rounds are included?',
    a: 'All plans include unlimited revision rounds during the design phase and 3 revision rounds during development. Once the project is live, additional changes are covered under the support plan or billed separately based on scope.',
  },
  {
    q: 'Do you provide post-launch support?',
    a: 'Absolutely. Starter plans include 1 month of post-launch support, Professional plans include 3 months, and Enterprise plans include 12 months with priority response. Long-term maintenance retainer packages are also available for ongoing needs.',
  },
  {
    q: 'How do I get started?',
    a: 'Simply click "Book Consultation" or reach out via the contact form below. We\'ll schedule a free 30-minute discovery call to understand your goals, discuss your project, and determine the best approach. After the call, you\'ll receive a detailed proposal within 24-48 hours.',
  },
  {
    q: 'How will we communicate during the project?',
    a: 'You\'ll have full transparency throughout the project. Communication happens via email, WhatsApp, or scheduled video calls. You\'ll receive weekly progress updates, access to staging environments for review, and a dedicated project timeline document shared at kickoff.',
  },
];

export function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="faq" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/2 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none -translate-y-1/2" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Got Questions?</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Everything you need to know before we start building.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="glass-card rounded-2xl border border-white/5 px-6 overflow-hidden data-[state=open]:border-primary/30 transition-all duration-300"
                data-testid={`faq-item-${i}`}
              >
                <AccordionTrigger className="text-white text-left font-medium py-5 hover:text-primary hover:no-underline transition-colors">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-400 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
