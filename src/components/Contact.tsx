import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, Instagram, MessageCircle, Send, Linkedin } from 'lucide-react';
import { SiGithub, SiX } from 'react-icons/si';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  message: z.string().min(20, 'Message must be at least 20 characters'),
});

type FormData = z.infer<typeof schema>;

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'Thinkoncode@gmail.com',
    href: 'mailto:Thinkoncode@gmail.com',
    gradient: 'from-primary to-violet-600',
  },
  {
    icon: Instagram,
    label: 'Instagram',
    value: '@ThinkOnCode',
    href: 'https://instagram.com/thinkoncode',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: 'Chat with me',
    href: 'https://wa.me/message',
    gradient: 'from-green-500 to-emerald-600',
  },
];

const socials = [
  { icon: SiGithub, href: '#', label: 'GitHub' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: SiX, href: '#', label: 'Twitter/X' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', subject: '', message: '' },
  });

  const onSubmit = (data: FormData) => {
    console.log('Form submitted:', data);
    toast({
      title: 'Message sent!',
      description: 'Thank you for reaching out. I will get back to you within 24 hours.',
    });
    form.reset();
  };

  return (
    <section id="contact" ref={ref} className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/4 to-transparent pointer-events-none" />
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-3">
            Let's Build Something <span className="text-gradient">Remarkable</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-xl mx-auto">
            Have a project in mind? Let's talk. I'm always open to interesting challenges and new collaborations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Left — Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex flex-col gap-6"
          >
            <div>
              <h3 className="text-white font-bold text-xl mb-2">Contact Information</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Reach out via any of these channels. I typically respond within 24 hours.
              </p>
            </div>

            {contactInfo.map((info) => (
              <a
                key={info.label}
                href={info.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group glass-card rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 hover:shadow-[0_0_20px_rgba(139,92,246,0.15)] transition-all duration-300"
                data-testid={`contact-${info.label.toLowerCase()}`}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-gray-500 text-xs">{info.label}</p>
                  <p className="text-white font-medium">{info.value}</p>
                </div>
              </a>
            ))}

            {/* Social links */}
            <div>
              <p className="text-gray-500 text-sm mb-4">Follow for updates</p>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="w-10 h-10 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-primary hover:border-primary/40 transition-all duration-300"
                    aria-label={s.label}
                    data-testid={`social-${s.label.toLowerCase()}`}
                  >
                    <s.icon size={16} />
                  </a>
                ))}
              </div>
            </div>

            {/* Availability badge */}
            <div className="glass-card rounded-2xl p-5 border border-green-500/20">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <div>
                  <p className="text-white font-semibold text-sm">Currently Available</p>
                  <p className="text-gray-500 text-xs">Open to new projects — let's connect</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="glass-card rounded-2xl p-8 border border-primary/10">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-400 text-sm">Full Name</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Deepak Joshi"
                              className="bg-white/5 border-white/10 text-white placeholder-gray-600 focus:border-primary/40 rounded-xl"
                              data-testid="input-name"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-gray-400 text-sm">Email Address</FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="you@company.com"
                              className="bg-white/5 border-white/10 text-white placeholder-gray-600 focus:border-primary/40 rounded-xl"
                              data-testid="input-email"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage className="text-red-400 text-xs" />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 text-sm">Subject</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Website Development Project"
                            className="bg-white/5 border-white/10 text-white placeholder-gray-600 focus:border-primary/40 rounded-xl"
                            data-testid="input-subject"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-gray-400 text-sm">Message</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell me about your project, timeline, and budget..."
                            className="bg-white/5 border-white/10 text-white placeholder-gray-600 focus:border-primary/40 rounded-xl min-h-[140px] resize-none"
                            data-testid="input-message"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage className="text-red-400 text-xs" />
                      </FormItem>
                    )}
                  />

                  <Button
                    type="submit"
                    size="lg"
                    className="bg-gradient-to-r from-primary to-pink-600 text-white border-0 rounded-full h-12 font-semibold shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all duration-300 flex items-center gap-2"
                    disabled={form.formState.isSubmitting}
                    data-testid="button-submit"
                  >
                    <Send size={18} />
                    {form.formState.isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
