'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from 'react-icons/fa';
import toast from 'react-hot-toast';
import RollingButton from '@/components/RollingButton';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: FaEnvelope,
    title: 'Email',
    value: 'hafizmuhammadrizwan359@gmail.com',
    link: 'mailto:hafizmuhammadrizwan359@gmail.com',
  },
  {
    icon: FaPhone,
    title: 'Phone',
    value: '+92 3229603359',
    link: 'tel:+923229603359',
  },
  {
    icon: FaMapMarkerAlt,
    title: 'Location',
    value: 'Pakistan',
    link: null,
  },
];

const socialLinks = [
  {
    icon: FaGithub,
    href: 'https://github.com/Hafiz-Muhammad-Rizwan',
    label: 'GitHub',
  },
  {
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/hafiz-muhammad-rizwanrizwan-33328a374',
    label: 'LinkedIn',
  },
  {
    icon: FaTwitter,
    href: 'https://twitter.com/hafizrizwan',
    label: 'Twitter',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.contact-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        toast.success('Message sent successfully!');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        toast.error('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      data-theme="orange"
      className="border-b border-[#1B1B1D]/20 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="contact-reveal mb-14 flex flex-col justify-between gap-4 border-b border-[#1B1B1D]/20 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-[#1B1B1D]">
              11 // DIRECT CHANNEL
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-5xl lg:text-6xl">
              Get In Touch
            </h2>
          </div>
          <p className="max-w-md text-sm font-medium text-[#1B1B1D]/85">
            Have a project in mind or want to discuss opportunities? Feel free to reach out!
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Sidebar Info */}
          <div className="contact-reveal space-y-4 lg:col-span-5">
            {contactInfo.map((info) => {
              const Icon = info.icon;
              return (
                <div
                  key={info.title}
                  className="rounded-2xl border border-[#1B1B1D]/20 bg-[#F6F5F1] p-5 text-[#1B1B1D]"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#1B1B1D] text-base text-[#FD9800]">
                      <Icon aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#55534F]">
                        {info.title}
                      </h3>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="link-sweep mt-1 inline-block break-all text-sm font-bold text-[#1B1B1D]"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm font-bold text-[#1B1B1D]">
                          {info.value}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}

            <div className="rounded-2xl border border-[#1B1B1D]/20 bg-[#F6F5F1] p-5 text-[#1B1B1D]">
              <h3 className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#55534F]">
                Follow Me
              </h3>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex items-center gap-2 rounded-full border border-[#1B1B1D]/20 bg-white px-4 py-2 text-xs font-bold text-[#1B1B1D] transition-colors hover:border-[#1B1B1D] hover:bg-[#1B1B1D] hover:text-[#FD9800]"
                  >
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="contact-reveal lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-[#1B1B1D]/20 bg-[#171719] p-6 text-[#F6F5F1] shadow-2xl sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#A9A69E]"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-white/15 bg-[#222225] px-4 py-3 text-sm text-[#F6F5F1] placeholder:text-white/35 transition-colors focus:border-[#FD9800] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#A9A69E]"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#222225] px-4 py-3 text-sm text-[#F6F5F1] placeholder:text-white/35 transition-colors focus:border-[#FD9800] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#A9A69E]"
                >
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  placeholder="Project Discussion"
                  className="w-full rounded-xl border border-white/15 bg-[#222225] px-4 py-3 text-sm text-[#F6F5F1] placeholder:text-white/35 transition-colors focus:border-[#FD9800] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block font-mono text-xs uppercase tracking-[0.14em] text-[#A9A69E]"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full resize-none rounded-xl border border-white/15 bg-[#222225] px-4 py-3 text-sm text-[#F6F5F1] placeholder:text-white/35 transition-colors focus:border-[#FD9800] focus:outline-none"
                />
              </div>

              <div className="pt-2">
                <RollingButton
                  type="submit"
                  disabled={loading}
                  label={loading ? 'Sending…' : 'Send Message'}
                  variant="solid"
                  arrow="→"
                />
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
