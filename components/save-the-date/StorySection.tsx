'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useSaveTheDateConfig } from '@/lib/save-the-date-store';

function useRevealOnScroll<T extends HTMLElement>(threshold = 0.18) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

export function StorySection() {
  const { config } = useSaveTheDateConfig();
  const images = config.images;
  const s1Portrait = images?.story_1_portrait || '/save-the-date/story-1-portrait.jpg';
  const s1Wide = images?.story_1_wide || '/save-the-date/story-1-wide.jpg';
  const s2Detail = images?.story_2_detail || '/save-the-date/story-2-detail.jpg';
  const s2Portrait = images?.story_2_portrait || '/save-the-date/story-2-portrait.jpg';
  const s3Portrait = images?.story_3_portrait || '/save-the-date/story-3-portrait.jpg';
  const s3Candid = images?.story_3_candid || '/save-the-date/story-3-candid.jpg';

  const beat1 = useRevealOnScroll<HTMLDivElement>(0.15);
  const beat2 = useRevealOnScroll<HTMLDivElement>(0.15);
  const beat3 = useRevealOnScroll<HTMLDivElement>(0.15);

  return (
    <section
      id="nuestra-historia"
      aria-label="Nuestra historia"
      className="relative w-full bg-[#FAF8F5] text-[#1C1B19] overflow-hidden"
    >
      {/* BAND 1 — Header + CHAPTER I: "Hay historias que empiezan sin saber hasta dónde van a llegar." */}
      <div className="w-full bg-[#FAF8F5] pt-20 pb-20 sm:pt-28 sm:pb-28 lg:pt-36 lg:pb-32">
        {/* Subtle Top Editorial Index */}
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 mb-14 sm:mb-20 lg:mb-24 flex items-center justify-between border-b border-[#E6DDCF] pb-5">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.36em] text-[#7E7971] font-sans">
            01 · Nuestra Historia
          </span>
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.32em] text-[#7E7971] font-sans">
            R &amp; S
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
          <div
            ref={beat1.ref}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-12 lg:gap-y-10 items-center transition-all duration-1000 ease-out ${
              beat1.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Child 1 — Quote FIRST (mobile top, desktop top-right) */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-1 lg:pl-6 max-w-md mx-auto lg:mx-0 text-center lg:text-left py-2 sm:py-4">
              <span
                aria-hidden="true"
                className="inline-block w-8 h-[1px] bg-[#A99B8A] mb-6"
              />
              <p className="font-serif text-[1.75rem] sm:text-4xl lg:text-[2.5rem] leading-[1.22] font-normal text-[#1C1B19] tracking-[-0.01em]">
                Hay historias que empiezan sin saber hasta dónde van a llegar.
              </p>
            </div>

            {/* Child 2 — Primary Vertical Portrait (mobile middle, desktop left spanning 2 rows) */}
            <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:row-span-2 relative">
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE8DB] shadow-editorial">
                <Image
                  src={s1Portrait}
                  alt={`${config.couple_names} frente al mar junto al faro`}
                  fill
                  unoptimized={s1Portrait.startsWith('data:')}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className={`object-cover object-center transition-transform duration-[2200ms] ease-out ${
                    beat1.visible ? 'scale-100' : 'scale-[1.04]'
                  }`}
                />
              </div>
            </div>

            {/* Child 3 — Shoes & Petals Detail (mobile bottom, desktop bottom-right) */}
            <div className="lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:pl-6">
              <div className="relative aspect-[4/5] w-4/5 sm:w-3/4 mx-auto lg:w-[76%] lg:ml-auto lg:mr-0 overflow-hidden bg-[#EFE8DB] shadow-soft">
                <Image
                  src={s1Wide}
                  alt={`Detalle de los pasos de ${config.couple_names} entre pétalos de rosa`}
                  fill
                  unoptimized={s1Wide.startsWith('data:')}
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className={`object-cover object-[50%_68%] transition-transform duration-[2400ms] delay-150 ease-out ${
                    beat1.visible ? 'scale-100' : 'scale-[1.04]'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 2 — CHAPTER II: "La nuestra nos ha traído hasta aquí." */}
      <div className="w-full bg-[#EDE6D8] border-y border-[#DDD2C0]/80 py-20 sm:py-28 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
          <div
            ref={beat2.ref}
            className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-x-12 lg:gap-y-10 items-center transition-all duration-1000 ease-out ${
              beat2.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {/* Child 1 — Quote FIRST (mobile top, desktop top-left) */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 max-w-md mx-auto lg:mx-0 text-center lg:text-left py-2 sm:py-4">
              <span
                aria-hidden="true"
                className="inline-block w-8 h-[1px] bg-[#A99B8A] mb-6"
              />
              <p className="font-serif italic text-[1.85rem] sm:text-4xl lg:text-[2.65rem] leading-[1.2] font-normal text-[#1C1B19]">
                La nuestra nos ha traído hasta aquí.
              </p>
            </div>

            {/* Child 2 — Engagement Ring SECOND (mobile middle, desktop bottom-left) */}
            <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
              <div className="relative aspect-[4/5] w-4/5 sm:w-3/4 mx-auto lg:w-4/5 lg:mx-0 overflow-hidden bg-[#E2D8C7] shadow-soft">
                <Image
                  src={s2Detail}
                  alt={`Detalle del anillo de compromiso de ${config.couple_names}`}
                  fill
                  unoptimized={s2Detail.startsWith('data:')}
                  sizes="(max-width: 1024px) 75vw, 35vw"
                  className={`object-cover object-[50%_16%] transition-transform duration-[2400ms] delay-150 ease-out ${
                    beat2.visible ? 'scale-100' : 'scale-[1.05]'
                  }`}
                />
              </div>
            </div>

            {/* Child 3 — Boat Gaze THIRD (mobile bottom, desktop right spanning 2 rows) */}
            <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2">
              <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#E2D8C7] shadow-editorial">
                <Image
                  src={s2Portrait}
                  alt={`Mirada cómplice de ${config.couple_names} brindando al atardecer`}
                  fill
                  unoptimized={s2Portrait.startsWith('data:')}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className={`object-cover object-[50%_22%] transition-transform duration-[2200ms] ease-out ${
                    beat2.visible ? 'scale-100' : 'scale-[1.04]'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BAND 3 — CHAPTER III: "Y ahora queremos celebrarlo contigo." */}
      <div className="w-full bg-[#FAF8F5] py-20 sm:py-28 lg:py-32">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
          <div
            ref={beat3.ref}
            className={`transition-all duration-1000 ease-out ${
              beat3.visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] w-full overflow-hidden bg-[#EFE8DB] shadow-editorial">
                  <Image
                    src={s3Portrait}
                    alt={`${config.couple_names} sirviendo champán al atardecer`}
                    fill
                    unoptimized={s3Portrait.startsWith('data:')}
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className={`object-cover object-[50%_46%] transition-transform duration-[2200ms] ease-out ${
                      beat3.visible ? 'scale-100' : 'scale-[1.04]'
                    }`}
                  />
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 lg:space-y-10 lg:pl-4">
                <div className="relative aspect-[4/5] w-4/5 sm:w-3/4 mx-auto lg:mx-0 overflow-hidden bg-[#EFE8DB] shadow-soft">
                  <Image
                    src={s3Candid}
                    alt={`${config.couple_names} brindando elegantes de celebración`}
                    fill
                    unoptimized={s3Candid.startsWith('data:')}
                    sizes="(max-width: 1024px) 75vw, 30vw"
                    className={`object-cover object-[50%_55%] transition-transform duration-[2400ms] delay-150 ease-out ${
                      beat3.visible ? 'scale-100' : 'scale-[1.04]'
                    }`}
                  />
                </div>

                <div className="py-4 sm:py-6">
                  <span
                    aria-hidden="true"
                    className="inline-block w-10 h-[1px] bg-[#68715C] mb-6"
                  />
                  <p className="font-serif text-[2rem] sm:text-4xl lg:text-[2.75rem] leading-[1.18] font-normal text-[#1C1B19]">
                    Y ahora queremos celebrarlo contigo.
                  </p>
                  <p className="mt-5 text-[11px] uppercase tracking-[0.34em] text-[#7E7971] font-sans">
                    {config.couple_names || 'Rodrigo & Stephanie'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
