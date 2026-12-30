'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSaveTheDateConfig } from '@/lib/save-the-date-store';

export function AmbientAudioButton() {
  const { config } = useSaveTheDateConfig();
  const audioSrc = config.audio_url || '/save-the-date/song.mp3';

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [awaitingGesture, setAwaitingGesture] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.75;

    let unlocked = false;
    let listenersAttached = false;

    const removeUnlockListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      window.removeEventListener('pointerdown', handleFirstGesture, true);
      window.removeEventListener('touchstart', handleFirstGesture, true);
      window.removeEventListener('click', handleFirstGesture, true);
      window.removeEventListener('keydown', handleFirstGesture, true);
    };

    const tryPlay = () => {
      if (userPausedRef.current) return;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            unlocked = true;
            setAwaitingGesture(false);
            removeUnlockListeners();
          })
          .catch(() => {
            if (!userPausedRef.current && !unlocked) {
              setAwaitingGesture(true);
              attachUnlockListeners();
            }
          });
      }
    };

    const handleFirstGesture = (event: Event) => {
      if (userPausedRef.current || unlocked) {
        removeUnlockListeners();
        return;
      }
      if (
        event.target instanceof Node &&
        buttonRef.current &&
        buttonRef.current.contains(event.target)
      ) {
        return;
      }
      tryPlay();
    };

    const attachUnlockListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      window.addEventListener('pointerdown', handleFirstGesture, true);
      window.addEventListener('touchstart', handleFirstGesture, true);
      window.addEventListener('click', handleFirstGesture, true);
      window.addEventListener('keydown', handleFirstGesture, true);
    };

    const handlePlay = () => {
      unlocked = true;
      setIsPlaying(true);
      setAwaitingGesture(false);
      removeUnlockListeners();
    };

    const handlePause = () => {
      setIsPlaying(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);

    tryPlay();

    return () => {
      removeUnlockListeners();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.pause();
    };
  }, [audioSrc]);

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      setAwaitingGesture(false);
      audio.pause();
    } else {
      userPausedRef.current = false;
      setAwaitingGesture(false);
      audio.play().catch(() => {});
    }
  };

  const showPrompt = awaitingGesture && !isPlaying;

  return (
    <>
      <audio
        ref={audioRef}
        src={audioSrc}
        preload="auto"
        loop
        playsInline
      />
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleAudio}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pausar música' : 'Activar música'}
        title={isPlaying ? 'Pausar música' : 'Activar música'}
        className={`fixed bottom-5 right-5 z-40 h-10 rounded-full border border-[#D9CCBA]/60 bg-[#1C1B19]/75 backdrop-blur-md text-[#FAF8F5] flex items-center justify-center shadow-soft hover:bg-[#1C1B19] hover:border-[#FAF8F5]/60 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF8F5] ${
          showPrompt ? 'px-4 gap-2.5' : 'w-10'
        }`}
      >
        {isPlaying ? (
          <span className="flex items-end gap-[2.5px] h-3" aria-hidden="true">
            <span className="w-[1.5px] h-3 bg-[#E6DDCF] animate-pulse" />
            <span className="w-[1.5px] h-2 bg-[#E6DDCF] animate-pulse [animation-delay:200ms]" />
            <span className="w-[1.5px] h-3 bg-[#E6DDCF] animate-pulse [animation-delay:400ms]" />
          </span>
        ) : (
          <>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.4"
              aria-hidden="true"
              className="w-4 h-4 text-[#E6DDCF]/90 shrink-0"
            >
              <path d="M9 18V5l12-2v13" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
            {showPrompt && (
              <span className="text-[10px] uppercase tracking-[0.26em] text-[#E6DDCF] whitespace-nowrap font-sans">
                Activar música
              </span>
            )}
          </>
        )}
      </button>
    </>
  );
}
