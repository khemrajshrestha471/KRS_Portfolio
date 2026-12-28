import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Marquee, SectionHeading } from "../components/Chrome";
import { Chapter, Slot, useChapterPin } from "../components/Chapter";
import {
  Counter,
  EASE,
  Magnetic,
  Reveal,
  SpotlightCard,
  SplitText,
  Stagger,
  StaggerItem,
  itemVariants,
} from "../components/Motion";
import Icon from "../components/Icon";
import Flag from "../components/Flag";
import ProjectCard from "../components/ProjectCard";
import { marquee, now, profile, projects, services, socials, stats, travel } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import { useStage } from "../three/StageContext";
import { craft, journey } from "../three/story";
import { store } from "../three/store";
import PORTRAIT from "../assets/me-about.webp";
import RESUME from "../assets/Khem_Raj_Shrestha_Resume.pdf";

const FEATURED = projects.filter((p) => p.featured);
const DISTANCE_KM = 6800; // great-circle Kathmandu → Karlsruhe

function RoleRotator({ roles }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [roles]);
  const i = index % roles.length;

  return (
    <span className="rotator" aria-live="polite">
      <AnimatePresence mode="wait">
        <motion.span
          key={roles[i]}
          className="rotator__word"
          initial={{ y: "100%", opacity: 0, filter: "blur(6px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-100%", opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {roles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/*
 * Hero highlights: short bullet facts. A glowing highlight slides from point
 * to point on its own; hovering a point jumps there and pauses the cycle.
 */
function HeroPoints() {
  const { L } = useLang();
  const items = profile.highlights;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), 2400);
    return () => clearInterval(id);
  }, [paused, items.length]);

  return (
    <motion.ul
      className="hero__points"
      initial="hidden"
      animate="show"
      variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.35 } } }}
      onMouseLeave={() => setPaused(false)}
    >
      {items.map((item, i) => (
        <motion.li
          key={item.icon}
          className={`hero__point ${i === active ? "is-active" : ""}`}
          variants={{ hidden: { opacity: 0, x: -16 }, show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}
          onMouseEnter={() => {
            setActive(i);
            setPaused(true);
          }}
        >
          {i === active && (
            <motion.span layoutId="hero-point" className="hero__point-bg" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
          )}
          <span className="hero__point-icon">
            <Icon name={item.icon} />
          </span>
          <span className="hero__point-text">{L(item.text)}</span>
          <span className="hero__point-dot" aria-hidden="true" />
        </motion.li>
      ))}
    </motion.ul>
  );
}

/* Floating callouts around the hero visual (portrait in 2D, 3D logo otherwise). */
function HeroChips() {
  const { t } = useLang();
  const chips = [
    { cls: "float-chip--1", icon: "school", title: "KIT", small: t("home.chip1.small"), from: { x: -30 }, delay: 1.5 },
    { cls: "float-chip--2", icon: "badge", title: "Engineer", small: t("home.chip2.small"), from: { x: 30 }, delay: 1.7 },
    { cls: "float-chip--3", icon: "location", title: "Karlsruhe", small: t("home.chip3.small"), from: { y: 30 }, delay: 1.9 },
  ];
  return chips.map((c) => (
    <motion.div
      key={c.cls}
      className={`float-chip ${c.cls}`}
      initial={{ opacity: 0, ...c.from }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ delay: c.delay, duration: 0.8, ease: EASE }}
    >
      <span className="float-chip__icon">
        <Icon name={c.icon} />
      </span>
      <span>
        <strong>{c.title}</strong>
        <small>{c.small}</small>
      </span>
    </motion.div>
  ));
}

/*
 * Drag the 3D tile sideways to turn it by hand; on release it eases to the
 * nearest face. A tap/click (or Enter) turns it to the other face.
 */
function HeroFlip({ hint }) {
  const { t } = useLang();
  const drag = useRef(null);
  const dragged = useRef(false);

  useEffect(() => {
    Object.assign(store.heroFlip, { now: 0, v: 0, turn: null, dragging: false });
  }, []);

  const onDown = (e) => {
    dragged.current = false;
    if (!e.isPrimary || e.button !== 0) return;
    drag.current = { x: e.clientX, from: store.heroFlip.now, width: e.currentTarget.offsetWidth };
  };
  const onMove = (e) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (!dragged.current) {
      if (Math.abs(dx) < 8) return;
      dragged.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    store.heroFlip.dragging = true;
    store.heroFlip.turn = d.from + (dx / d.width) * 1.1;
  };
  const onEnd = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || !dragged.current) return;
    // Past roughly a quarter of the way counts as "turn it over".
    const flip = store.heroFlip;
    const moved = flip.turn - d.from;
    flip.turn = Math.round(flip.turn + Math.sign(moved) * 0.25);
    flip.dragging = false;
  };
  const onClick = () => {
    if (dragged.current) {
      dragged.current = false;
      return;
    }
    const flip = store.heroFlip;
    flip.turn = Math.round(flip.turn ?? flip.now) + 1;
  };

  return (
    <button
      type="button"
      className="hero__flip"
      aria-label={t("home.flipLabel")}
      data-cursor={t("home.flipCursor")}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onEnd}
      onPointerCancel={onEnd}
      onClick={onClick}
    >
      {hint && (
        <motion.span
          className="hero__flip-hint"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.8, ease: EASE }}
        >
          <Icon name="flip" /> {t("home.flip")}
        </motion.span>
      )}
    </button>
  );
}

function HeroContent({ fade, lift, flipHint = false }) {
  const { t, L } = useLang();
  const { enabled } = useStage();
  return (
    <section className="hero">
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: lift, opacity: fade }}>
          <motion.div
            className="status-pill"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.6 }}
          >
            <span className="pulse-dot" />
            <span>
              {t("home.statusStudy")} @ <strong>KIT</strong> · HiWi @ <strong>MCSE</strong>
            </span>
          </motion.div>

          <h1 className="display hero__name">
            <SplitText text="Khem Raj" animateOnMount delay={0.7} />
            <br />
            <SplitText text="Shrestha." className="gradient-text" animateOnMount delay={0.85} />
          </h1>

          <motion.p className="hero__role" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.8 }}>
            <span className="muted">{t("home.iam")}</span> <RoleRotator roles={L(profile.roles)} />
          </motion.p>

          <motion.p
            className="lead"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease: EASE }}
          >
            {L(profile.intro)}
          </motion.p>

          <HeroPoints />

          <motion.div
            className="hero__ctas"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.45, duration: 0.8, ease: EASE }}
          >
            <Magnetic>
              <Link to="/projects" className="btn btn--primary">
                {t("home.viewWork")} <Icon name="arrow" />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={RESUME} download="Khem_Raj_Shrestha_CV.pdf" className="btn btn--static-icon">
                {t("downloadCv")} <Icon name="download" />
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            className="hero__socials"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 1.6 } } }}
          >
            {socials.slice(0, 4).map((s) => (
              <motion.a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                title={s.name}
                variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0 } }}
                whileHover={{ y: -3 }}
              >
                <Icon name={s.icon} />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          {enabled ? (
            <div className="hero__stage">
              <Slot name="home-logo" className="hero__slot" />
              <HeroChips />
              <HeroFlip hint={flipHint} />
            </div>
          ) : (
            <motion.div
              className="portrait"
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
            >
              <div className="portrait__ring" />
              <div className="portrait__frame">
                <motion.img
                  src={PORTRAIT}
                  alt={t("home.portraitAlt")}
                  initial={{ scale: 1.25 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.6, ease: EASE, delay: 0.6 }}
                />
              </div>
              <HeroChips />
            </motion.div>
          )}
        </div>
      </div>

      <motion.div className="scroll-hint" style={{ opacity: fade }}>
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.8 }}>
          <span className="mono">{t("home.scroll")}</span>
          <span className="scroll-hint__line" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* 3D: hero copy fades out as the pinned intro plays. */
function PinnedHero() {
  const pin = useChapterPin();
  const fade = useTransform(pin, [0.5, 0.95], [1, 0]);
  const lift = useTransform(pin, [0.5, 1], [0, -80]);
  return <HeroContent fade={fade} lift={lift} />;
}

/* 2D: the original scroll-away hero. */
function FlatHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [0, -60]);
  return (
    <div ref={ref}>
      <HeroContent fade={fade} lift={lift} flipHint />
    </div>
  );
}

function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatch(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return match;
}

function Intro() {
  const { enabled } = useStage();
  const narrow = useMedia("(max-width: 900px)");
  if (!enabled || narrow) return <FlatHero />;
  return (
    <Chapter name="home-intro" length={1.8}>
      <PinnedHero />
    </Chapter>
  );
}

/* ---------------- Chapter 02 · Journey ---------------- */

function JourneyCopy() {
  const { t, L, locale } = useLang();
  const { enabled } = useStage();
  const pin = useChapterPin();
  const km = useRef(null);
  const [shown, setShown] = useState(enabled ? 0 : travel.countries.length);

  useMotionValueEvent(pin, "change", (v) => {
    if (!enabled) return;
    const j = journey(v);
    if (km.current) km.current.textContent = Math.round(DISTANCE_KM * j.arc).toLocaleString(locale);
    const n = Math.round(j.pins * travel.countries.length);
    setShown((s) => (s === n ? s : n));
  });

  return (
    <div className="story__copy">
      <span className="eyebrow">{t("home.journey.eyebrow")}</span>
      <h2 className="h2">
        <SplitText text={t("home.journey.title")} />{" "}
        <SplitText text={t("home.journey.accent")} className="gradient-text" delay={0.1} />
      </h2>
      <p className="lead">{t("home.journey.lead")}</p>

      <div className="story__metric">
        <span className="story__metric-value mono">
          <span ref={km}>{enabled ? 0 : DISTANCE_KM.toLocaleString(locale)}</span> km
        </span>
        <span className="muted">{t("home.journey.metric")}</span>
      </div>

      <ul className="story__chips">
        {travel.countries.map((c, i) => (
          <li key={c.code} className={`story__chip ${i < shown ? "is-on" : ""}`}>
            <Flag code={c.code} name={L(c.name)} />
            {L(c.name)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Journey() {
  const { enabled } = useStage();
  return (
    <Chapter name="home-journey" length={2.6} className="story story--journey">
      <div className="container story__grid">
        <JourneyCopy />
        <Slot name="home-globe" className="story__slot">
          <img className="story__fallback" src={travel.photo} alt="" loading="lazy" />
        </Slot>
      </div>
      {enabled && <ChapterProgress />}
    </Chapter>
  );
}

/* ---------------- Chapter 03 · Craft ---------------- */

function CraftCopy() {
  const { t, L } = useLang();
  const pin = useChapterPin();
  const [index, setIndex] = useState(0);
  useMotionValueEvent(pin, "change", (v) => {
    const i = craft(v, FEATURED.length).index;
    setIndex((s) => (s === i ? s : i));
  });
  const p = FEATURED[index];

  return (
    <div className="story__copy">
      <span className="eyebrow">{t("home.craft.eyebrow")}</span>
      <h2 className="h2">
        <SplitText text={t("home.craft.title")} />{" "}
        <SplitText text={t("home.craft.accent")} className="gradient-text" delay={0.1} />
      </h2>

      <div className="craft__steps" role="tablist" aria-label={t("home.craft.eyebrow")}>
        {FEATURED.map((f, i) => (
          <span key={f.slug} className={`craft__step ${i === index ? "is-active" : ""} ${i < index ? "is-done" : ""}`}>
            <span className="mono">0{i + 1}</span>
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={p.slug}
          className="craft__card"
          initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -16, filter: "blur(6px)" }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <span className="craft__metric mono gradient-text">{L(p.metric)}</span>
          <h3 className="h3">{L(p.title)}</h3>
          <p className="muted">{L(p.description)}</p>
          <div className="project-card__stack">
            {p.stack.map((s, i) => (
              <span className="chip" key={i}>
                {L(s)}
              </span>
            ))}
          </div>
          <Link to={`/projects?project=${p.slug}`} className="btn btn--sm">
            {t("home.craft.open")} <Icon name="arrow" />
          </Link>
        </motion.div>
      </AnimatePresence>

      <Link to="/projects" className="craft__all">
        {t("home.featured.all")} <Icon name="right" />
      </Link>
    </div>
  );
}

function Craft() {
  const { enabled } = useStage();
  if (!enabled) return <FeaturedProjects />;
  return (
    <Chapter name="home-craft" length={3.2} className="story story--craft">
      <div className="container story__grid story__grid--flip">
        <Slot name="home-laptop" className="story__slot story__slot--wide" />
        <CraftCopy />
      </div>
      <ChapterProgress />
    </Chapter>
  );
}

/* Thin progress rail on the right edge while a chapter is pinned. */
function ChapterProgress() {
  const pin = useChapterPin();
  return (
    <div className="chapter__rail" aria-hidden="true">
      <motion.span style={{ scaleY: pin }} />
    </div>
  );
}

/* ---------------- Ongoing sections ---------------- */

function NowSection() {
  const { t, L } = useLang();
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.now.eyebrow")}
          title={t("home.now.title")}
          accent={t("home.now.accent")}
          lead={t("home.now.lead")}
        />
        <Stagger className="bento">
          {now.map((item, i) => (
            <SpotlightCard key={item.icon} className={`bento__item bento__item--${i + 1}`} variants={itemVariants}>
              <div className="bento__icon">
                <Icon name={item.icon} />
              </div>
              <span className="bento__label mono">{L(item.label)}</span>
              <h3 className="h3">{L(item.title)}</h3>
              <p className="muted">{L(item.detail)}</p>
              {i === 0 && <span className="bento__deco" aria-hidden="true">KIT</span>}
            </SpotlightCard>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function StatsSection() {
  const { L } = useLang();
  return (
    <section className="section--tight">
      <div className="container">
        <Stagger className="stats">
          {stats.map((s) => (
            <StaggerItem key={s.value} className="stat">
              <span className="stat__value">
                <Counter value={s.value} suffix={s.suffix} />
              </span>
              <span className="stat__label">{L(s.label)}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function ServicesSection() {
  const icons = ["code", "cpu", "server"];
  const { t, L } = useLang();
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow={t("home.services.eyebrow")}
          title={t("home.services.title")}
          accent={t("home.services.accent")}
          lead={t("home.services.lead")}
        />
        <Stagger className="services">
          {services.map((s, i) => (
            <SpotlightCard key={i} className="service" tilt variants={itemVariants}>
              <span className="service__num mono">0{i + 1}</span>
              <div className="service__icon">
                <Icon name={icons[i]} />
              </div>
              <h3 className="h3">{L(s.title)}</h3>
              <p className="muted">{L(s.detail)}</p>
            </SpotlightCard>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function FeaturedProjects() {
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="section-row">
          <SectionHeading eyebrow={t("home.featured.eyebrow")} title={t("home.featured.title")} accent={t("home.featured.accent")} />
          <Reveal>
            <Link to="/projects" className="btn">
              {t("home.featured.all")} <Icon name="arrow" />
            </Link>
          </Reveal>
        </div>
        <Stagger className="projects-grid">
          {FEATURED.map((p) => (
            <ProjectCard key={p.slug} project={p} linkTo="/projects" />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <PageTransition>
      <Intro />
      <Journey />
      <Craft />
      <div className="marquee-band">
        <Marquee items={marquee} />
      </div>
      <NowSection />
      <StatsSection />
      <ServicesSection />
    </PageTransition>
  );
}
