import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { navLinks, socials, externalLinks, profile } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import Icon from "./Icon";
import Logo from "./Logo";
import { Magnetic, SplitText } from "./Motion";
import { scrollToTop } from "../hooks/smoothScroll";
import { useChatBubble } from "../hooks/useChatBubble";

/* Live Karlsruhe time; the zone label tracks daylight saving (CET/CEST · MEZ/MESZ). */
function useKarlsruheTime(locale) {
  const fmt = () => {
    const parts = new Intl.DateTimeFormat(locale === "de-DE" ? "de-DE" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Berlin",
      timeZoneName: "short",
    }).formatToParts(new Date());
    const get = (type) => parts.find((p) => p.type === type)?.value;
    return `${get("hour")}:${get("minute")} ${get("timeZoneName")}`;
  };
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locale]);
  return time;
}

export default function Footer() {
  const { t, L, locale } = useLang();
  const { pathname } = useLocation();
  const time = useKarlsruheTime(locale);
  const end = useRef(null);
  useChatBubble(end);
  const year = new Date().getFullYear();
  // The "get in touch" CTA would just point back to the page you're on.
  const showCta = pathname !== "/contact";

  return (
    <footer className={`footer ${showCta ? "" : "footer--compact"}`}>
      <div className="container">
        {showCta && (
          <>
            <div className="footer__cta">
              <p className="eyebrow">{t("footer.eyebrow")}</p>
              <h2 className="footer__title">
                <SplitText text={t("footer.title1")} />
                <br />
                <SplitText text={t("footer.title2")} className="gradient-text" delay={0.15} />
              </h2>
              <Magnetic>
                <Link to="/contact" className="footer__orb" aria-label={t("footer.orb")}>
                  <span>{t("footer.orb")}</span>
                  <Icon name="arrow" />
                </Link>
              </Magnetic>
            </div>

            <div className="divider" />
          </>
        )}

        <div className="footer__grid">
          <div className="footer__col">
            <p className="footer__brand">
              <Logo size={36} animated={false} /> {profile.name}
            </p>
            <p className="muted">{t("footer.tagline")}</p>
            <p className="footer__time mono">
              <Icon name="clock" /> Karlsruhe · {time}
            </p>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">{t("footer.navigate")}</p>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer__link">
                    {t(`nav.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">{t("footer.more")}</p>
            <ul>
              {externalLinks.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="footer__link">
                    {L(l.name)} <Icon name="arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">{t("footer.elsewhere")}</p>
            <div className="footer__socials">
              {socials.map((s, i) => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  initial={{ opacity: 0, scale: 0.6 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, type: "spring", stiffness: 300, damping: 18 }}
                  whileHover={{ y: -4 }}
                >
                  <Icon name={s.icon} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <small>
            © {year} {profile.name}. {t("footer.rights")}
          </small>
          <button className="footer__top mono" onClick={() => scrollToTop()}>
            {t("footer.top")}
          </button>
        </div>
      </div>

      <div ref={end} className="footer__giant" aria-hidden="true">
        KHEM RAJ
      </div>
    </footer>
  );
}
