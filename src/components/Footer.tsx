import { SiGithub, SiX, SiInstagram } from 'react-icons/si';
import { Linkedin } from 'lucide-react';

const quickLinks = ['About', 'Services', 'Projects', 'Process', 'Pricing', 'Blog', 'FAQ', 'Contact'];
const services = [
  'Website Development',
  'Mobile Apps',
  'AI Automation',
  'UI/UX Design',
  'E-Commerce',
  'SEO Optimization',
  'API Development',
  'Maintenance',
];

const socials = [
  { icon: SiGithub, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: SiX, href: '#', label: 'Twitter' },
  { icon: SiInstagram, href: '#', label: 'Instagram' },
];

export function Footer() {
  const handleScroll = (id: string) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-card/30 backdrop-blur-sm border-t border-white/5 pt-16 pb-8 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <a href="#hero" className="text-2xl font-bold text-gradient tracking-tighter">
              ThinkOnCode
            </a>
            <p className="text-gray-500 text-sm leading-relaxed mt-4 max-w-xs">
              Building premium digital products that help businesses automate, scale, and create exceptional user experiences.
            </p>
            <div className="flex gap-3 mt-6">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:text-primary hover:border-primary/40 transition-all duration-300"
                  aria-label={s.label}
                  data-testid={`footer-social-${s.label.toLowerCase()}`}
                >
                  <s.icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link}>
                  <button
                    onClick={() => handleScroll(link)}
                    className="text-gray-500 text-sm hover:text-primary transition-colors text-left"
                    data-testid={`footer-link-${link.toLowerCase()}`}
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-gray-500 text-sm hover:text-gray-300 transition-colors cursor-default">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 tracking-wide">Newsletter</h4>
            <p className="text-gray-500 text-xs leading-relaxed mb-4">
              Weekly insights on development, design, and AI. No spam.
            </p>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm text-gray-300 placeholder-gray-600 focus:outline-none focus:border-primary/40 transition-colors"
                data-testid="footer-newsletter-email"
              />
              <button
                className="px-4 py-2.5 bg-gradient-to-r from-primary to-pink-600 text-white text-sm font-medium rounded-xl hover:opacity-90 transition-opacity"
                data-testid="footer-newsletter-subscribe"
              >
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            &copy; 2024 ThinkOnCode. All rights reserved.
          </p>
          <p className="text-gray-600 text-sm">
            Crafted with precision by <span className="text-primary">Deepak Joshi</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
