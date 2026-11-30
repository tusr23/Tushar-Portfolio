import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Preloader({ onExitStart, onFinish }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('entering'); // 'entering' | 'exiting' | 'complete'
  const { language } = useLanguage();
  const hasExitedRef = useRef(false);
  const exitTimerRef = useRef(null);
  const holdTimerRef = useRef(null);

  const triggerExit = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;

    setPhase('exiting');
    if (onExitStart) onExitStart();

    exitTimerRef.current = setTimeout(() => {
      setPhase('complete');
      if (onFinish) onFinish();
    }, 900);
  }, [onExitStart, onFinish]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let animId;
    const start = performance.now();
    const duration = 1800; // 1.8 seconds loading count

    const updateProgress = (time) => {
      if (hasExitedRef.current) return;
      const elapsed = time - start;
      const progressFraction = Math.min(elapsed / duration, 1);
      // Ease out sine for natural deceleration near 100
      const current = Math.floor(100 * Math.sin((progressFraction * Math.PI) / 2));
      setProgress(current);

      if (progressFraction < 1) {
        animId = requestAnimationFrame(updateProgress);
      } else {
        setProgress(100);
        // Brief beat at 100% before dissolving
        holdTimerRef.current = setTimeout(triggerExit, 140);
      }
    };

    animId = requestAnimationFrame(updateProgress);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        triggerExit();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      cancelAnimationFrame(animId);
      clearTimeout(holdTimerRef.current);
      clearTimeout(exitTimerRef.current);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [triggerExit]);

  if (phase === 'complete') return null;

  const isExiting = phase === 'exiting';
  const letters = ['T', 'U', 'S', 'H', 'A', 'R'];

  return (
    <div
      onClick={triggerExit}
      className={`fixed inset-0 z-[9999] bg-[#090a0d] text-white flex flex-col justify-between p-6 sm:p-10 select-none overflow-hidden transition-opacity duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] delay-150 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ cursor: 'pointer', willChange: 'opacity' }}
    >
      {/* Background Decorative Cosmic Circles / Ambient glow */}
      <div
        className={`absolute inset-0 pointer-events-none flex items-center justify-center transition-all duration-700 ease-out ${
          isExiting ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
      >
        <div className="w-[500px] h-[500px] sm:w-[700px] sm:h-[700px] rounded-full border border-white/[0.04] animate-pulse" />
        <div className="absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full border border-white/[0.03]" />
        <div className="absolute w-[800px] h-[800px] rounded-full bg-gradient-to-t from-transparent via-white/[0.015] to-transparent blur-3xl" />
      </div>

      {/* Top Editorial Corner Metadata */}
      <div
        className={`w-full flex items-center justify-between text-xs font-mono tracking-widest text-[#8e929c] transition-opacity duration-[400ms] ease-out z-10 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="uppercase flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-ping inline-block" />
          {language === 'hi' ? 'तुषार पटेल • पोर्टफोलियो' : 'Tushar Patel • 2026'}
        </span>
        <span className="text-white font-bold text-sm tracking-wider tabular-nums">
          {progress.toString().padStart(3, '0')}%
        </span>
      </div>

      {/* Center Stage: Kinetic Typography */}
      <div className="my-auto flex flex-col items-center justify-center text-center relative z-20">
        {/* Subtle Top Kicker */}
        <p
          className={`font-mono text-xs sm:text-[13px] tracking-[0.25em] uppercase text-[#737887] mb-3 sm:mb-4 transition-all duration-[450ms] ease-out ${
            isExiting ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
          {language === 'hi' ? 'क्रिएटिव फुल-स्टैक इंजीनियर' : 'Creative Full-stack Engineer'}
        </p>

        {/* The Core Brand Name: T U S H A R */}
        <div className="flex items-center justify-center tracking-[0.16em] sm:tracking-[0.22em] font-sans font-black">
          {letters.map((letter, index) => (
            <div
              key={index}
              className="overflow-hidden inline-block leading-none"
            >
              <span
                className={`inline-block transition-all duration-500 ease-[cubic-bezier(0.7,0,0.3,1)] ${
                  isExiting
                    ? 'translate-y-[115%] rotate-[4deg] opacity-0 blur-[6px]'
                    : 'translate-y-0 rotate-0 opacity-100 blur-0'
                }`}
                style={{
                  transitionDelay: isExiting ? `${index * 30}ms` : '0ms',
                }}
              >
                <span
                  className="inline-block text-5xl sm:text-7xl md:text-8xl lg:text-[108px] text-white"
                  style={{
                    animation: `ontoLetterReveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.08}s both`,
                  }}
                >
                  {letter}
                </span>
              </span>
            </div>
          ))}
        </div>

        {/* Elegant Serif Subtitle */}
        <div
          className={`overflow-hidden mt-3 sm:mt-5 transition-all duration-[450ms] ease-out ${
            isExiting ? 'opacity-0 translate-y-3' : 'opacity-100 translate-y-0'
          }`}
        >
          <h2 className="font-serif italic text-xl sm:text-2xl md:text-3xl text-gray-300 font-normal tracking-wide">
            {language === 'hi' ? 'द फुल-स्टैक डेवलपर' : 'The Full-stack Developer'}
          </h2>
        </div>

        {/* Minimalist animated progress line beneath */}
        <div
          className={`w-36 sm:w-48 h-[1px] bg-white/10 mt-7 sm:mt-9 relative overflow-hidden rounded-full origin-center transition-all duration-[400ms] ease-out ${
            isExiting ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
          }`}
        >
          <div
            className="absolute left-0 top-0 bottom-0 bg-white transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Bottom Editorial Corner Metadata */}
      <div
        className={`w-full flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-wider text-[#636875] transition-opacity duration-[400ms] ease-out z-10 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span>
          {language === 'hi' ? 'लोड हो रहा है...' : 'System Initializing...'}
        </span>
        <span className="hidden sm:inline-block text-gray-500">
          Click anywhere or press Esc to skip
        </span>
        <span className="text-gray-400">
          Odisha, India
        </span>
      </div>

      {/* CSS Keyframes for the Kinetic Letter Stagger */}
      <style>{`
        @keyframes ontoLetterReveal {
          0% {
            transform: translateY(115%) rotate(4deg);
            opacity: 0;
            filter: blur(8px);
          }
          100% {
            transform: translateY(0%) rotate(0deg);
            opacity: 1;
            filter: blur(0px);
          }
        }
      `}</style>
    </div>
  );
}
