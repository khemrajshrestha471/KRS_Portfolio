import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Marquee, SectionHeading } from "../components/Chrome";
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
import ProjectCard from "../components/ProjectCard";
import { marquee, now, profile, projects, services, socials, stats } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import PORTRAIT from "../assets/me-about.jpg";
import RESUME from "../assets/Khem_Raj_Shrestha_Resume.pdf";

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

function Hero() {
  const { t, L } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section className="hero" ref={ref}>
      <div className="container hero__grid">
        <motion.div className="hero__copy" style={{ y: textY, opacity: fade }}>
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

          <motion.p
            className="hero__role"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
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

        <motion.div className="hero__visual" style={{ y: portraitY }}>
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

            <motion.div
              className="float-chip float-chip--1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.5, duration: 0.8, ease: EASE }}
            >
              <span className="float-chip__icon"><Icon name="school" /></span>
              <span>
                <strong>KIT</strong>
                <small>{t("home.chip1.small")}</small>
              </span>
            </motion.div>

            <motion.div
              className="float-chip float-chip--2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.7, duration: 0.8, ease: EASE }}
            >
              <span className="float-chip__icon"><Icon name="badge" /></span>
              <span>
                <strong>Engineer</strong>
                <small>{t("home.chip2.small")}</small>
              </span>
            </motion.div>

            <motion.div
              className="float-chip float-chip--3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.9, duration: 0.8, ease: EASE }}
            >
              <span className="float-chip__icon"><Icon name="location" /></span>
              <span>
                <strong>Karlsruhe</strong>
                <small>{t("home.chip3.small")}</small>
              </span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div className="scroll-hint" style={{ opacity: fade }}>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
        >
          <span className="mono">{t("home.scroll")}</span>
          <span className="scroll-hint__line" />
        </motion.div>
      </motion.div>
    </section>
  );
}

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
  const featured = projects.filter((p) => p.featured);
  const { t } = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="section-row">
          <SectionHeading
            eyebrow={t("home.featured.eyebrow")}
            title={t("home.featured.title")}
            accent={t("home.featured.accent")}
          />
          <Reveal>
            <Link to="/projects" className="btn">
              {t("home.featured.all")} <Icon name="arrow" />
            </Link>
          </Reveal>
        </div>
        <Stagger className="projects-grid">
          {featured.map((p) => (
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
      <Hero />
      <div className="marquee-band">
        <Marquee items={marquee} />
      </div>
      <NowSection />
      <StatsSection />
      <ServicesSection />
      <FeaturedProjects />
    </PageTransition>
  );
}
