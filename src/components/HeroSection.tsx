import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, CupSoda, MessageCircle, Pizza, Sparkles } from 'lucide-react';
import { Hero3DScene, HeroModelMode } from './Hero3DScene';
import { MagneticButton } from './MagneticButton';
import { CAFE_INFO } from '../data/cafeInfo';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const [heroMode, setHeroMode] = useState<HeroModelMode>('mocktail');
  const [isAutoCycling, setIsAutoCycling] = useState(true);

  useEffect(() => {
    if (!isAutoCycling) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setHeroMode((prev) => (prev === 'mocktail' ? 'pizza' : 'mocktail'));
    }, 5200);

    return () => window.clearInterval(timer);
  }, [isAutoCycling]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      if (canvasWrapRef.current && window.innerWidth >= 1024) {
        gsap.to(canvasWrapRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const scrollToMenu = () => {
    document.querySelector('#menu')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleModeSelect = (mode: HeroModelMode) => {
    setIsAutoCycling(false);
    setHeroMode(mode);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#F7F0E5] pt-24 pb-16 text-[#211812] lg:pt-28"
    >
      {/* Low-opacity, soft-blurred real Baithak Cafe background photo */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/assets/cafe/ambiance-7.webp"
          alt=""
          className="h-full w-full scale-105 object-cover opacity-[0.14] blur-[4px] saturate-[0.85]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#FFFAF2]/92 via-[#F7F0E5]/86 to-[#EFE2CE]/92" />
      </div>

      {/* Subtle warm radial light accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-1/4 h-[460px] w-[460px] rounded-full bg-[#C89B66]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-10 h-[360px] w-[360px] rounded-full bg-[#70452D]/10 blur-[110px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Left Editorial Typography Column */}
        <div className="lg:col-span-6">
          <div className="hero-stagger inline-flex items-center gap-2 border border-[#70452D]/25 bg-[#FFFAF2]/90 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#70452D] shadow-sm backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#C89B66]" />
            <span>Rath’s Favourite Hangout Spot</span>
          </div>

          <h1 className="hero-stagger mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-tight text-[#211812] sm:text-6xl xl:text-7xl">
            YOUR HAPPY{' '}
            <span className="inline-flex align-middle overflow-hidden border border-[#70452D]/30 bg-[#FFFAF2] p-0.5 shadow-sm">
              <img
                src="/assets/cafe/ambiance-2.webp"
                alt="Baithak Cafe shakes and games"
                className="h-8 w-12 object-cover sm:h-11 sm:w-16"
              />
            </span>{' '}
            PLACE TO <span className="italic text-[#70452D]">HANG OUT.</span>
          </h1>

          <p className="hero-stagger mt-5 max-w-xl text-base leading-relaxed text-[#211812]/80 sm:text-lg">
            {CAFE_INFO.heroSubtitle}
          </p>

          <div className="hero-stagger mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <MagneticButton
              onClick={scrollToMenu}
              className="group inline-flex w-full items-center justify-center gap-3 bg-[#211812] px-7 py-4 text-xs font-bold uppercase tracking-[0.22em] text-[#FFFAF2] shadow-lg shadow-[#211812]/15 transition-colors hover:bg-[#70452D] sm:w-auto"
            >
              <span>Explore Our Menu</span>
              <ArrowDownRight className="h-4 w-4 text-[#C89B66] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticButton>

            <MagneticButton
              asAnchor
              href={CAFE_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 border border-[#211812]/25 bg-[#FFFAF2]/95 px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#211812] transition-colors hover:border-[#70452D] hover:bg-[#F7F0E5] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Order on WhatsApp</span>
            </MagneticButton>
          </div>

          {/* Editorial Metrics Strip */}
          <div className="hero-stagger mt-10 grid max-w-lg grid-cols-3 border-t border-[#211812]/12 pt-5 sm:mt-12 sm:pt-6">
            <div>
              <p className="font-serif text-2xl font-semibold text-[#70452D] sm:text-3xl">40+</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#211812]/65 sm:text-[11px]">
                Handcrafted Items
              </p>
            </div>
            <div className="border-l border-[#211812]/12 pl-3 sm:pl-6">
              <p className="font-serif text-2xl font-semibold text-[#70452D] sm:text-3xl">₹20</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#211812]/65 sm:text-[11px]">
                Chai Starting At
              </p>
            </div>
            <div className="border-l border-[#211812]/12 pl-3 sm:pl-6">
              <p className="font-serif text-2xl font-semibold text-[#70452D] sm:text-3xl">₹499+</p>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#211812]/65 sm:text-[11px]">
                Free Delivery
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Morphing 3D Mocktail <-> Pizza Stage */}
        <div
          ref={canvasWrapRef}
          className="relative h-[370px] w-full sm:h-[490px] lg:col-span-6 lg:h-[630px]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 inset-y-5 border border-[#70452D]/15 bg-[#FFFAF2]/25 backdrop-blur-[1px]"
          />

          <Hero3DScene mode={heroMode} />

          {/* Interactive 3D Mode Switcher: Mocktail <-> Pizza */}
          <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 border border-[#211812]/15 bg-[#FFFAF2]/95 p-1 shadow-md backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleModeSelect('mocktail')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors sm:text-[11px] ${
                heroMode === 'mocktail'
                  ? 'bg-[#211812] text-[#FFFAF2]'
                  : 'text-[#211812]/70 hover:text-[#211812]'
              }`}
            >
              <CupSoda className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Mocktail</span>
            </button>

            <button
              type="button"
              onClick={() => handleModeSelect('pizza')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors sm:text-[11px] ${
                heroMode === 'pizza'
                  ? 'bg-[#211812] text-[#FFFAF2]'
                  : 'text-[#211812]/70 hover:text-[#211812]'
              }`}
            >
              <Pizza className="h-3.5 w-3.5 text-[#C89B66]" />
              <span>Stone Pizza</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editorial Ticker Bar */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden border-t border-[#211812]/10 bg-[#211812] py-2.5">
        <div className="animate-marquee flex items-center gap-10 whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.26em] text-[#F7F0E5]">
          {[
            'Dine-In • Takeaway • Home Delivery',
            'Mocktails & Coolers',
            'Thick Fruit Milkshakes',
            'Cold Coffee & Chocolate Blends',
            'Kadak Elaichi Adrak Tea',
            'Freshly Baked Pizzas',
            'Free Home Delivery Above ₹499',
            'Dine-In • Takeaway • Home Delivery',
            'Mocktails & Coolers',
            'Thick Fruit Milkshakes',
            'Cold Coffee & Chocolate Blends',
            'Kadak Elaichi Adrak Tea',
            'Freshly Baked Pizzas',
            'Free Home Delivery Above ₹499',
          ].map((label, idx) => (
            <span key={idx} className="inline-flex items-center gap-10">
              <span>{label}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C89B66]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
