import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Marquee, PageHero, SectionHeading } from "../components/Chrome";
import { EASE, Reveal, SpotlightCard } from "../components/Motion";
import Icon from "../components/Icon";
import { CertificateButton } from "../components/CertificateViewer";
import { experience, marquee, skills } from "../data/profile";

function TimelineItem({ job, index }) {
  return (
    <motion.li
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
        <span className="tl__period mono">{job.period}</span>
        <span className="chip">{job.type}</span>
        {job.current && (
          <span className="chip chip--live">
            <span className="pulse-dot" /> Current
          </span>
        )}
      </div>
      <SpotlightCard className="tl__card">
        <span className="tl__index mono" aria-hidden="true">
          {String(experience.length - index).padStart(2, "0")}
        </span>
        <h3 className="h3">{job.role}</h3>
        <p className="tl__company">
          {job.company}
          {job.team && <span className="tl__team"> · {job.team}</span>}
        </p>
        <p className="muted tl__location">
          <Icon name="location" /> {job.location}
        </p>
        <ul className="tl__points">
          {job.points.map((p, i) => (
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
          {job.tags.map((t) => (
            <span className="chip" key={t}>
              {t}
            </span>
          ))}
        </div>
        {job.certificate && (
          <div className="tl__cert">
            <CertificateButton certificate={job.certificate} company={job.company} period={job.period} />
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

  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="tl" ref={ref}>
          <div className="tl__track">
            <motion.div className="tl__progress" style={{ scaleY }} />
          </div>
          <ol className="tl__list">
            {experience.map((job, i) => (
              <TimelineItem key={job.company + job.role} job={job} index={i} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [active, setActive] = useState(0);
  const group = skills[active];

  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Toolbox"
          title="Technologies I"
          accent="work with."
          lead="A pragmatic toolkit refined across research, startups and production SaaS."
        />
        <div className="skills">
          <Reveal className="skills__tabs" role="tablist" aria-label="Skill categories">
            {skills.map((s, i) => (
              <button
                key={s.group}
                role="tab"
                aria-selected={active === i}
                className={`skills__tab ${active === i ? "is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                {active === i && (
                  <motion.span
                    layoutId="skill-tab"
                    className="skills__tab-bg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="mono">0{i + 1}</span>
                <span>{s.group}</span>
              </button>
            ))}
          </Reveal>

          <Reveal className="skills__panel card" delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={group.group}
                className="skills__cloud"
                initial="hidden"
                animate="show"
                exit="exit"
                variants={{
                  show: { transition: { staggerChildren: 0.035 } },
                  exit: { transition: { staggerChildren: 0.015, staggerDirection: -1 } },
                }}
              >
                {group.items.map((item) => (
                  <motion.span
                    key={item}
                    className="skill-pill"
                    variants={{
                      hidden: { opacity: 0, y: 20, scale: 0.9 },
                      show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 300, damping: 20 } },
                      exit: { opacity: 0, y: -10, scale: 0.95, transition: { duration: 0.15 } },
                    }}
                    whileHover={{ y: -4, scale: 1.04 }}
                  >
                    {item}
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
  return (
    <PageTransition>
      <PageHero
        eyebrow="Career"
        title="Where I've"
        accent="made an impact."
        lead="From campus web development in Kathmandu to AI-powered SaaS and academic research at KIT — here is the path so far."
      />
      <Timeline />
      <Skills />
    </PageTransition>
  );
}
