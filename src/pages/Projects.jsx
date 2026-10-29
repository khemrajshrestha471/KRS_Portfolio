import React, { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { PageHero } from "../components/Chrome";
import { EASE, Reveal } from "../components/Motion";
import ProjectCard from "../components/ProjectCard";
import Icon from "../components/Icon";
import { projectFilters, projects } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import { lockScroll, unlockScroll } from "../hooks/smoothScroll";

function ProjectModal({ project, onClose }) {
  const { t, L } = useLang();
  const title = L(project.title);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    lockScroll();
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockScroll();
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      className="modal"
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { delay: 0.1 } }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <motion.div
        className="modal__panel"
        onClick={(e) => e.stopPropagation()}
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <button className="modal__close" onClick={onClose} aria-label={t("close")} autoFocus>
          <Icon name="close" />
        </button>
        <div className="modal__media">
          <motion.img layoutId={`project-img-${project.slug}`} src={project.image} alt={t("proj.previewAlt", { title })} />
        </div>
        <motion.div
          className="modal__body"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}
        >
          {[
            <div className="modal__meta" key="meta">
              <span className="chip">{project.year}</span>
              {project.category.map((c) => (
                <span className="chip" key={c}>
                  {t(`proj.cat.${c}`)}
                </span>
              ))}
            </div>,
            <h2 id="modal-title" className="h2" key="title">
              {title}
            </h2>,
            <p className="gradient-text modal__metric mono" key="metric">
              {L(project.metric)}
            </p>,
            <p className="lead" key="desc">
              {L(project.description)}
            </p>,
            <div className="project-card__stack" key="stack">
              {project.stack.map((tech, i) => (
                <span className="chip" key={i}>
                  {L(tech)}
                </span>
              ))}
            </div>,
            <div className="modal__actions" key="actions">
              {project.live && (
                <a className="btn btn--primary" href={project.live} target="_blank" rel="noopener noreferrer">
                  {t("proj.live")} <Icon name="arrow" />
                </a>
              )}
              {project.github && (
                <a className="btn" href={project.github} target="_blank" rel="noopener noreferrer">
                  <Icon name="github" /> {t("proj.source")}
                </a>
              )}
            </div>,
          ].map((node) => (
            <motion.div
              key={node.key}
              variants={{
                hidden: { opacity: 0, y: 16 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
              }}
            >
              {node}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

export default function Projects() {
  const { t } = useLang();
  const [filter, setFilter] = useState("All");
  const [params, setParams] = useSearchParams();
  const active = projects.find((p) => p.slug === params.get("project"));

  const visible = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category.includes(filter))),
    [filter]
  );

  const open = (p) => setParams({ project: p.slug }, { replace: true });
  const close = () => setParams({}, { replace: true });

  return (
    <PageTransition>
      <PageHero
        eyebrow={t("proj.eyebrow")}
        title={t("proj.title")}
        accent={t("proj.accent")}
        lead={t("proj.lead")}
        slot="proj-hero"
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="filters" role="tablist" aria-label={t("proj.filtersAria")}>
            {projectFilters.map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`filters__btn ${filter === f ? "is-active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {filter === f && (
                  <motion.span
                    layoutId="filter-pill"
                    className="filters__pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{t(`proj.cat.${f}`)}</span>
                <span className="filters__count mono">
                  {f === "All" ? projects.length : projects.filter((p) => p.category.includes(f)).length}
                </span>
              </button>
            ))}
          </Reveal>

          <LayoutGroup>
            <motion.div layout className="projects-grid projects-grid--all">
              <AnimatePresence mode="popLayout">
                {visible.map((p) => (
                  <ProjectCard key={p.slug} project={p} onOpen={open} layout />
                ))}
              </AnimatePresence>
            </motion.div>

            <AnimatePresence>{active && <ProjectModal key={active.slug} project={active} onClose={close} />}</AnimatePresence>
          </LayoutGroup>

          <Reveal className="more-work">
            <p className="muted">{t("proj.more")}</p>
            <a
              className="btn"
              href="https://github.com/khemrajshrestha471"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="github" /> github.com/khemrajshrestha471
            </a>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
