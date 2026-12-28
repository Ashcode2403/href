'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, MapPin, X } from 'lucide-react';

const photos = [
  { src: '/images/A.jpeg', alt: 'Harikrishnan and Reshma walking together', className: 'gallery-tall' },
  { src: '/images/C.jpeg', alt: 'Their wedding rings', className: 'gallery-wide' },
  { src: '/images/BB.jpeg', alt: 'A tender moment together', className: 'gallery-wide' },
  { src: '/images/D.jpeg', alt: 'Harikrishnan and Reshma sharing a smile', className: 'gallery-tall' },
];

function Ornament() { return <div className="ornament" aria-hidden="true"><span />✳<span /></div>; }

function Countdown({ targetDate }: { targetDate: string }) {
  const target = new Date(targetDate).getTime();
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setLeft(Math.max(0, target - Date.now()));
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [target]);
  const values = left === null ? null : [Math.floor(left / 86400000), Math.floor(left / 3600000) % 24, Math.floor(left / 60000) % 60, Math.floor(left / 1000) % 60];
  return <div className="countdown" aria-label="Countdown to January 31, 2027">{['Days', 'Hours', 'Minutes', 'Seconds'].map((label, i) => <div className="count-unit" key={label}><span className="count-number">{values ? String(values[i]).padStart(2, '0') : '--'}</span><span className="count-label">{label}</span></div>)}</div>;
}

export default function Invitation({ receptionOnly = false }: { receptionOnly?: boolean }) {
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const next = () => setActive((i) => i === null ? 0 : (i + 1) % photos.length);
  const previous = () => setActive((i) => i === null ? 0 : (i + photos.length - 1) % photos.length);
  const startMusic = () => { void audioRef.current?.play().catch(() => undefined); };
  const openInvitation = () => {
    startMusic();
    setOpened(true);
  };
  useEffect(() => { startMusic(); }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') previous(); };
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey);
  });
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('main > section:not(.cover), main > footer');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: .08 });
    nodes.forEach((node) => { node.classList.add('reveal-section'); observer.observe(node); });
    return () => observer.disconnect();
  }, []);
  return <main>
    <audio ref={audioRef} src="/audio/wedding-song.mp3" loop preload="auto" />
    <AnimatePresence onExitComplete={() => document.getElementById('save-date')?.scrollIntoView({ behavior: 'smooth' })}>
      {!opened && <motion.section className="cover" initial={{ opacity: 1 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: .7 }}>
        <video className="cover-video" src="/video/harikrishnan-reshma-opening.mp4" autoPlay muted loop playsInline preload="auto" aria-label="Harikrishnan and Reshma wedding film" />
        <div className="cover-video-shade" />
        <div className="cover-copy"><p className="eyebrow light">{receptionOnly ? 'THE WEDDING RECEPTION INVITATION' : 'THE WEDDING INVITATION OF'}</p><p className="cover-date">{receptionOnly ? 'SUNDAY · 31 JANUARY 2027' : 'FRIDAY · 29 JANUARY 2027'}</p><button type="button" className="button cover-button" onClick={openInvitation}>Open Invitation <ArrowDown size={15} /></button></div>
      </motion.section>}
    </AnimatePresence>
    <header className="nav"><a className="nav-mark" href="#top">H <i>&</i> R</a><nav><a href="#story">Our story</a><a href="#events">{receptionOnly ? 'Reception details' : 'The wedding'}</a><a href="#gallery">Gallery</a>{receptionOnly ? <a href="/">Wedding invitation</a> : <a href="/reception">Reception invite</a>}</nav><a className="nav-date" href="#events">{receptionOnly ? '31 · 01 · 2027' : '29 · 01 · 2027'}</a></header>
    <section className="hero" id="save-date"><div className="hero-image"><Image src="/images/D.jpeg" alt="Harikrishnan and Reshma smiling together" fill priority sizes="100vw" /></div><div className="hero-shade"/><div className="hero-text"><p className="eyebrow light">WE ARE GETTING MARRIED</p><h2>Save the<br /><i>date</i></h2><p className="hero-names">Harikrishnan <span>&</span> Reshma</p><div className="hero-date"><span>{receptionOnly ? 'SUNDAY' : 'FRIDAY'}</span><b>{receptionOnly ? '31' : '29'}</b><span>JANUARY · 2027</span></div></div><a href="#story" className="scroll-cue"><span>SCROLL TO DISCOVER</span><ArrowDown size={15}/></a></section>
    <section className="count-section section-pad" id="story"><p className="eyebrow">THE BIG DAY</p><h2 className="section-title">Counting down to <i>forever</i></h2><Ornament /><Countdown targetDate={receptionOnly ? '2027-01-31T00:00:00+05:30' : '2027-01-29T09:45:00+05:30'} /><p className="count-note">{receptionOnly ? '31 January 2027 · Sunday' : '29 January 2027 · Friday'}</p></section>
    <section className="family section-pad"><p className="eyebrow">WITH THE BLESSINGS OF OUR FAMILIES</p><h2 className="section-title">Two families, <i>one beginning</i></h2><div className="family-grid"><article><span className="small-cap">THE GROOM’S FAMILY</span><h3>Mr. Narayanan K<br /><small>& Mrs. Vanaja K</small></h3><p>Kizhakkepattu House, Thrithala P.O,<br />Palakkad - 679534</p></article><div className="family-divider">&</div><article><span className="small-cap">THE BRIDE’S FAMILY</span><h3>Mr. Suresh M.D<br /><small>& Mrs. Renuka K.M</small></h3><p>Nikunjam, Kanimangalam P.O,<br />Thrissur - 680027</p></article></div></section>
    <section className="couple section-pad"><div className="couple-photo"><Image src="/images/BB.jpeg" alt="A close, joyful moment between the couple" fill sizes="(max-width: 720px) 90vw, 50vw" /></div><div className="couple-copy"><p className="eyebrow">THE COUPLE</p><h2 className="section-title">Made for <i>each other</i></h2><div className="person"><span className="small-cap">THE GROOM</span><h3>Harikrishnan N</h3><p>Grand S/o. Late Balakrishnan Nair & Late Lakshmi Amma and Late Gangadharan Nair & Late Rugmini Devi.</p></div><div className="person"><span className="small-cap">THE BRIDE</span><h3>Reshma Suresh</h3><p>D/o. Mr. Suresh M.D & Mrs. Renuka K.M.</p></div></div></section>
    <section className="events section-pad" id="events"><p className="eyebrow">WHEN & WHERE</p><h2 className="section-title">A day to <i>remember</i></h2><div className="event-grid">{!receptionOnly && <article className="event"><div className="event-top"><span className="event-index">01 / CEREMONY</span><MapPin size={17}/></div><h3>Wedding<br /><i>Ceremony</i></h3><p className="event-date">FRIDAY, 29 JANUARY 2027</p><p className="event-time">9:45 AM – 10:30 AM</p><div className="event-rule"/><p className="venue"><b>Welcome Centre</b><br/>Pathiparambams, Kanimangalam.</p><p className="venue"><b>Thalikettu</b><br/>Sree Valiyakulakkal Bhagavathi Temple, Kanimangalam.</p><a className="button outline" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=Welcome+Centre+Pathiparambams+Kanimangalam">Get directions <ArrowRight size={15}/></a></article>}{!receptionOnly && <article className="event event-blue"><div className="event-top"><span className="event-index">02 / RECEPTION</span><MapPin size={17}/></div><h3>Wedding<br /><i>Reception</i></h3><p className="event-date">SUNDAY, 31 JANUARY 2027</p><p className="event-time">11:00 AM – 2:00 PM</p><div className="event-rule"/><p className="venue"><b>MKM Convention Center</b><br/>Alur, Thrithala.</p><a className="button outline" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=MKM+Convention+Center+Alur+Thrithala">Get directions <ArrowRight size={15}/></a><a className="button reception-link" href="/reception">Reception invitation <ArrowRight size={15}/></a></article>}{receptionOnly && <article className="event event-blue"><div className="event-top"><span className="event-index">RECEPTION</span><MapPin size={17}/></div><h3>Wedding<br /><i>Reception</i></h3><p className="event-date">SUNDAY, 31 JANUARY 2027</p><p className="event-time">11:00 AM – 2:00 PM</p><div className="event-rule"/><p className="venue"><b>MKM Convention Center</b><br/>Alur, Thrithala.</p><a className="button outline" target="_blank" rel="noreferrer" href="https://www.google.com/maps/search/?api=1&query=MKM+Convention+Center+Alur+Thrithala">Get directions <ArrowRight size={15}/></a></article>}</div></section>
    <section className="gallery-section section-pad" id="gallery"><p className="eyebrow">CAPTURED MOMENTS</p><h2 className="section-title">A little glimpse of our <i>journey</i></h2><p className="gallery-sub">A little glimpse of our beautiful journey.</p><div className="gallery-grid">{photos.map((photo, i) => <button className={`gallery-photo ${photo.className}`} key={photo.src} onClick={() => setActive(i)} aria-label={`View photo ${i + 1}`}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 720px) 90vw, 50vw" /></button>)}</div></section>
    <section className="thanks"><div className="thanks-image"><Image src="/images/A.jpeg" alt="Harikrishnan and Reshma walking hand in hand" fill sizes="100vw" /></div><div className="thanks-copy"><p className="eyebrow">THANK YOU</p><h2>Our celebration<br />wouldn’t be complete<br />without <i>you.</i></h2><p>We can’t wait to see you and share these beautiful moments!</p><p className="thanks-names">Harikrishnan & Reshma</p><span className="small-cap">31 JANUARY 2027</span><Ornament /><p className="family-sign">Sharing the happiness — Our Families</p></div></section>
    <footer><a className="footer-top" href="#top">Back to top <ArrowUp size={14}/></a><Ornament /><p className="footer-names">HARIKRISHNAN <i>&</i> RESHMA</p><p className="footer-tag">FOREVER BEGINS HERE</p><p className="footer-date">{receptionOnly ? '31 JANUARY 2027' : '29 JANUARY 2027'}</p><div className="footer-bottom"><span>© 2027 Harikrishnan & Reshma</span><span>Made with love in Kerala</span></div></footer>
    <AnimatePresence>{active !== null && <motion.div className="lightbox" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)} role="dialog" aria-modal="true" aria-label="Photo gallery"><button className="lightbox-close" onClick={() => setActive(null)} aria-label="Close gallery"><X/></button><button className="lightbox-arrow left" onClick={(e) => { e.stopPropagation(); previous(); }} aria-label="Previous photo"><ArrowLeft/></button><motion.div className="lightbox-image" key={active} initial={{ opacity: .5, scale: .98 }} animate={{ opacity: 1, scale: 1 }} onClick={(e) => e.stopPropagation()}><Image src={photos[active].src} alt={photos[active].alt} fill sizes="90vw" /></motion.div><button className="lightbox-arrow right" onClick={(e) => { e.stopPropagation(); next(); }} aria-label="Next photo"><ArrowRight/></button><span className="lightbox-count">{String(active + 1).padStart(2, '0')} / 04</span></motion.div>}</AnimatePresence>
  </main>;
}
