import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, Github, Linkedin, Send, Loader2, Check, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Reveal from '../components/Reveal';
import Button from '../components/Button';
import FloatingField from '../components/FloatingField';
import ConfettiBurst from '../components/ConfettiBurst';
import { Blob, FloralCorner } from '../components/Decor';
import { profile } from '../lib/data';
import { slideInLeft, slideInRight } from '../lib/motion';
import { sendContactMessage } from '../lib/api';

/** Client-side validation - mirrored by the same rules on the server. */
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter at least 2 characters').max(80, 'That is a bit long'),
  email: z.string().trim().email('Please enter a valid email address'),
  message: z
    .string()
    .trim()
    .min(10, 'Tell me a little more (10 characters minimum)')
    .max(2000, 'Please keep it under 2000 characters'),
  // Honeypot. Hidden from real users, irresistible to bots; the server
  // rejects any submission where this is non-empty.
  website: z.string().max(0).optional(),
});

type ContactForm = z.infer<typeof contactSchema>;
type Status = 'idle' | 'sending' | 'sent' | 'error';

const SOCIALS = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: Github, label: 'GitHub', value: profile.githubHandle, href: profile.github },
  { icon: Linkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.linkedin },
];

/**
 * Contact: direct links on the left, a validated form on the right that POSTs
 * to /api/contact. Submit shows a spinner, then a checkmark with a sparkle burst.
 */
export default function Contact() {
  const [status, setStatus] = useState<Status>('idle');
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactForm>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
  });

  async function onSubmit(values: ContactForm) {
    setStatus('sending');
    setServerError('');

    try {
      await sendContactMessage(values);
      setStatus('sent');
      reset();
      // Return the button to its normal state after the success animation.
      window.setTimeout(() => setStatus('idle'), 4000);
    } catch (err) {
      setStatus('error');
      setServerError(
        err instanceof Error ? err.message : 'Something went wrong. Please try the email link.'
      );
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden bg-cream">
      <Blob className="left-[-6rem] top-20 h-80 w-80" color="blush" delay={1} />
      <Blob className="bottom-[-4rem] right-[-4rem] h-72 w-72" color="lavender" delay={4} />
      <FloralCorner className="right-3 top-16 opacity-40" flip />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="Contact"
          title="Say hello"
          subtitle="Internships, collaborations, research chatter, or just a question about a project."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Direct links */}
          <Reveal variants={slideInLeft}>
            <div className="glass h-full p-7">
              <h3 className="font-display text-2xl font-semibold tracking-wide text-plum">
                Reach me directly
              </h3>
              <p className="mt-2 font-body text-sm leading-relaxed text-plum/65">
                I read everything that lands in my inbox and reply to most of it.
              </p>

              <ul className="mt-7 space-y-3">
                {SOCIALS.map(({ icon: Icon, label, value, href }) => (
                  <li key={label}>
                    <motion.a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
                      whileHover={{ y: -4, scale: 1.02 }}
                      transition={{ type: 'spring', stiffness: 340, damping: 16 }}
                      className="flex items-center gap-4 rounded-soft border border-white/60 bg-white/55 p-4 transition-shadow duration-300 hover:shadow-petal"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-petal text-plum shadow-petal">
                        <Icon className="h-4 w-4" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-body text-[10px] uppercase tracking-[0.2em] text-plum/50">
                          {label}
                        </span>
                        <span className="block truncate font-body text-sm font-medium text-plum">
                          {value}
                        </span>
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>

              <p className="mt-7 flex items-center gap-2 font-body text-xs text-plum/50">
                <MapPin className="h-3.5 w-3.5" aria-hidden />
                {profile.location}
              </p>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal variants={slideInRight}>
            <form onSubmit={handleSubmit(onSubmit)} className="glass relative overflow-hidden p-7">
              <div className="grid gap-5 sm:grid-cols-2">
                <FloatingField
                  id="contact-name"
                  label="Your name"
                  autoComplete="name"
                  error={errors.name?.message}
                  {...register('name')}
                />
                <FloatingField
                  id="contact-email"
                  label="Your email"
                  type="email"
                  autoComplete="email"
                  error={errors.email?.message}
                  {...register('email')}
                />
              </div>

              {/* Honeypot - off-screen, not focusable, never announced. */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
                {...register('website')}
              />

              <div className="mt-5">
                <FloatingField
                  as="textarea"
                  id="contact-message"
                  label="Your message"
                  error={errors.message?.message}
                  {...register('message')}
                />
              </div>

              <div className="relative mt-6 flex flex-wrap items-center gap-4">
                <Button type="submit" disabled={status === 'sending' || status === 'sent'}>
                  <AnimatePresence mode="wait" initial={false}>
                    {status === 'sending' && (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                        Sending
                      </motion.span>
                    )}

                    {status === 'sent' && (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        className="inline-flex items-center gap-2"
                      >
                        <motion.span
                          initial={{ scale: 0, rotate: -30 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 14 }}
                        >
                          <Check className="h-4 w-4" aria-hidden />
                        </motion.span>
                        Sent
                      </motion.span>
                    )}

                    {(status === 'idle' || status === 'error') && (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="inline-flex items-center gap-2"
                      >
                        <Send className="h-4 w-4" aria-hidden />
                        Send Message
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Button>

                <p className="font-body text-xs text-plum/50">
                  Or email me at{' '}
                  <a href={`mailto:${profile.email}`} className="font-semibold text-blush-deep">
                    {profile.email}
                  </a>
                </p>

                {/* Sparkle burst on success */}
                <AnimatePresence>
                  {status === 'sent' && <ConfettiBurst key="burst" />}
                </AnimatePresence>
              </div>

              <AnimatePresence>
                {status === 'sent' && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-4 rounded-soft border border-white/70 bg-white/70 p-3 font-body text-sm font-medium text-plum"
                  >
                    Thank you. Your message is on its way, I will get back to you soon.
                  </motion.p>
                )}

                {status === 'error' && (
                  <motion.p
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-4 rounded-soft border border-blush/70 bg-blush-light/50 p-3 font-body text-sm font-medium text-plum"
                  >
                    {serverError}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
