import React, { useEffect, useRef } from 'react';
import { BRAND_ASSETS } from '../data/content';

export const HeroScrollScene: React.FC = () => {
  const trackRef = useRef<HTMLElement | null>(null);
  const lastBlockRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const lastBlock = lastBlockRef.current;
    const video = videoRef.current;
    if (!track || !lastBlock || !video) return;

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const use720 = window.innerWidth <= 900 || Boolean(conn?.saveData);
    video.src = use720 ? BRAND_ASSETS.heroVideo720 : BRAND_ASSETS.heroVideo1080;

    let trackTop = 0;
    let lastBlockBottom = 0;
    let endDist = 1;
    let knee = 0.5;
    let viewportH = window.innerHeight;
    let targetTime = 0;
    let currentTime = 0;
    let pendingSeek = false;
    let rafId = 0;
    let active = true;

    const clamp = (val: number, min = 0, max = 1) => Math.max(min, Math.min(max, val));

    const progressToClipProgress = (p: number) => {
      if (p < knee) {
        return (p / knee) * 0.46;
      }
      return 0.46 + ((p - knee) / (1 - knee)) * 0.54;
    };

    const progressToTime = (p: number) => {
      const dur = video.duration && Number.isFinite(video.duration) ? video.duration : 5.04;
      const maxTime = Math.max(0, dur - 1 / 48);
      return clamp(progressToClipProgress(clamp(p, 0, 1)), 0, 1) * maxTime;
    };

    const updateTargetFromScroll = () => {
      const p = clamp((window.scrollY - trackTop) / Math.max(1, endDist), 0, 1);
      targetTime = progressToTime(p);
    };

    const measure = () => {
      viewportH = window.innerHeight;
      track.style.height = 'auto';

      const trackRect = track.getBoundingClientRect();
      trackTop = trackRect.top + window.scrollY;

      const lastRect = lastBlock.getBoundingClientRect();
      lastBlockBottom = lastRect.bottom + window.scrollY - trackTop;

      endDist = Math.max(1, lastBlockBottom + 0.75 * viewportH);
      track.style.height = `${endDist + viewportH}px`;
      knee = clamp(lastBlockBottom / endDist, 0.01, 0.99);

      updateTargetFromScroll();
    };

    const trySeek = (time: number) => {
      if (!video.readyState || video.readyState < 1) return;
      if (video.seeking) {
        pendingSeek = true;
        return;
      }
      if (Math.abs(video.currentTime - time) > 1 / 60) {
        try {
          video.currentTime = time;
          pendingSeek = false;
        } catch {
          pendingSeek = false;
        }
      }
    };

    const onSeeked = () => {
      if (pendingSeek) {
        pendingSeek = false;
        if (Math.abs(video.currentTime - currentTime) > 1 / 60) {
          try {
            video.currentTime = currentTime;
          } catch {
            // ignore seek errors during unload
          }
        }
      }
    };

    const onLoadedMetadata = () => {
      updateTargetFromScroll();
      currentTime = targetTime;
      trySeek(currentTime);
    };

    const tick = () => {
      if (!active) return;
      updateTargetFromScroll();
      currentTime += (targetTime - currentTime) * 0.22;
      trySeek(currentTime);
      rafId = window.requestAnimationFrame(tick);
    };

    video.addEventListener('seeked', onSeeked);
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('orientationchange', measure, { passive: true });

    measure();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (active) measure();
      });
    }
    rafId = window.requestAnimationFrame(tick);

    return () => {
      active = false;
      window.cancelAnimationFrame(rafId);
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, []);

  return (
    <main className="hero-track" id="home" ref={trackRef}>
      <div className="hero-scene">
        <video
          ref={videoRef}
          muted
          playsInline
          preload="auto"
          poster={BRAND_ASSETS.heroPoster}
          aria-hidden="true"
        />
      </div>

      <div className="hero-overlay">
        {/* Intro */}
        <div className="hero-intro">
          <h1 className="hero-headline">
            From&nbsp;Enemy
            <br />
            To&nbsp;Energy
          </h1>
        </div>

        {/* Row 1, Left */}
        <article className="hero-feature hero-feature--left hero-feature--r1-left">
          <div className="hero-feature-icon" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
              <path
                d="M18.5 5C18.5 5 26 12.2 26 19.5C26 24.7 22.4 29 18 29C13.6 29 10 24.7 10 19.5C10 16.5 11.4 13.7 13.2 11.8C13.1 14.1 14.3 15.6 15.5 16.2C15 12.2 16.7 8 18.5 5Z"
                fill="#F9F9F9"
              />
              <path
                d="M18 25C16.1 25 14.8 23.4 14.8 21.5C14.8 19.5 16.6 17.5 18 16C19.4 17.5 21.2 19.5 21.2 21.5C21.2 23.4 19.9 25 18 25Z"
                fill="#0a0b0c"
                fillOpacity="0.28"
              />
            </svg>
          </div>
          <h2 className="hero-feature-title">
            <span className="block">High-Calorie</span>
            <span className="block">Biopellet</span>
          </h2>
          <p className="hero-feature-body">
            Dense, clean-burning biopellet engineered to deliver high calorific value comparable to
            Grade B coal.
          </p>
        </article>

        {/* Row 1, Right */}
        <article className="hero-feature hero-feature--right hero-feature--r1-right">
          <div className="hero-feature-icon" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
              <path
                d="M8 13H27M27 13L22.5 8.5M27 13L22.5 17.5"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M28 23H9M9 23L13.5 18.5M9 23L13.5 27.5"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="hero-feature-title">
            <span className="block">Drop-in</span>
            <span className="block">Replacement</span>
          </h2>
          <p className="hero-feature-body">
            Seamlessly integrates into existing industrial boilers and kilns without costly
            equipment modifications.
          </p>
        </article>

        {/* Row 2, Left */}
        <article className="hero-feature hero-feature--left hero-feature--r2-left">
          <div className="hero-feature-icon" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
              <rect x="6" y="20" width="12" height="10" rx="2" fill="#F9F9F9" />
              <rect x="18" y="8" width="12" height="10" rx="2" fill="#F9F9F9" fillOpacity="0.9" />
              <path
                d="M12 16V12H16M24 22V26H20"
                stroke="#F9F9F9"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="hero-feature-title">
            <span className="block">Double Waste</span>
            <span className="block">Valorisation</span>
          </h2>
          <p className="hero-feature-body">
            Turning agro-industrial residues into both renewable biocoal energy and antioxidant
            salak seed coffee.
          </p>
        </article>

        {/* Row 2, Right */}
        <article
          className="hero-feature hero-feature--right hero-feature--r2-right"
          ref={lastBlockRef}
        >
          <div className="hero-feature-icon" aria-hidden="true">
            <svg viewBox="0 0 36 36" fill="none" className="h-full w-full">
              <path
                d="M27.5 14A10.5 10.5 0 0 0 9.6 11.2"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M27.5 9V14.5H22"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.5 22A10.5 10.5 0 0 0 26.4 24.8"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M8.5 27V21.5H14"
                stroke="#F9F9F9"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h2 className="hero-feature-title">
            <span className="block">Circular Economy</span>
            <span className="block">Principle</span>
          </h2>
          <p className="hero-feature-body">
            Designing waste out of the supply chain so every agricultural byproduct creates lasting
            environmental value.
          </p>
        </article>
      </div>
    </main>
  );
};
