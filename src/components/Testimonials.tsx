import { useRef, useState, useEffect } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alexander Mitchell',
    role: 'CEO', company: 'TechVentures Inc.',
    quote: 'Deepak delivered a product that exceeded every expectation. The attention to detail, performance, and UI polish is something I haven\'t seen from any other developer. Our conversion rate increased by 40% within the first month.',
    initials: 'AM',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    id: 2,
    name: 'Sarah Chen',
    role: 'Founder', company: 'GrowthLab',
    quote: 'Working with ThinkOnCode was transformative. The AI automation solution cut our manual processing time by 80%. Deepak understands not just code, but business. Rare combination.',
    initials: 'SC',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    id: 3,
    name: 'Marcus Rivera',
    role: 'CTO', company: 'FinStack Solutions',
    quote: 'The trading dashboard Deepak built is the backbone of our business. Rock solid, beautifully designed, and delivered ahead of schedule. Would not work with anyone else for our next project.',
    initials: 'MR',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'Product Manager', company: 'HealthBridge',
    quote: 'Our doctor appointment app became the highest-rated health app in our region within 3 months of launch. Deepak\'s mobile expertise and commitment to user experience made all the difference.',
    initials: 'PS',
    gradient: 'from-violet-500 to-purple-600',
  },
];

export function Testimonials() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonials" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute right-0 top-1/4 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Client Stories</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            What Clients <span className="text-gradient">Are Saying</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="glass-card rounded-2xl p-8 md:p-12 border border-primary/20"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-gray-300 text-lg md:text-xl leading-relaxed italic mb-8">
                  "{testimonials[current].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center text-white font-bold`}>
                    {testimonials[current].initials}
                  </div>
                  <div>
                    <p className="text-white font-semibold">{testimonials[current].name}</p>
                    <p className="text-gray-500 text-sm">{testimonials[current].role}, {testimonials[current].company}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-primary' : 'w-1.5 bg-gray-600'}`}
                    data-testid={`testimonial-dot-${i}`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/40 transition-all duration-300"
                  data-testid="testimonial-prev"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => setCurrent((prev) => (prev + 1) % testimonials.length)}
                  className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-white hover:border-primary/40 transition-all duration-300"
                  data-testid="testimonial-next"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
