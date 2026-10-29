import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Marquee, PageHero, SectionHeading } from "../components/Chrome";
import { EASE, Reveal, SpotlightCard } from "../components/Motion";
import Icon from "../components/Icon";
import { CertificateButton } from "../components/CertificateViewer";
import { Slot } from "../components/Chapter";
import { useStage, useTracked } from "../three/StageContext";
import { store } from "../three/store";
import { experience, marquee, skills } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";

function TimelineItem({ job, index }) {
  const { t, L } = useLang();
  const track = useTracked(`exp-job-${index}`);
  return (
    <motion.li
      ref={track}
      className="tl__item"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.span
        className={`tl__dot ${job.current ? "tl__dot--live" : ""}`}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ type: "spring", stiffness: 300, damping: 15, delay: 0.2 }}
      />
      <div className="tl__meta">
        <span className="tl__period mono">{L(job.period)}</span>
        <span className="chip">{L(job.type)}</span>
        {job.current && (
          <span className="chip chip--live">
            <span className="pulse-dot" /> {t("current")}
          </span>
        )}
      </div>
      <SpotlightCard className="tl__card">
        <span className="tl__index mono" aria-hidden="true">
          {String(experience.length - index).padStart(2, "0")}
        </span>
        <h3 className="h3">{L(job.role)}</h3>
        <p className="tl__company">
          {L(job.company)}
          {job.team && <span className="tl__team"> · {job.team}</span>}
        </p>
        <p className="muted tl__location">
          <Icon name="location" /> {L(job.location)}
        </p>
        <ul className="tl__points">
          {L(job.points).map((p, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.08, duration: 0.6, ease: EASE }}
            >
              <Icon name="check" className="tl__check" />
              <span>{p}</span>
            </motion.li>
          ))}
        </ul>
        <div className="project-card__stack">
          {job.tags.map((tag, i) => (
            <span className="chip" key={i}>
              {L(tag)}
            </span>
          ))}
        </div>
        {job.certificate && (
          <div className="tl__cert">
            <CertificateButton certificate={job.certificate} company={L(job.company)} period={L(job.period)} />
          </div>
        )}
      </SpotlightCard>
    </motion.li>
  );
}

function Timeline() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 25 });
  const { enabled } = useStage();
  const track = useTracked("exp-timeline");

  return (
    <section className="section" style={{ paddingTop: 0 }} ref={track}>
      <div className={`container ${enabled ? "tl-layout" : ""}`}>
        <div className="tl" ref={ref}>
          <div className="tl__track">
            <motion.div className="tl__progress" style={{ scaleY }} />
          </div>
          <ol className="tl__list">
            {experience.map((job, i) => (
              <TimelineItem key={i} job={job} index={i} />
            ))}
          </ol>
        </div>
        {/* The career staircase glides in here from the hero and follows along */}
        {enabled && (
          <div className="tl-aside">
            <Slot name="exp-aside" className="tl-aside__slot" />
          </div>
        )}
      </div>
    </section>
  );
}

function Skills() {
  const { t, L } = useLang();
  const [active, setActive] = useState(0);
  const group = skills[active];

  return (
    <section className="section">
      <div className="container">
        <div className="section-split">
          <SectionHeading
            eyebrow={t("exp.skills.eyebrow")}
            title={t("exp.skills.title")}
            accent={t("exp.skills.accent")}
            lead={t("exp.skills.lead")}
          />
          <Slot name="exp-skills" className="section-split__slot" />
        </div>
        <div className="skills">
          <Reveal className="skills__tabs" role="tablist" aria-label={t("exp.skills.aria")}>
            {skills.map((s, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={active === i}
                className={`skills__tab ${active === i ? "is-active" : ""}`}
                onClick={() => {
                  setActive(i);
                  store.ui.skillTab = i;
                }}
              >
                {active === i && (
                  <motion.span
                    layoutId="skill-tab"
                    className="skills__tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="mono">0{i + 1}</span>
                <span>{L(s.group)}</span>
              </button>
            ))}
          </Reveal>

          <Reveal className="skills__panel card" delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="skills__cloud"
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  show: { transition: { staggerChildren: 0.035 } },
                  exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
                }}
              >
                {group.items.map((item, i) => (
                  <motion.span
                    key={i}
                    className="skill-pill"
                    variants={{
                      hidden: { opacity: 0, y: 20, scale: 0.9 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
                      exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } },
                    }}
                    whileHover={{ y: -4, scale: 1.04 }}
                  >
                    {L(item)}
                  </motion.span>
                ))}
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
      <div className="marquee-band" style={{ marginTop: "clamp(64px, 8vw, 110px)" }}>
        <Marquee items={marquee} reverse />
      </div>
    </section>
  );
}

export default function Experience() {
  const { t } = useLang();
  return (
    <PageTransition>
      <PageHero
        eyebrow={t("exp.eyebrow")}
        title={t("exp.title")}
        accent={t("exp.accent")}
        lead={t("exp.lead")}
        slot="exp-hero"
      />
      <Timeline />
      <Skills />
    </PageTransition>
  );
}
