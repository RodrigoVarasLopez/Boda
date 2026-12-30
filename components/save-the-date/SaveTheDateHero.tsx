'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSaveTheDateConfig } from '@/lib/save-the-date-store';
import { Countdown } from './Countdown';

interface SaveTheDateHeroProps {
  onDiscoverClick?: () => void;
}

export function SaveTheDateHero({ onDiscoverClick }: SaveTheDateHeroProps) {
  const { config } = useSaveTheDateConfig();
  const [isLoaded, setIsLoaded] = useState(false);
  const introRef = useRef<HTMLElement | null>(null);
  const [introVisible, setIntroVisible] = useState(false);

  const heroMobile = config.images?.hero_mobile || '/save-the-date/hero-mobile.jpg';
  const heroDesktop = config.images?.hero_desktop || '/save-the-date/hero-desktop.jpg';
  const [name1, name2] = (config.couple_names || 'Rodrigo & Stephanie').split('&').map((s) => s.trim());

  useEffect(() => {
    const timer = requestAnimationFrame(() => {
      setIsLoaded(true);
    });
    return () => cancelAnimationFrame(timer);
  }, []);

  useEffect(() => {
    const el = introRef.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setIntroVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIntroVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleDiscover = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (onDiscoverClick) {
      onDiscoverClick();
      return;
    }
    const target = document.getElementById('nuestra-historia');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full">
      {/* Pure Cover Photo Section */}
      <section
        aria-label="Save the Date — Rodrigo y Stephanie"
        className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto lg:min-h-[100svh] flex flex-col justify-between overflow-hidden bg-[#1C1B19] text-[#FAF8F5] select-none"
      >
        {/* Background Photography — Mobile vs Desktop Art Direction */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {/* Mobile & Portrait Tablet Photograph */}
          <div className="block lg:hidden relative w-full h-full">
            <Image
              src={heroMobile}
              alt={`${config.couple_names} en cubierta durante su compromiso al atardecer`}
              fill
              priority
              unoptimized={heroMobile.startsWith('data:')}
              sizes="100vw"
              quality={88}
              className={`object-cover object-[38%_48%] transition-transform duration-[2800ms] ease-out will-change-transform ${
                isLoaded ? 'scale-100' : 'scale-[1.06]'
              }`}
            />
          </div>

          {/* Desktop & Wide Viewport Photograph */}
          <div className="hidden lg:block relative w-full h-full">
            <Image
              src={heroDesktop}
              alt={`${config.couple_names} al atardecer frente al mar`}
              fill
              priority
              unoptimized={heroDesktop.startsWith('data:')}
              sizes="100vw"
              quality={90}
              className={`object-cover object-[50%_48%] transition-transform duration-[3200ms] ease-out will-change-transform ${
                isLoaded ? 'scale-100' : 'scale-[1.05]'
              }`}
            />
          </div>

          {/* Gentle Top Scrim & Bottom Transition into Dark Intro Section */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'linear-gradient(180deg, rgba(24, 22, 19, 0.34) 0%, rgba(24, 22, 19, 0.04) 22%, rgba(24, 22, 19, 0) 76%, rgba(28, 27, 25, 0.45) 94%, rgba(28, 27, 25, 0.92) 100%)',
            }}
          />
        </div>

        {/* Top-Left Minimal Label */}
        <header
          className={`relative z-10 w-full px-6 sm:px-10 lg:px-16 pt-6 sm:pt-9 flex items-center justify-start transition-all duration-1000 ease-out ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
          }`}
        >
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.38em] text-[#FAF8F5]/90 font-sans font-light drop-shadow-[0_1px_8px_rgba(0,0,0,0.45)]">
            Save the Date
          </span>
        </header>
      </section>

      {/* Dark Framed Editorial Section with Title, Date, Location, Countdown & CTA */}
      <section
        ref={introRef}
        aria-label="Rodrigo y Stephanie — Save the Date y cuenta atrás"
        className="relative w-full bg-[#1C1B19] text-[#FAF8F5] pt-10 pb-20 sm:pt-16 sm:pb-28 lg:py-36 px-5 sm:px-10 lg:px-16 overflow-hidden"
      >
        <div
          className={`max-w-4xl mx-auto border border-[#E6DDCF]/20 bg-[#22201D]/65 px-6 sm:px-12 lg:px-16 py-14 sm:py-20 lg:py-24 flex flex-col items-center text-center shadow-2xl transition-all duration-1000 ease-out ${
            introVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Eyebrow */}
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#E6DDCF] font-sans font-normal mb-5 sm:mb-6">
            Save the Date
          </p>

          {/* Couple Names */}
          <h1 className="font-serif font-normal text-[#FAF8F5] uppercase tracking-[0.14em] sm:tracking-[0.18em] leading-[1.02]">
            <span className="block text-[2.5rem] xs:text-[2.85rem] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              {name1 || 'Rodrigo'}
            </span>
            <span className="block font-serif italic font-light text-2xl sm:text-3xl md:text-4xl text-[#E6DDCF] my-1 sm:my-1.5 tracking-normal">
              &amp;
            </span>
            <span className="block text-[2.5rem] xs:text-[2.85rem] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
              {name2 || 'Stephanie'}
            </span>
          </h1>

          {/* Hairline Divider */}
          <div
            aria-hidden="true"
            className="w-12 h-[1px] bg-[#E6DDCF]/45 my-6 sm:my-7"
          />

          {/* Wedding Date */}
          <p className="font-serif text-xl sm:text-2xl md:text-[1.65rem] tracking-[0.28em] text-[#FAF8F5] font-light">
            {config.wedding_date_display || '28 · 08 · 2027'}
          </p>

          {/* Location */}
          <p className="mt-2.5 text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#E6DDCF]/90 font-sans font-light">
            {config.wedding_location || 'Villamuriel de Cerrato · Palencia'}
          </p>

          {/* Divider Before Countdown */}
          <div
            aria-hidden="true"
            className="w-full max-w-md h-[1px] bg-[#E6DDCF]/15 my-9 sm:my-11"
          />

          {/* Live Countdown */}
          <Countdown variant="dark" />

          {/* Discover CTA */}
          <div className="mt-10 sm:mt-12">
            <a
              href="#nuestra-historia"
              onClick={handleDiscover}
              aria-label="Descubrir nuestra historia y guardar la fecha"
              className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-full border border-[#FAF8F5]/35 bg-[#FAF8F5]/[0.06] text-[11px] sm:text-xs uppercase tracking-[0.32em] text-[#FAF8F5] hover:bg-[#FAF8F5] hover:text-[#1C1B19] hover:border-[#FAF8F5] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1C1B19] transition-all duration-500 min-h-[48px]"
            >
              <span>Descubrir</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-500 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
