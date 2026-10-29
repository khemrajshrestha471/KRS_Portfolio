import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { PageHero, SectionHeading } from "../components/Chrome";
import { EASE, Reveal, SpotlightCard, Stagger, StaggerItem, itemVariants } from "../components/Motion";
import Icon from "../components/Icon";
import Flag from "../components/Flag";
import { Slot } from "../components/Chapter";
import { credentials, education, externalLinks, leadership, profile, travel } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import PORTRAIT from "../assets/me.jpg";
import RESUME from "../assets/Khem_Raj_Shrestha_Resume.pdf";

const facts = [
  ["basedIn", profile.location],
  ["from", profile.origin],
  ["studying", { en: "M.Sc. Computer Science, KIT", de: "M.Sc. Informatik, KIT" }],
  ["working", "HiWi · MCSE, KIT"],
  ["licensed", "Registered Computer Engineer (NEC)"],
  ["travelled", null], // filled in with the country count
];

function Story() {
  const { t, L } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const clip = useTransform(scrollYProgress, [0, 0.35], ["inset(8% 8% 8% 8% round 28px)", "inset(0% 0% 0% 0% round 28px)"]);

  return (
    <section className="section" ref={ref} style={{ paddingTop: 0 }}>
      <div className="container about-story">
        <motion.div className="about-story__media" style={{ clipPath: clip }}>
          <motion.img src={PORTRAIT} alt="Khem Raj Shrestha" style={{ y: imgY, scale: 1.18 }} />
          <div className="about-story__badge">
            <span className="pulse-dot" />
            {t("about.badge")}
          </div>
        </motion.div>

        <div className="about-story__copy">
          {L(profile.bio).map((para, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? "about-story__first" : "muted"}>{para}</p>
            </Reveal>
          ))}

          <Reveal>
            <blockquote className="quote">
              <span aria-hidden="true">“</span>
              {L(profile.quote)}
            </blockquote>
          </Reveal>

          <Reveal className="about-story__ctas">
            <a href={RESUME} download="Khem_Raj_Shrestha_CV.pdf" className="btn btn--primary btn--static-icon">
              {t("downloadCv")} <Icon name="download" />
            </a>
            <Link to="/experience" className="btn">
              {t("about.seeExperience")} <Icon name="arrow" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  const { t, L } = useLang();
  return (
    <section className="section--tight">
      <div className="container">
        <Stagger className="facts card">
          {facts.map(([k, v]) => (
            <StaggerItem key={k} className="facts__row">
              <span className="mono muted">{t(`about.fact.${k}`)}</span>
              <span>{v === null ? t("about.countries", { n: travel.countries.length }) : L(v)}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Education() {
  const { t, L } = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="section-split">
          <SectionHeading
            eyebrow={t("about.edu.eyebrow")}
            title={t("about.edu.title")}
            accent={t("about.edu.accent")}
            lead={t("about.edu.lead")}
          />
          <Slot name="about-edu" className="section-split__slot" />
        </div>
        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={i} delay={i * 0.1}>
              <SpotlightCard className="edu__card">
                <div className="edu__year mono">{L(e.period)}</div>
                <div>
                  <div className="edu__head">
                    <h3 className="h3">{L(e.degree)}</h3>
                    {e.current && (
                      <span className="chip chip--live">
                        <span className="pulse-dot" /> {t("current")}
                      </span>
                    )}
                  </div>
                  <p className="edu__school">{L(e.school)}</p>
                  <p className="muted">
                    <Icon name="location" /> {L(e.location)}
                  </p>
                  <p className="muted edu__note">{L(e.note)}</p>
                </div>
                <span className="edu__index mono" aria-hidden="true">
                  0{education.length - i}
                </span>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Credentials() {
  const c = credentials[0];
  const { t, L } = useLang();
  return (
    <section className="section--tight">
      <div className="container">
        <Reveal>
          <div className="credential">
            <Slot name="about-medal" className="credential__slot">
              <motion.div
                className="credential__seal"
                initial={{ rotate: -120, scale: 0.6, opacity: 0 }}
                whileInView={{ rotate: 0, scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, ease: EASE }}
              >
                <svg viewBox="0 0 120 120" className="credential__ring" aria-hidden="true">
                  <defs>
                    <path id="seal-circle" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" />
                  </defs>
                  <text>
                    <textPath href="#seal-circle">NEPAL ENGINEERING COUNCIL · REGISTERED ·</textPath>
                  </text>
                </svg>
                <Icon name="badge" className="credential__icon" />
              </motion.div>
            </Slot>
            <div>
              <span className="eyebrow">{t("about.credential.eyebrow")}</span>
              <h3 className="h2 credential__title">{c.title}</h3>
              <p className="lead">
                {c.issuer} — {L(c.detail)}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

const STAMP_TILT = [-6, 4, -3, 7, -5, 3, -8];
const STAMP_TONE = ["accent", "accent-2", "accent-3"];

/*
 * Black & white photo; the colour version spreads out in a circle from where
 * the pointer enters and shrinks back toward where it leaves. Touch: tap toggles.
 */
function ColorReveal({ src, alt, y, children }) {
  const [on, setOn] = useState(false);
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const lastPointer = useRef("mouse");
  const reduce = useReducedMotion();

  const at = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const circle = (radius) => `circle(${radius}% at ${origin.x}% ${origin.y}%)`;

  return (
    <Reveal
      className={`travel__media ${on ? "is-colour" : ""}`}
      onPointerEnter={(e) => {
        lastPointer.current = e.pointerType;
        if (e.pointerType === "mouse") {
          at(e);
          setOn(true);
        }
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === "mouse") {
          at(e);
          setOn(false);
        }
      }}
      onClick={(e) => {
        if (lastPointer.current === "mouse") return;
        at(e);
        setOn((v) => !v);
      }}
    >
      <motion.div className="travel__frame" style={{ y, scale: 1.2 }}>
        <img src={src} alt={alt} loading="lazy" className="travel__img travel__img--bw" />
        <motion.img
          src={src}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="travel__img travel__img--colour"
          initial={false}
          animate={{ clipPath: circle(on ? 150 : 0) }}
          transition={{ duration: reduce ? 0 : on ? 0.9 : 0.6, ease: EASE }}
        />
      </motion.div>
      {children}
    </Reveal>
  );
}

function Travel() {
  const { t, L } = useLang();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="section" ref={ref}>
      <div className="container travel">
        <ColorReveal src={travel.photo} alt={`Khem Raj Shrestha — ${L(travel.caption)}`} y={imgY}>
          <span className="travel__caption">
            <Icon name="location" /> {L(travel.caption)}
            <span className="travel__hint" aria-hidden="true">
              <span className="travel__hint--hover">· {t("about.travel.hintHover")}</span>
              <span className="travel__hint--tap">· {t("about.travel.hintTap")}</span>
            </span>
          </span>
        </ColorReveal>

        <div className="travel__copy">
          <SectionHeading
            eyebrow={t("about.travel.eyebrow")}
            title={t("about.countries", { n: travel.countries.length })}
            accent={t("about.travel.accent")}
            lead={L(travel.lead)}
          />

          <motion.ul
            className="stamps"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-60px" }}
            variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } } }}
          >
            {travel.countries.map((c, i) => (
              <motion.li
                key={c.code}
                className={`stamp stamp--${STAMP_TONE[i % STAMP_TONE.length]}`}
                style={{ rotate: STAMP_TILT[i % STAMP_TILT.length] }}
                variants={{
                  hidden: { opacity: 0, scale: 1.8 },
                  show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 18 } },
                }}
                whileHover={{ rotate: 0, scale: 1.08, transition: { type: "spring", stiffness: 300, damping: 15 } }}
              >
                <Flag code={c.code} name={L(c.name)} className="stamp__flag" />
                <span className="stamp__name">{L(c.name)}</span>
                <span className="stamp__note mono">{c.note ? L(c.note) : t("about.travel.visited")}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  const { t, L } = useLang();
  return (
    <section className="section">
      <div className="container">
        <div className="section-split">
          <SectionHeading
            eyebrow={t("about.lead.eyebrow")}
            title={t("about.lead.title")}
            accent={t("about.lead.accent")}
            lead={t("about.lead.lead")}
          />
          <Slot name="about-leaders" className="section-split__slot" />
        </div>
        <Stagger className="leaders">
          {leadership.map((l, i) => (
            <SpotlightCard key={l.org} className="leader" variants={itemVariants}>
              <span className="leader__num mono">0{i + 1}</span>
              <span className="leader__org mono">{l.org}</span>
              <h3 className="h3">{L(l.title)}</h3>
              <p className="muted">{L(l.detail)}</p>
            </SpotlightCard>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Beyond() {
  const { t, L } = useLang();
  return (
    <section className="section--tight">
      <div className="container">
        <SectionHeading
          eyebrow={t("about.beyond.eyebrow")}
          title={t("about.beyond.title")}
          accent={t("about.beyond.accent")}
        />
        <Stagger className="beyond">
          {externalLinks.map((l) => (
            <motion.a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="beyond__link"
              variants={itemVariants}
              data-cursor={t("cursor.visit")}
            >
              <span className="beyond__name">{L(l.name)}</span>
              <span className="beyond__url mono muted">{l.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
              <span className="beyond__arrow">
                <Icon name="arrow" />
              </span>
            </motion.a>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

export default function About() {
  const { t } = useLang();
  return (
    <PageTransition>
      <PageHero
        eyebrow={t("about.eyebrow")}
        title={t("about.title")}
        accent={t("about.accent")}
        lead={t("about.lead")}
        slot="about-hero"
      />
      <Story />
      <Facts />
      <Education />
      <Credentials />
      <Leadership />
      <Travel />
      <Beyond />
    </PageTransition>
  );
}
