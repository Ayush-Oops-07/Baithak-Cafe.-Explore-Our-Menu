import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Coffee, Gamepad2, Sparkles, Users } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeInfo';

gsap.registerPlugin(ScrollTrigger);

const HIGHLIGHTS = [
  {
    icon: Coffee,
    title: 'Crafted Fresh to Order',
    text: 'From hand-muddled mojitos and frothy cold coffees to bubbling mozzarella pizzas — nothing waits on a shelf.',
  },
  {
    icon: Gamepad2,
    title: 'Board Games & Hangouts',
    text: 'Pull up a velvet chair for chess matches, UNO showdowns, and unhurried conversations with your crew.',
  },
  {
    icon: Users,
    title: 'The Spirit of Baithak',
    text: 'Warm amber pendant lights, hand-drawn cafe murals, and a welcoming corner right on Kurra Road, Rath.',
  },
];

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from('.about-photo', {
        scale: 1.08,
        opacity: 0,
        duration: 1.0,
        stagger: 0.16,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.about-photo-grid',
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#C89B66]/15 bg-[#F7F0E5] py-24 text-[#211812] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-[#211812]/12 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="about-reveal inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#70452D]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Our Story & Ambience</span>
            </div>
            <h2 className="about-reveal mt-4 font-serif text-4xl font-semibold leading-[1.1] text-[#211812] sm:text-5xl lg:text-6xl">
              “{CAFE_INFO.aboutStatement}”
            </h2>
          </div>

          <div className="about-reveal lg:col-span-5">
            <p className="text-base leading-relaxed text-[#211812]/78 sm:text-lg">
              Tucked in front of Shivam Palace on Kurra Road, <strong className="font-semibold text-[#70452D]">Baithak Cafe</strong> brings boutique café culture to Rath — pairing warm charcoal interiors, golden pendant lighting, board-game tables, and a menu built for sharing.
            </p>
          </div>
        </div>

        {/* Real Cafe Editorial Photo Collage */}
        <div className="about-photo-grid mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 lg:gap-8">
          {/* Primary Real Cafe Interior Shot */}
          <div className="about-photo group relative overflow-hidden border border-[#211812]/15 bg-[#211812] p-3 md:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden bg-[#1a120d]">
              <img
                src="/assets/cafe/ambiance-7.webp"
                alt="Inside Baithak Cafe Rath — velvet armchairs, marble round table, and chalkboard art"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-[#FFFAF2]">
                <span className="text-[10px] uppercase tracking-[0.28em] text-[#C89B66]">
                  01 • The Lounge
                </span>
                <p className="mt-1 font-serif text-xl">
                  Velvet armchairs & warm pendant glow
                </p>
              </div>
            </div>
          </div>

          {/* Middle Column: Real Shakes + Chess & Friends */}
          <div className="flex flex-col gap-6 md:col-span-4">
            <div className="about-photo group relative overflow-hidden border border-[#211812]/15 bg-[#211812] p-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a120d]">
                <img
                  src="/assets/cafe/ambiance-2.webp"
                  alt="Baithak Cafe cold coffee shakes served beside chess and tic-tac-toe boards"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[#FFFAF2]">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B66]">
                    02 • Sip & Play
                  </span>
                  <p className="mt-0.5 font-serif text-lg">
                    Chocolate-swirled cold coffee & chess
                  </p>
                </div>
              </div>
            </div>

            <div className="about-photo group relative overflow-hidden border border-[#211812]/15 bg-[#211812] p-3">
              <div className="relative aspect-[4/3] overflow-hidden bg-[#1a120d]">
                <img
                  src="/assets/cafe/ambiance-6.webp"
                  alt="Friends laughing over UNO cards and Maggi at Baithak Cafe"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[#FFFAF2]">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B66]">
                    03 • Real Moments
                  </span>
                  <p className="mt-0.5 font-serif text-lg">
                    Laughter, UNO rounds & hot snacks
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Warm Lighting + Ceramic Tea Corner + Quote Card */}
          <div className="flex flex-col justify-between gap-6 md:col-span-3">
            <div className="about-photo group relative overflow-hidden border border-[#211812]/15 bg-[#211812] p-3">
              <div className="relative aspect-[3/4] overflow-hidden bg-[#1a120d]">
                <img
                  src="/assets/cafe/ambiance-1.webp"
                  alt="Intricate golden pendant lamps and wall art at Baithak Cafe"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#211812]/85 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 text-[#FFFAF2]">
                  <span className="text-[10px] uppercase tracking-[0.26em] text-[#C89B66]">
                    04 • After Dusk
                  </span>
                  <p className="mt-0.5 font-serif text-lg">
                    Intimate evening ambience
                  </p>
                </div>
              </div>
            </div>

            <div className="about-reveal border border-[#70452D]/25 bg-[#FFFAF2] p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#70452D]">
                Hosted by {CAFE_INFO.ownerName}
              </p>
              <p className="mt-2 font-serif text-xl italic leading-snug text-[#211812]">
                Good conversations never watch the clock.
              </p>
            </div>
          </div>
        </div>

        {/* 3-Column Brand Personality Pillars */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#211812]/12 pt-12 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="about-reveal group border border-[#211812]/10 bg-[#FFFAF2] p-7 transition-colors duration-300 hover:border-[#C89B66]"
              >
                <div className="flex h-11 w-11 items-center justify-center border border-[#C89B66]/40 bg-[#211812] text-[#C89B66] transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#211812]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#211812]/72">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
