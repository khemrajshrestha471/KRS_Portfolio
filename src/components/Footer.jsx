import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { navLinks, socials, externalLinks, profile } from "../data/profile";
import Icon from "./Icon";
import Logo from "./Logo";
import { Magnetic, SplitText } from "./Motion";

function useKarlsruheTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      timeZone: "Europe/Berlin",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function Footer() {
  const time = useKarlsruheTime();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__cta">
          <p className="eyebrow">Have an idea or opportunity?</p>
          <h2 className="footer__title">
            <SplitText text="Let's build something" />
            <br />
            <SplitText text="remarkable together." className="gradient-text" delay={0.15} />
          </h2>
          <Magnetic>
            <Link to="/contact" className="footer__orb" aria-label="Get in touch">
              <span>Get in touch</span>
              <Icon name="arrow" />
            </Link>
          </Magnetic>
        </div>

        <div className="divider" />

        <div className="footer__grid">
          <div className="footer__col">
            <p className="footer__brand">
              <Logo size={36} animated={false} /> {profile.name}
            </p>
            <p className="muted">
              Software Engineer · M.Sc. Computer Science student at KIT · Registered Computer Engineer (NEC).
            </p>
            <p className="footer__time mono">
              <Icon name="clock" /> Karlsruhe · {time} CET
            </p>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">Navigate</p>
            <ul>
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="footer__link">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">More</p>
            <ul>
              {externalLinks.map((l) => (
                <li key={l.name}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer" className="footer__link">
                    {l.name} <Icon name="arrow" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <p className="footer__heading mono">Elsewhere</p>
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
            © {year} {profile.name}. All rights reserved.
          </small>
          <button
            className="footer__top mono"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Back to top ↑
          </button>
        </div>
      </div>

      <div className="footer__giant" aria-hidden="true">
        KHEM RAJ
      </div>
    </footer>
  );
}
