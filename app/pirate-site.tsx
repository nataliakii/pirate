"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  DONATE_URL,
  EMAIL,
  EMAIL_MAILTO,
  PHONE_IE_LABEL,
  PHONE_IE_TEL,
  PHONE_LABEL,
  PHONE_TEL,
  copy,
  shots,
} from "./copy";
import { langs, type Lang } from "./i18n";

const CURRENT_SCALE = 1;
const NEXT_SCALE = 0.2;

function ReelCaption({
  beat,
  story,
  punch,
  close,
}: {
  beat: number;
  story: readonly string[];
  punch: readonly string[];
  close: readonly string[];
}) {
  const punchStart = story.length;
  const closeStart = punchStart + punch.length;

  if (beat < punchStart) {
    return (
      <p className="reel-line" key={`story-${beat}`}>
        <span className="reel-line-part is-live">{story[beat]}</span>
      </p>
    );
  }

  if (beat < closeStart) {
    const count = Math.min(beat - punchStart + 1, punch.length);
    const parts = punch.slice(0, count);
    return (
      <p className="reel-line reel-line-punch" key={`punch-${count}`}>
        {parts.map((part, index) => (
          <span
            key={`${count}-${index}`}
            className={
              index === parts.length - 1
                ? "reel-line-part is-live"
                : "reel-line-part is-said"
            }
          >
            {part}
          </span>
        ))}
      </p>
    );
  }

  if (close.length === 0) {
    if (punch.length === 0) return null;
    return (
      <p className="reel-line reel-line-punch" key="punch-hold">
        {punch.map((part, index) => (
          <span
            key={`hold-${index}`}
            className={
              index === punch.length - 1
                ? "reel-line-part is-live"
                : "reel-line-part is-said"
            }
          >
            {part}
          </span>
        ))}
      </p>
    );
  }

  const closeIndex = Math.min(beat - closeStart, close.length - 1);
  return (
    <p className="reel-line" key={`close-${closeIndex}`}>
      <span className="reel-line-part is-live">{close[closeIndex]}</span>
    </p>
  );
}

export function PirateSite({ lang }: { lang: Lang }) {
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showDock, setShowDock] = useState(false);
  const [showNavLinks, setShowNavLinks] = useState(true);
  const [showBrandChrome, setShowBrandChrome] = useState(true);
  const [beat, setBeat] = useState(0);
  const reelRef = useRef<HTMLElement>(null);
  const itemsRef = useRef<Array<HTMLElement | null>>([]);
  const beatRef = useRef(0);
  const t = copy[lang];

  useEffect(() => {
    const contact = document.getElementById("contact");
    const onScroll = () => {
      const reel = reelRef.current?.getBoundingClientRect();
      const reelStillOpen = !!reel && reel.bottom > window.innerHeight * 0.92;
      const rect = contact?.getBoundingClientRect();
      const contactVisible = !!rect && rect.top < window.innerHeight * 0.78;
      const next = !reelStillOpen && window.scrollY > 80 && !contactVisible;
      setShowDock((prev) => (prev === next ? prev : next));
      // Keep Story / Home / Share through the photo reel; hide once you scroll into the panels.
      setShowNavLinks((prev) => (prev === reelStillOpen ? prev : reelStillOpen));
      // Drop fixed PIRATE chrome over contact — mix-blend difference was eating the IE number.
      setShowBrandChrome((prev) =>
        prev === !contactVisible ? prev : !contactVisible,
      );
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
      const reel = reelRef.current;
      const items = itemsRef.current;
      if (!reel) return;

      const rect = reel.getBoundingClientRect();
      const span = Math.max(reel.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / span));
      const count = items.length;
      const cursor = progress * Math.max(count - 1, 1);
      const index = Math.min(count - 2, Math.max(0, Math.floor(cursor)));
      const local = cursor - index;

      items.forEach((item, i) => {
        if (!item) return;
        item.classList.remove("is-live", "is-current", "is-next", "is-prev");

        if (i === index) {
          const scale =
            CURRENT_SCALE + (NEXT_SCALE - CURRENT_SCALE) * local;
          item.style.transform = `scale(${scale})`;
          item.style.zIndex = "4";
          item.classList.add("is-live", "is-current");
          if (local > 0.5) item.classList.remove("is-current");
        } else if (i === index + 1) {
          const scale =
            NEXT_SCALE + (CURRENT_SCALE - NEXT_SCALE) * local;
          item.style.transform = `scale(${scale})`;
          item.style.zIndex = "5";
          item.classList.add("is-live", "is-next");
          if (local > 0.5) item.classList.add("is-current");
        } else if (i === index - 1 && local < 0.15) {
          item.style.transform = `scale(${NEXT_SCALE})`;
          item.style.zIndex = "3";
          item.classList.add("is-live", "is-prev");
        } else {
          item.style.transform = `scale(${NEXT_SCALE})`;
          item.style.zIndex = "1";
        }
      });

      const nextBeat = Math.min(count - 1, Math.max(0, Math.round(cursor)));
      if (nextBeat !== beatRef.current) {
        beatRef.current = nextBeat;
        setBeat(nextBeat);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(paint);
    };

    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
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

      <div className="lang" role="group" aria-label={t.langLabel}>
        {langs.map((code) => (
          <Link
            key={code}
            href={`/${code}`}
            hrefLang={code}
            aria-current={lang === code ? "page" : undefined}
          >
            {code.toUpperCase()}
          </Link>
        ))}
      </div>

      <nav
        className={showBrandChrome ? "desk-nav" : "desk-nav is-hidden"}
        aria-label={t.brand}
        aria-hidden={!showBrandChrome}
      >
        <div className="desk-nav-inner">
          <div
            className={
              showNavLinks ? "desk-nav-links" : "desk-nav-links is-hidden"
            }
          >
            <a href="#story">{t.navStory}</a>
            <a href="#contact">{t.navHome}</a>
            <a href="#share">{t.navShare}</a>
          </div>
          <div className="desk-nav-brand">
            <a href="#top" className="brand-mark">
              {t.brand}
            </a>
          </div>
        </div>
      </nav>

      <a
        className={
          showBrandChrome ? "mobile-brand brand-mark" : "mobile-brand brand-mark is-hidden"
        }
        href="#top"
        aria-hidden={!showBrandChrome}
      >
        {t.brand}
      </a>
      <nav
        className={showNavLinks ? "mobile-nav" : "mobile-nav is-hidden"}
        aria-label={t.brand}
        aria-hidden={!showNavLinks}
      >
        <div className="mobile-nav-items">
          <a href="#story">{t.navStory}</a>
          <a href="#contact">{t.navHome}</a>
          <a href="#share">{t.navShare}</a>
        </div>
      </nav>

      <main id="top">
        <section
          className="reel"
          id="reel"
          ref={reelRef}
          style={{ height: `calc(${shots.length} * 100vh)` }}
          aria-label={t.title}
        >
          <div className="reel-stage">
            <div className="reel-carousel">
              {shots.map((shot, index) => (
                <figure
                  className="reel-item"
                  key={shot.src}
                  data-focus={shot.position ? "" : undefined}
                  style={
                    shot.position
                      ? ({ ["--shot-focus"]: shot.position } as CSSProperties)
                      : undefined
                  }
                  ref={(node) => {
                    itemsRef.current[index] = node;
                  }}
                >
                  <div className="reel-item-media">
                    <Image
                      src={shot.src}
                      alt={shot.alt[lang]}
                      fill
                      priority={index < 2}
                      sizes="100vw"
                    />
                  </div>
                </figure>
              ))}
            </div>

            <ReelCaption
              beat={beat}
              story={t.reelLines}
              punch={t.reelPunch}
              close={t.reelClose}
            />

            <p className="reel-progress" aria-hidden="true">
              {String(beat + 1).padStart(2, "0")} / {String(shots.length).padStart(2, "0")}
            </p>
          </div>
        </section>

        <section className="panel" id="story">
          <div className="panel-grid story-grid">
            <div>
              <p className="eyebrow">{t.storyEyebrow}</p>
              <h2>{t.storyTitle}</h2>
            </div>
            <p className="panel-lead">{t.storyIntro}</p>
            <div className="chapters">
              {t.chapters.map((chapter) => (
                <article className="chapter" key={chapter.title}>
                  <time>{chapter.date}</time>
                  <h3>{chapter.title}</h3>
                  <p>{chapter.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="quote-band" aria-label={t.quote}>
          <p>{t.quote}</p>
        </section>

        <section className="panel" id="now">
          <div className="panel-grid now-grid">
            <div>
              <p className="eyebrow">{t.nowEyebrow}</p>
              <h2>{t.nowTitle}</h2>
            </div>
            <div>
              <p className="panel-lead">{t.nowBody}</p>
              <ul className="traits">
                {t.traits.map((trait) => (
                  <li key={trait}>{trait}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="panel" id="contact">
          <div className="panel-grid contact-grid">
            <div>
              <p className="eyebrow">{t.contactEyebrow}</p>
              <h2>{t.contactTitle}</h2>
              <p className="panel-lead">{t.contactBody}</p>
            </div>
            <div className="contact-links">
              <a href={PHONE_IE_TEL}>
                <strong>{t.call}</strong>
                <span>{PHONE_IE_LABEL}</span>
              </a>
              <a href={PHONE_TEL}>
                <strong>{t.call}</strong>
                <span>{PHONE_LABEL}</span>
              </a>
              <a href={EMAIL_MAILTO}>
                <strong>{t.write}</strong>
                <span>{EMAIL}</span>
              </a>
              <a href={DONATE_URL} target="_blank" rel="noreferrer">
                <strong>{t.donate}</strong>
                <span>{t.donateHint}</span>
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
          </div>
        </section>

        <section className="panel" id="share">
          <div className="panel-grid">
            <div>
              <p className="eyebrow">{t.shareEyebrow}</p>
              <h2>{t.shareTitle}</h2>
              <p className="panel-lead">{t.shareHint}</p>
              <div className="share-card">{t.shareText}</div>
              <div className="share-actions">
                <button className="ghost-btn" type="button" onClick={copyShare}>
                  {copied ? t.copied : t.copy}
                </button>
                <button className="ghost-btn alt" type="button" onClick={copyLink}>
                  {linkCopied ? t.linkCopied : t.copyLink}
                </button>
                <a
                  className="ghost-btn alt"
                  href={`https://t.me/share/url?url=${encodeURIComponent(t.listingUrl)}&text=${encodeURIComponent(t.lead)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.telegram}
                </a>
                <a
                  className="ghost-btn alt"
                  href={`https://wa.me/?text=${encodeURIComponent(t.shareText)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.whatsapp}
                </a>
                <a className="ghost-btn" href={DONATE_URL} target="_blank" rel="noreferrer">
                  {t.donate}
                </a>
                <button className="ghost-btn alt" type="button" onClick={nativeShare}>
                  {t.shareNative}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <span>{t.footer}</span>
        <a href={t.listingUrl}>pirate-cat.nataliaki.eu</a>
        <p className="site-footer-credit">
          Made with Love and Hope by{" "}
          <a href="https://nataliaki.eu" target="_blank" rel="noreferrer">
            nataliaki
          </a>
        </p>
      </footer>

      <div className={showDock ? "dock dock-on" : "dock"}>
        <a className="call" href={PHONE_IE_TEL}>
          {t.call}
        </a>
        <a className="mail" href={EMAIL_MAILTO}>
          {t.write}
        </a>
        <a className="donate" href={DONATE_URL} target="_blank" rel="noreferrer">
          {t.donate}
        </a>
      </div>
    </>
  );
}
