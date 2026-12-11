import React, { useState, useRef } from 'react';
import {
  ArrowUpRight,
  Github,
  Linkedin,
  FileText,
  Download,
  Bookmark,
  User,
  Code2,
  MapPin,
  GraduationCap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const CARD_FOOTER_STEPS = [
  { num: '01', baseClass: 'text-white/45' },
  { num: '02', baseClass: 'text-white/45' },
  { num: '03', baseClass: 'text-white/45' },
  { num: '04', baseClass: 'text-white/30' },
  { num: '05', baseClass: 'text-white/20' },
  { num: '06', baseClass: 'text-white/10' },
];

export default function About() {
  const { t, data, language } = useLanguage();
  const { personal, bentoSkills } = data;
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef(null);
  const suppressClickRef = useRef(false);

  const photos = [
    {
      id: 'portrait',
      src: personal.aboutImg || personal.portraitImg,
      alt: `${personal.firstName} ${personal.lastName}`,
      tabLabel: t('about.tabPortrait', 'Profile'),
      Icon: User,
      isCutout: true,
    },
    {
      id: 'devfest',
      src: personal.aboutDevfestImg || 'assets/img/tushar-devfest.jpg',
      alt: `${personal.firstName} ${personal.lastName} — DevFest Bhubaneswar`,
      tabLabel: t('about.tabDevFest', 'DevFest'),
      Icon: Code2,
      objectPosition: 'object-[center_28%]',
      activeStep: '02',
      footerLabel: t('about.flipFooterLabel', 'GDG • DEVFEST'),
    },
    {
      id: 'bhubaneswar',
      src: personal.aboutBhubaneswarImg || 'assets/img/tushar-bhubaneswar.jpg',
      alt: `${personal.firstName} ${personal.lastName} — Bhubaneswar`,
      tabLabel: t('about.tabCity', 'Bhubaneswar'),
      Icon: MapPin,
      objectPosition: 'object-center',
      activeStep: '03',
      footerLabel: t('about.flipFooterThirdLabel', 'BHUBANESWAR'),
    },
    {
      id: 'centurion',
      src: personal.aboutCenturionImg || 'assets/img/tushar-centurion.jpg',
      alt: `${personal.firstName} ${personal.lastName} — Centurion University`,
      tabLabel: t('about.tabCampus', 'Centurion'),
      Icon: GraduationCap,
      objectPosition: 'object-center',
      activeStep: '04',
      footerLabel: t('about.flipFooterFourthLabel', 'CENTURION UNIVERSITY'),
    },
  ];

  const handlePointerDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragStateRef.current = {
      x: e.clientX,
      y: e.clientY,
      pointerId: e.pointerId,
      lockedHorizontal: false,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;

    if (!drag.lockedHorizontal) {
      if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) {
        dragStateRef.current = null;
        setIsDragging(false);
        setDragOffset(0);
        return;
      }
      if (Math.abs(dx) <= 6) return;

      drag.lockedHorizontal = true;
      setIsDragging(true);
      e.currentTarget.setPointerCapture?.(e.pointerId);
    }

    const atStartEdge = activeIndex === 0 && dx > 0;
    const atEndEdge = activeIndex === photos.length - 1 && dx < 0;
    setDragOffset(atStartEdge || atEndEdge ? dx * 0.35 : dx);
  };

  const handlePointerEnd = (e) => {
    const drag = dragStateRef.current;
    if (!drag || drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.x;
    const wasHorizontal = drag.lockedHorizontal;
    dragStateRef.current = null;
    setIsDragging(false);
    setDragOffset(0);

    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (!wasHorizontal) return;

    suppressClickRef.current = true;
    const threshold = 48;
    if (dx < -threshold && activeIndex < photos.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else if (dx > threshold && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
  };

  const goToPrev = () => setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  const goToNext = () => setActiveIndex((prev) => (prev + 1) % photos.length);

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    }
  };

  const renderFaceContent = (photo) => {
    if (photo.isCutout) {
      return (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-[#16171d]/60 to-transparent pointer-events-none" />
          <img
            src={photo.src}
            alt={photo.alt}
            decoding="sync"
            draggable={false}
            className="w-auto h-[85%] max-h-full object-contain object-bottom grayscale contrast-110 group-hover:grayscale-0 group-hover:contrast-100 transition-all duration-500 relative z-10 pointer-events-none"
          />
        </>
      );
    }

    return (
      <>
        <img
          src={photo.src}
          alt={photo.alt}
          decoding="sync"
          draggable={false}
          className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${photo.objectPosition}`}
        />

        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050608] via-[#050608]/75 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 px-5 sm:px-6 pb-4 sm:pb-5 flex items-center justify-between gap-3 z-10 pointer-events-none">
          <div className="inline-flex items-center gap-2 min-w-0">
            <Bookmark size={14} className="fill-white text-white shrink-0" />
            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.06em] uppercase text-white font-sans truncate">
              {photo.footerLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 font-sans font-semibold text-[10px] sm:text-[11px] tracking-tight tabular-nums">
            {CARD_FOOTER_STEPS.map(({ num, baseClass }) => (
              <span key={num} className={num === photo.activeStep ? 'text-white' : baseClass}>
                {num}
              </span>
            ))}
          </div>
        </div>
      </>
    );
  };

  return (
    <section id="about" className="py-20 sm:py-28 relative select-none">
      {/* Top Header / Divider */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pb-8 mb-12 sm:mb-16 border-b border-white/10">
        <span className="font-mono text-sm text-[#8e929c] tracking-wider flex-shrink-0 pt-1">
          {t('about.header', '... /About me ...')}
        </span>

        <div className="text-right max-w-2xl">
          <p className="text-xl sm:text-2xl md:text-[26px] text-white leading-snug font-normal">
            {language === 'hi' ? (
              <>
                मैं एक <span className="font-serif italic font-normal text-white">फुल स्टैक (MERN) डेवलपर</span> हूं, जो आधुनिक, स्केलेबल और उपयोगकर्ता के अनुकूल वेब एप्लिकेशन बनाने के लिए समर्पित हूं।
              </>
            ) : (
              <>
                I'm a <span className="font-serif italic font-normal text-white">Full Stack (MERN) Developer</span> passionate about building modern, scalable, and user-friendly web applications.
              </>
            )}
          </p>
        </div>
      </div>

      {/* Main 2-Column Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

        {/* ================= LEFT COLUMN: BENTO SKILL CARDS ================= */}
        <div id="skills" className="lg:col-span-7 flex flex-col gap-5">

          {/* Card 1: Front-end Development (Inverts to White on Hover) */}
          <div className="group rounded-[28px] p-7 sm:p-8 bg-[#121316] hover:bg-white border border-white/10 hover:border-white transition-all duration-300 shadow-xl cursor-default">
            <h3 className="font-semibold text-white group-hover:text-black text-xl sm:text-[22px] mb-3 font-sans transition-colors duration-300">
              {bentoSkills?.frontend?.title || 'Front-end Development'}
            </h3>
            <p className="text-[#8e929c] group-hover:text-black/85 text-xs sm:text-[14px] leading-relaxed font-sans font-medium transition-colors duration-300">
              {bentoSkills?.frontend?.tags}
            </p>
          </div>

          {/* Card 2: Developer Tools (Inverts to White on Hover) + Separate GitHub & LinkedIn Badges */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
            {/* Reduced Width Developer Tools Box */}
            <div className="group flex-1 max-w-[390px] rounded-[28px] p-6 sm:p-7 bg-[#121316] hover:bg-white border border-white/10 hover:border-white transition-all duration-300 shadow-xl cursor-default">
              <h3 className="font-semibold text-white group-hover:text-black text-lg mb-2 transition-colors duration-300">
                {bentoSkills?.tools?.title || 'Developer Tools'}
              </h3>
              <p className="text-[#8e929c] group-hover:text-black/85 text-xs sm:text-[13.5px] leading-relaxed transition-colors duration-300">
                {bentoSkills?.tools?.tags}
              </p>
            </div>

            {/* Standalone Badges Row: GitHub + LinkedIn + CV */}
            <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0 flex-wrap sm:flex-nowrap">
              {/* GitHub Dual Badge */}
              <a
                href="https://github.com/tusr23"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center -space-x-2.5 group cursor-pointer select-none"
                aria-label="View Tushar's GitHub Profile"
                title="GitHub Profile"
              >
                <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-[#16171d] border border-white/20 flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:-translate-x-1">
                  <Github size={18} className="fill-current" />
                </div>
                <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110 group-hover:translate-x-1">
                  <ArrowUpRight size={20} className="stroke-[2.2]" />
                </div>
              </a>

              {/* LinkedIn Dual Badge (Right side of GitHub) */}
              <a
                href="https://www.linkedin.com/in/tusr23/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center -space-x-2.5 group cursor-pointer select-none"
                aria-label="View Tushar's LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-[#16171d] border border-white/20 flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:-translate-x-1">
                  <Linkedin size={18} className="fill-current" />
                </div>
                <div className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white text-black group-hover:bg-[#0a66c2] group-hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:translate-x-1">
                  <ArrowUpRight size={20} className="stroke-[2.2]" />
                </div>
              </a>

              {/* CV / Resume Dual Badge (View on left, Direct Download on right) */}
              <div className="flex items-center -space-x-2.5 group select-none">
                <a
                  href={personal.resumeUrl || "assets/pdf/Tushar-cv.pdf"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-[#16171d] border border-white/20 hover:border-white/50 flex items-center justify-center text-white shadow-lg transition-transform duration-300 group-hover:-translate-x-1"
                  aria-label={t('about.viewCvAria', 'View Resume (CV)')}
                  title={t('about.viewCvAria', 'View Resume (CV)')}
                >
                  <FileText size={17} className="stroke-[2.2]" />
                </a>
                <a
                  href={personal.resumeUrl || "assets/pdf/Tushar-cv.pdf"}
                  download="Tushar-Patel-CV.pdf"
                  className="w-11 sm:w-12 h-11 sm:h-12 rounded-full bg-white text-black hover:bg-amber-300 flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 group-hover:translate-x-1"
                  aria-label={t('about.downloadCvAria', 'Download Resume (CV)')}
                  title={t('about.downloadCvAria', 'Download Resume (CV)')}
                >
                  <Download size={18} className="stroke-[2.2]" />
                </a>
              </div>
            </div>
          </div>

          {/* Card 3: Back-end Development (Inverts to White on Hover) */}
          <div className="group rounded-[28px] p-6 sm:p-7 bg-[#121316] hover:bg-white border border-white/10 hover:border-white transition-all duration-300 shadow-xl cursor-default">
            <h3 className="font-semibold text-white group-hover:text-black text-lg mb-2 transition-colors duration-300">
              {bentoSkills?.backend?.title || 'Back-end Development'}
            </h3>
            <p className="text-[#8e929c] group-hover:text-black/85 text-xs sm:text-[13.5px] leading-relaxed transition-colors duration-300">
              {bentoSkills?.backend?.tags}
            </p>
          </div>

          {/* Card 4: Split Row (Favorite technologies note on left, DevOps card on right) */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            {/* Note */}
            <div className="sm:col-span-5 pr-2">
              <p className="text-xs sm:text-[13px] text-[#7e828d] leading-relaxed">
                {language === 'hi' ? (
                  <>
                    मेरी पसंदीदा <span className="italic text-gray-300 font-medium">तकनीकें, टूल्स और कौशल</span> जिन पर मैंने काम किया है
                  </>
                ) : (
                  <>
                    Some of my <span className="italic text-gray-300 font-medium">favorite technologies, topics, or tools</span> that I worked with
                  </>
                )}
              </p>
            </div>

            {/* Core Components Card (Inverts to White on Hover) */}
            <div className="group sm:col-span-7 rounded-[26px] p-6 bg-[#121316] hover:bg-white border border-white/10 hover:border-white transition-all duration-300 shadow-xl cursor-default">
              <h3 className="font-semibold text-white group-hover:text-black text-base mb-2 transition-colors duration-300">
                {bentoSkills?.coreComponents?.title || 'Core Components'}
              </h3>
              <p className="text-[#8e929c] group-hover:text-black/85 text-xs sm:text-[13px] leading-relaxed transition-colors duration-300">
                {bentoSkills?.coreComponents?.tags}
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT COLUMN: PORTRAIT PHOTO CARD ================= */}
        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
          <div
            tabIndex={0}
            onKeyDown={handleKeyDown}
            className="w-full max-w-[310px] sm:max-w-[340px] flex flex-col items-center gap-12 focus:outline-none"
          >
            <div
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
              onDragStart={(e) => e.preventDefault()}
              className="w-full aspect-[3.2/4] rounded-[32px] overflow-hidden bg-[#111216] border border-white/15 hover:border-white/35 shadow-2xl relative shrink-0 transition-colors duration-500 touch-pan-y cursor-grab active:cursor-grabbing select-none"
            >
              <div
                className="flex w-full h-full"
                style={{
                  transform: `translateX(calc(-${activeIndex * 100}% + ${dragOffset}px))`,
                  transition: isDragging ? 'none' : 'transform 500ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
              >
                {photos.map((photo) => (
                  <div
                    key={photo.id}
                    className="w-full h-full shrink-0 relative group flex items-end justify-center"
                  >
                    {renderFaceContent(photo)}
                  </div>
                ))}
              </div>

              {[
                {
                  label: t('about.prevPhotoAria', 'Previous photo'),
                  onClick: goToPrev,
                  positionClass: 'left-0',
                  Icon: ChevronLeft,
                },
                {
                  label: t('about.nextPhotoAria', 'Next photo'),
                  onClick: goToNext,
                  positionClass: 'right-0',
                  Icon: ChevronRight,
                },
              ].map(({ label, onClick, positionClass, Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    if (suppressClickRef.current) {
                      suppressClickRef.current = false;
                      return;
                    }
                    onClick();
                  }}
                  aria-label={label}
                  title={label}
                  className={`absolute ${positionClass} inset-y-0 w-1/4 z-20 opacity-0 flex items-center justify-center cursor-pointer`}
                >
                  <Icon size={16} strokeWidth={2.2} />
                </button>
              ))}
            </div>

            {/* Expanding Pill Switcher Bar */}
            <div
              role="tablist"
              aria-label="Portrait gallery switcher"
              className="max-w-full rounded-full bg-white p-1 shadow-xl shadow-black/40 border border-white/20 inline-flex items-center gap-0.5"
            >
              {photos.map((photo, index) => {
                const isSelected = activeIndex === index;
                const IconComponent = photo.Icon;

                return (
                  <button
                    key={photo.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={photo.tabLabel}
                    title={photo.tabLabel}
                    onClick={() => setActiveIndex(index)}
                    className={`inline-flex items-center justify-center rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none ${isSelected
                      ? 'bg-[#131418] text-white px-3 py-1.5 gap-1.5 shadow-md'
                      : 'text-[#131418]/75 hover:text-[#131418] hover:bg-black/5 px-2.5 py-1.5'
                      }`}
                  >
                    <IconComponent size={14} strokeWidth={2} className="shrink-0" />
                    {isSelected && (
                      <span className="text-[11px] font-medium font-sans whitespace-nowrap">
                        {photo.tabLabel}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
