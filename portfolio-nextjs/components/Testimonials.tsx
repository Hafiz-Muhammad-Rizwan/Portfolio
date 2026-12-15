'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Muhammad Usman Anwer',
    position: 'Software Engineer',
    image: '/images/usman.jpeg',
    rating: 5,
    text: 'I had the great experience of working alongside Hafiz Muhammad on our group project. He is a talented developer with strong skills in Flutter and software architecture. He is proactive, easy to work with, and consistently produces high-quality work. I strongly recommend him for any mobile development or software engineering role.',
  },
  {
    name: 'Muhammad Faheem Akhter',
    position: 'Colleague',
    image: '/images/faheem.jpeg',
    rating: 5,
    text: 'I worked with Hafiz Muhammad in our university project group, where we built a mobile application using Flutter. He was a key technical asset to our team. Whenever we got stuck on complex logic or backend integration, Hafiz was the one to find the solution. He writes clean code and has a deep understanding of mobile development.',
  },
  {
    name: 'Zaid Hassan',
    position: 'Colleague',
    image: '/images/zaid.jpeg',
    rating: 5,
    text: 'Hafiz is a fantastic team player. We worked together on a major group project, and I could always count on him to meet deadlines and put in extra effort to make sure our application ran smoothly. He communicates well and is always ready to help other team members. Any engineering team would be lucky to have him.',
  },
  {
    name: 'Abdullah Cheema',
    position: 'Software Engineer',
    image: '/images/abdullah.jpeg',
    rating: 5,
    text: 'Hafiz is an excellent developer with a real talent for mobile applications. During our time working together, I was impressed by his command of Flutter and his ability to turn complex requirements into smooth, functional user interfaces. He approaches problems with a logical mindset and brings creative solutions.',
  },
  {
    name: 'Umair Altaf',
    position: 'Colleague',
    image: '/images/umair.jpeg',
    rating: 5,
    text: 'Hafiz is a highly versatile developer. During our time working together, I saw him handle everything from mobile development with Flutter to backend structures in Java and Spring Boot with ease. He writes clean, manageable code and adapts quickly to new requirements. A fantastic asset to any engineering team.',
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.testi-reveal', {
          y: 26,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 76%',
            once: true,
          },
        });
      }, el);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      data-theme="stone"
      className="border-b border-[#1B1B1D]/15 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="testi-reveal mb-14 flex flex-col justify-between gap-4 border-b border-[#1B1B1D]/15 pb-6 md:flex-row md:items-end">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-[#55534F]">
              10 // PEER ENDORSEMENTS
            </p>
            <h2 className="section-heading text-4xl font-extrabold text-[#1B1B1D] sm:text-5xl lg:text-6xl">
              What People Say
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#55534F]">
            Collaborators and fellow engineers on teamwork, systems delivery, and execution speed.
          </p>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="testi-reveal flex flex-col rounded-2xl border border-[#1B1B1D]/12 bg-[#F6F5F1] p-6 transition-colors duration-300 hover:border-[#FD9800] sm:p-7"
            >
              <div className="mb-5 flex items-center justify-between">
                <FaQuoteLeft className="text-xl text-[#FD9800]" aria-hidden="true" />
                <div
                  className="flex gap-1"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-xs text-[#FD9800]" aria-hidden="true" />
                  ))}
                </div>
              </div>

              <p className="mb-7 flex-1 text-sm leading-relaxed text-[#1B1B1D]/85">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              <div className="flex items-center gap-3 border-t border-[#1B1B1D]/10 pt-4">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-[#1B1B1D]/20">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name} — ${testimonial.position}`}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1B1B1D]">
                    {testimonial.name}
                  </h3>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#55534F]">
                    {testimonial.position}
                  </p>
                </div>
                <span className="ml-auto tabular-nums font-mono text-[11px] text-[#55534F]">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
