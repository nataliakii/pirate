"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  EMAIL,
  EMAIL_MAILTO,
  HERO_PHOTO,
  PHONE_LABEL,
  PHONE_TEL,
  copy,
  type Lang,
} from "./copy";

export function PirateSite() {
  const [lang, setLang] = useState<Lang>("ru");
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showDock, setShowDock] = useState(false);
  const photoRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const t = copy[lang];

  useEffect(() => {
    const saved = window.localStorage.getItem("pirate-lang");
    if (saved === "en" || saved === "ru") setLang(saved);
  }, []);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
    document.title = t.metaTitle;
    window.localStorage.setItem("pirate-lang", lang);
  }, [lang, t.htmlLang, t.metaTitle]);

  useEffect(() => {
    const contact = document.getElementById("contact");
    const onScroll = () => {
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const rect = contact?.getBoundingClientRect();
      const contactVisible = !!rect && rect.top < window.innerHeight * 0.78;
      const next = pastHero && !contactVisible;
      setShowDock((prev) => (prev === next ? prev : next));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let frame = 0;
    const paint = () => {
      const y = window.scrollY;
      if (photoRef.current) {
        photoRef.current.style.transform = `translate3d(0, ${y * 0.16}px, 0) scale(1.08)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${y * -0.04}px, ${y * 0.05}px, 0)`;
      }
      if (markRef.current) {
        markRef.current.style.transform = `translate3d(0, ${y * -0.28}px, 0)`;
      }
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  async function copyShare() {
    try {
      await navigator.clipboard.writeText(t.shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(t.listingUrl);
      setLinkCopied(true);
      window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      setLinkCopied(false);
    }
  }

  async function nativeShare() {
    if (!navigator.share) {
      await copyShare();
      return;
    }
    try {
      await navigator.share({ title: t.title, text: t.shareText, url: t.listingUrl });
    } catch {
      /* dismissed */
    }
  }

  return (
    <>
      <a className="skip" href="#story">
        {t.navStory}
      </a>
      <header className="topbar">
        <a className="brand" href="#top">
          {t.brand}
        </a>
        <div className="top-actions">
          <nav className="nav-links" aria-label={t.brand}>
            <a href="#story">{t.navStory}</a>
            <a href="#contact">{t.navHome}</a>
            <a href="#share">{t.navShare}</a>
          </nav>
          <div className="lang" role="group" aria-label={t.langLabel}>
            <button type="button" aria-pressed={lang === "ru"} onClick={() => setLang("ru")}>
              RU
            </button>
            <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
              EN
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="place">{t.place}</p>
            <p className="kicker">{t.kicker}</p>
            <h1>{t.title}</h1>
            <p className="lead">{t.lead}</p>
            <p className="aside">{t.aside}</p>
            <div className="cta-row">
              <a className="btn btn-call" href={PHONE_TEL}>
                {t.call}
              </a>
              <a className="btn btn-write" href={EMAIL_MAILTO}>
                {t.write}
              </a>
              <a className="btn btn-list" href={t.listingUrl} target="_blank" rel="noreferrer">
                {t.listing}
              </a>
            </div>
            <ul className="facts">
              {t.facts.map((fact) => (
                <li key={fact.k}>
                  <span>{fact.k}</span>
                  <strong>{fact.v}</strong>
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-frame" aria-hidden={false}>
            <div className="layer-photo" ref={photoRef}>
              <Image
                src={HERO_PHOTO}
                alt={t.photoAlt}
                fill
                priority
                sizes="(min-width: 900px) 58vw, 100vw"
              />
            </div>
            <div className="layer-glow" ref={glowRef} />
            <div className="layer-grain" />
            <div className="layer-mark" ref={markRef} />
          </div>
        </section>

        <section className="story" id="story">
          <div>
            <p className="eyebrow">{t.storyEyebrow}</p>
            <h2>{t.storyTitle}</h2>
          </div>
          <p className="intro">{t.storyIntro}</p>
          <div className="chapters">
            {t.chapters.map((chapter) => (
              <article className="chapter" key={chapter.title}>
                <time>{chapter.date}</time>
                <h3>{chapter.title}</h3>
                <p>{chapter.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="quote-band" aria-label={t.quote}>
          <p>{t.quote}</p>
        </section>

        <section className="now">
          <div>
            <p className="eyebrow">{t.nowEyebrow}</p>
            <h2>{t.nowTitle}</h2>
          </div>
          <div>
            <p className="intro">{t.nowBody}</p>
            <ul className="traits">
              {t.traits.map((trait) => (
                <li key={trait}>{trait}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact">
          <div>
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}</h2>
            <p className="contact-body">{t.contactBody}</p>
          </div>
          <div className="contact-links">
            <a href={PHONE_TEL}>
              <strong>{t.call}</strong>
              <span>{PHONE_LABEL}</span>
            </a>
            <a href={EMAIL_MAILTO}>
              <strong>{t.write}</strong>
              <span>{EMAIL}</span>
            </a>
            <a href={t.listingUrl} target="_blank" rel="noreferrer">
              <strong>{t.listing}</strong>
              <span>{t.listingUrl.replace("https://", "")}</span>
            </a>
            <a href="https://wa.me/380681003771" target="_blank" rel="noreferrer">
              <strong>{t.whatsapp}</strong>
              <span>wa.me/380681003771</span>
            </a>
          </div>
        </section>

        <section className="share" id="share">
          <p className="eyebrow">{t.shareEyebrow}</p>
          <h2>{t.shareTitle}</h2>
          <p className="intro">{t.shareHint}</p>
          <div className="share-card">{t.shareText}</div>
          <div className="share-actions">
            <button className="ghost-btn" type="button" onClick={copyShare}>
              {copied ? t.copied : t.copy}
            </button>
            <button className="ghost-btn alt" type="button" onClick={copyLink}>
              {linkCopied ? t.linkCopied : t.copyLink}
            </button>
            <a className="ghost-btn alt" href={`https://t.me/share/url?url=${encodeURIComponent(t.listingUrl)}&text=${encodeURIComponent(t.lead)}`} target="_blank" rel="noreferrer">
              {t.telegram}
            </a>
            <a className="ghost-btn alt" href={`https://wa.me/?text=${encodeURIComponent(t.shareText)}`} target="_blank" rel="noreferrer">
              {t.whatsapp}
            </a>
            <button className="ghost-btn alt" type="button" onClick={nativeShare}>
              {t.shareNative}
            </button>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>{t.footer}</span>
        <a href={t.listingUrl}>kalikratia.com</a>
      </footer>

      <div className={showDock ? "dock dock-on" : "dock"}>
        <a className="call" href={PHONE_TEL}>
          {t.call}
        </a>
        <a className="mail" href={EMAIL_MAILTO}>
          {t.write}
        </a>
        <a className="wa" href="https://wa.me/380681003771" target="_blank" rel="noreferrer">
          {t.whatsapp}
        </a>
      </div>
    </>
  );
}
