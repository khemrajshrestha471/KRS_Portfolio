import React, { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { navLinks, socials, profile } from "../data/profile";
import ThemeToggle from "./ThemeToggle";
import Icon from "./Icon";
import Logo from "./Logo";
import { EASE } from "./Motion";

export default function Navbar() {
  const { pathname } = useLocation();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, reveal on scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(y > prev && y > 160 && !open);
    setScrolled(y > 24);
  });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? "nav--scrolled" : ""}`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: hidden ? -110 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        <div className="nav__inner container">
          <Link to="/" className="nav__logo" aria-label={`${profile.name} — home`}>
            <Logo className="nav__logo-mark" size={42} />
            <span className="nav__logo-text">
              {profile.firstName}
              <em>.</em>
            </span>
          </Link>

          <nav className="nav__links" aria-label="Primary">
            {navLinks.map((link) => (
              <NavLink key={link.to} to={link.to} end={link.to === "/"} className="nav__link">
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="nav__pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="nav__label">{link.label}</span>
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="nav__actions">
            <ThemeToggle />
            <Link to="/contact" className="btn btn--primary btn--sm nav__cta">
              Let's talk
            </Link>
            <button
              className={`nav__burger ${open ? "is-open" : ""}`}
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 38px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 38px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 38px)" }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <motion.ul
              className="mobile-menu__list"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
            >
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.to}
                  variants={{
                    hidden: { y: 60, opacity: 0 },
                    show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: EASE } },
                  }}
                >
                  <NavLink to={link.to} end={link.to === "/"} className="mobile-menu__link">
                    <span className="mono">0{i + 1}</span>
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <motion.div
              className="mobile-menu__socials"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
            >
              {socials.slice(0, 4).map((s) => (
                <a key={s.name} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name}>
                  <Icon name={s.icon} />
                </a>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
