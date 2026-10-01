import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { PageHero, SectionHeading } from "../components/Chrome";
import { EASE, Reveal, SpotlightCard, Stagger, StaggerItem, itemVariants } from "../components/Motion";
import Icon from "../components/Icon";
import Flag from "../components/Flag";
import { credentials, education, externalLinks, leadership, profile, travel } from "../data/profile";
import PORTRAIT from "../assets/me.jpg";
import RESUME from "../assets/Khem_Raj_Shrestha_Resume.pdf";

const facts = [
  ["Based in", profile.location],
  ["From", profile.origin],
  ["Studying", "M.Sc. Computer Science, KIT"],
  ["Working", "HiWi · MCSE, KIT"],
  ["Licensed", "Registered Computer Engineer (NEC)"],
  ["Travelled", `${travel.countries.length} countries`],
];

function Story() {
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
            Open to research & engineering collaborations
          </div>
        </motion.div>

        <div className="about-story__copy">
          {profile.bio.map((para, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className={i === 0 ? "about-story__first" : "muted"}>{para}</p>
            </Reveal>
          ))}

          <Reveal>
            <blockquote className="quote">
              <span aria-hidden="true">“</span>
              {profile.quote}
            </blockquote>
          </Reveal>

          <Reveal className="about-story__ctas">
            <a href={RESUME} download="Khem_Raj_Shrestha_CV.pdf" className="btn btn--primary btn--static-icon">
              Download CV <Icon name="download" />
            </a>
            <Link to="/experience" className="btn">
              See my experience <Icon name="arrow" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Facts() {
  return (
    <section className="section--tight">
      <div className="container">
        <Stagger className="facts card">
          {facts.map(([k, v]) => (
            <StaggerItem key={k} className="facts__row">
              <span className="mono muted">{k}</span>
              <span>{v}</span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title="Academic"
          accent="journey."
          lead="From a Bachelor's in Computer Engineering in Kathmandu to a Master's in Computer Science in Karlsruhe."
        />
        <div className="edu">
          {education.map((e, i) => (
            <Reveal key={e.school} delay={i * 0.1}>
              <SpotlightCard className="edu__card">
                <div className="edu__year mono">{e.period}</div>
                <div>
                  <div className="edu__head">
                    <h3 className="h3">{e.degree}</h3>
                    {e.current && (
                      <span className="chip chip--live">
                        <span className="pulse-dot" /> Current
                      </span>
                    )}
                  </div>
                  <p className="edu__school">{e.school}</p>
                  <p className="muted">
                    <Icon name="location" /> {e.location}
                  </p>
                  <p className="muted edu__note">{e.note}</p>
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
  return (
    <section className="section--tight">
      <div className="container">
        <Reveal>
          <div className="credential">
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
            <div>
              <span className="eyebrow">Professional credential</span>
              <h3 className="h2 credential__title">{c.title}</h3>
              <p className="lead">
                {c.issuer} — {c.detail}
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

function Travel() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section className="section" ref={ref}>
      <div className="container travel">
        <Reveal className="travel__media">
          <motion.img src={travel.photo} alt={`Khem Raj Shrestha — ${travel.caption.toLowerCase()}`} style={{ y: imgY, scale: 1.2 }} loading="lazy" />
          <span className="travel__caption">
            <Icon name="location" /> {travel.caption}
          </span>
        </Reveal>

        <div className="travel__copy">
          <SectionHeading
            eyebrow="Beyond borders"
            title={`${travel.countries.length} countries`}
            accent="& counting."
            lead={travel.lead}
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
                <Flag code={c.code} name={c.name} className="stamp__flag" />
                <span className="stamp__name">{c.name}</span>
                <span className="stamp__note mono">{c.note || "Visited"}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

function Leadership() {
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Leadership & community"
          title="Building"
          accent="communities."
          lead="I believe great engineers grow by teaching. These roles let me organise, mentor and learn alongside a thousand-plus students."
        />
        <Stagger className="leaders">
          {leadership.map((l, i) => (
            <SpotlightCard key={l.title} className="leader" variants={itemVariants}>
              <span className="leader__num mono">0{i + 1}</span>
              <span className="leader__org mono">{l.org}</span>
              <h3 className="h3">{l.title}</h3>
              <p className="muted">{l.detail}</p>
            </SpotlightCard>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function Beyond() {
  return (
    <section className="section--tight">
      <div className="container">
        <SectionHeading eyebrow="Beyond the code" title="Writing, activities &" accent="certificates." />
        <Stagger className="beyond">
          {externalLinks.map((l) => (
            <motion.a
              key={l.name}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="beyond__link"
              variants={itemVariants}
              data-cursor="Visit"
            >
              <span className="beyond__name">{l.name}</span>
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
  return (
    <PageTransition>
      <PageHero
        eyebrow="About me"
        title="Engineer from Nepal,"
        accent="studying in Germany."
        lead="Curious by nature, rigorous by training — I enjoy turning complex problems into simple, reliable software."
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
