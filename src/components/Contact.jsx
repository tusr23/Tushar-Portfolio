import React, { useState, useRef, useEffect } from 'react';
import { Github, Mail, Instagram, Facebook, FileText, Download } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const SOCIAL_PILL_CLASS =
  'inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#131418] border border-white/10 hover:border-white/30 text-xs sm:text-[13px] text-[#9ca0aa] hover:text-white transition-all transform hover:-translate-y-0.5';

export default function Contact() {
  const { t, data } = useLanguage();
  const { personal } = data;
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    clearTimeout(copyTimerRef.current);
    copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
  };

  const resumeHref = personal.resumeUrl || 'assets/pdf/Tushar-cv.pdf';

  return (
    <section id="contact" className="pt-20 sm:pt-28 pb-8 relative select-none">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12 sm:mb-16">
        <div className="lg:col-span-7 flex flex-col justify-end">
          <h2 className="text-[64px] sm:text-[88px] md:text-[104px] lg:text-[116px] font-bold text-white tracking-tight leading-[0.9] font-sans">
            {personal.firstName}
          </h2>

          <div className="flex items-baseline gap-6 sm:gap-10 mt-2 sm:mt-4 flex-wrap">
            <div className="flex flex-col leading-snug">
              <span className="text-[14px] sm:text-[15px] text-[#8e929c] font-normal">
                {t('contact.role1', 'Full-stack')}
              </span>
              <span className="text-[14px] sm:text-[15px] text-[#8e929c] font-normal">
                {t('contact.role2', 'MERN')}
              </span>
              <span className="text-[14px] sm:text-[15px] text-[#8e929c] font-normal">
                {t('contact.role3', 'developer')}
              </span>
            </div>

            <h2 className="text-[64px] sm:text-[88px] md:text-[104px] lg:text-[116px] font-bold text-white tracking-tight leading-[0.9] font-sans">
              {personal.lastName}
            </h2>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col lg:items-end gap-6">
          <div className="w-full max-w-sm flex flex-col gap-4">
            <span className="font-mono text-sm text-[#8e929c] tracking-wider">
              {t('contact.header', '... /Contacts ...')}
            </span>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#9ca0aa] font-sans">
              <a href="#home" className="hover:text-white transition-colors">
                {t('contact.mainNav', 'Main')}
              </a>
              <a href="#about" className="hover:text-white transition-colors">
                {t('nav.about', 'About')}
              </a>
              <a href="#credentials" className="hover:text-white transition-colors">
                {t('nav.credentials', 'Credentials')}
              </a>
              <a href="#projects" className="hover:text-white transition-colors">
                {t('nav.projects', 'Projects')}
              </a>
              <a href="#accomplishments" className="hover:text-white transition-colors">
                {t('nav.accomplishments', 'Accomplishments')}
              </a>
            </div>

            <div className="rounded-2xl bg-[#121316] border border-white/10 p-5 shadow-xl">
              <p className="text-[11px] font-mono uppercase tracking-wider text-gray-500 mb-2">
                {t('contact.siteTitle', 'Site')}
              </p>
              <p className="text-xs sm:text-[13px] text-[#9ca0aa] leading-relaxed font-sans">
                {t('contact.siteLine1', 'Handcrafted by ME /')} <br />
                {t('contact.siteLine2', 'Designed by Tushar /')} <br />
                {t('contact.siteLine3', 'Powered by React & Tailwind')}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-6 border-t border-white/10">
        <a
          href="https://github.com/tusr23"
          target="_blank"
          rel="noopener noreferrer"
          className={SOCIAL_PILL_CLASS}
        >
          <Github size={14} className="fill-current" />
          <span>Github</span>
        </a>

        <a
          href="https://www.linkedin.com/in/tusr23/"
          target="_blank"
          rel="noopener noreferrer"
          className={SOCIAL_PILL_CLASS}
        >
          <span className="font-bold text-xs lowercase">in</span>
          <span>Linkedin</span>
        </a>

        <button
          onClick={handleCopyEmail}
          className={`${SOCIAL_PILL_CLASS} cursor-pointer`}
        >
          <Mail size={14} />
          <span>{copied ? t('contact.copied', 'Email Copied!') : 'E-mail'}</span>
        </button>

        <a
          href="https://x.com/tusr_ptel"
          target="_blank"
          rel="noopener noreferrer"
          className={SOCIAL_PILL_CLASS}
        >
          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          <span>X (Twitter)</span>
        </a>

        <a
          href="https://www.instagram.com/tusr.ptel"
          target="_blank"
          rel="noopener noreferrer"
          className={SOCIAL_PILL_CLASS}
        >
          <Instagram size={14} />
          <span>Instagram</span>
        </a>

        <a
          href="https://www.facebook.com/tusharp23"
          target="_blank"
          rel="noopener noreferrer"
          className={SOCIAL_PILL_CLASS}
        >
          <Facebook size={14} />
          <span>Facebook</span>
        </a>

        <div className="inline-flex items-center gap-2">
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black font-semibold text-xs sm:text-[13px] hover:bg-gray-200 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-white/5"
          >
            <FileText size={14} className="stroke-[2.2]" />
            <span>{t('hero.resumeBtn', 'Resume (CV)')}</span>
          </a>

          <a
            href={resumeHref}
            download="Tushar-Patel-CV.pdf"
            aria-label={t('contact.downloadCv', 'Download CV')}
            title={t('contact.downloadCv', 'Download CV')}
            className="w-10 h-10 rounded-full bg-white text-black hover:bg-gray-200 inline-flex items-center justify-center transition-all transform hover:-translate-y-0.5 shadow-lg shadow-white/5"
          >
            <Download size={15} className="stroke-[2.2]" />
          </a>
        </div>
      </div>
    </section>
  );
}
