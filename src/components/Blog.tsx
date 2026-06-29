import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Calendar, Clock, ArrowRight, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ['All', 'React', 'AI', 'Next.js', 'Career'];

const posts = [
  {
    id: 1,
    title: 'Building Premium Portfolio Websites with Framer Motion',
    category: 'React',
    date: 'Dec 12, 2024',
    readTime: '8 min read',
    excerpt: 'A complete guide to building Awwwards-quality portfolios with glassmorphism, glow effects, and buttery smooth animations.',
    gradient: 'from-violet-600 to-indigo-700',
  },
  {
    id: 2,
    title: 'From Zero to Production: Building AI Chatbots with LangChain',
    category: 'AI',
    date: 'Nov 28, 2024',
    readTime: '12 min read',
    excerpt: 'Step-by-step guide to building production-ready AI chatbots with RAG, streaming, and multi-turn memory using LangChain.',
    gradient: 'from-pink-600 to-rose-700',
  },
  {
    id: 3,
    title: 'Next.js 15 App Router: The Complete Migration Guide',
    category: 'Next.js',
    date: 'Nov 10, 2024',
    readTime: '10 min read',
    excerpt: 'Everything you need to know to migrate from Next.js 14 to 15, including server components, caching changes, and new APIs.',
    gradient: 'from-emerald-600 to-teal-700',
  },
];

export function Blog() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section id="blog" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute left-0 bottom-0 w-[400px] h-[400px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Insights</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Latest From The <span className="text-gradient">Blog</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Thoughts on development, design, AI, and building products that matter.
          </p>
        </motion.div>

        {/* Search + categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center gap-4 mb-10"
        >
          <div className="relative flex-1 max-w-xs">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              type="search"
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 bg-card/40 backdrop-blur-sm border border-white/10 rounded-full text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-primary/40 transition-colors"
              data-testid="blog-search"
            />
          </div>
          <div className="flex gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                className="px-3 py-1.5 rounded-full text-xs font-medium glass-card text-gray-400 hover:text-white hover:border-primary/30 transition-all"
                data-testid={`blog-filter-${cat.toLowerCase()}`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="group glass-card rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-[0_0_30px_rgba(139,92,246,0.12)] transition-all duration-300 cursor-pointer"
              data-testid={`blog-post-${post.id}`}
            >
              <div className={`h-44 bg-gradient-to-br ${post.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-20"
                  style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-black/30 text-white backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-gray-600 text-xs mb-3">
                  <span className="flex items-center gap-1"><Calendar size={12} /> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={12} /> {post.readTime}</span>
                </div>
                <h3 className="text-white font-bold text-base leading-snug mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </span>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 glass-card rounded-2xl p-8 md:p-12 text-center border border-primary/20"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Stay in the <span className="text-gradient">Loop</span>
          </h3>
          <p className="text-gray-400 mb-6">Get weekly articles on development, design, and AI delivered to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 bg-card/40 border border-white/10 rounded-full text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-primary/40 transition-colors"
              data-testid="newsletter-email"
            />
            <Button className="bg-gradient-to-r from-primary to-pink-600 text-white border-0 rounded-full px-6" data-testid="newsletter-subscribe">
              Subscribe
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
