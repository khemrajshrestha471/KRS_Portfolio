import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SpotlightCard, itemVariants } from "./Motion";
import Icon from "./Icon";
import { useLang } from "../i18n/LanguageContext";

/*
 * Clickable project tile. Either navigates (linkTo) or calls onOpen,
 * which the Projects page uses to open the detail modal.
 */
export default function ProjectCard({ project, onOpen, linkTo, layout = false }) {
  const { t, L } = useLang();
  const title = L(project.title);
  const body = (
    <>
      <div className="project-card__media">
        <motion.img
          layoutId={onOpen ? `project-img-${project.slug}` : undefined}
          src={project.image}
          alt={t("proj.previewAlt", { title })}
          loading="lazy"
        />
        <span className="project-card__metric mono">{L(project.metric)}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__top">
          <span className="mono muted">{project.year}</span>
          <span className="project-card__arrow">
            <Icon name="arrow" />
          </span>
        </div>
        <h3 className="h3">{title}</h3>
        <p className="muted">{L(project.subtitle)}</p>
        <div className="project-card__stack">
          {project.stack.slice(0, 3).map((tech, i) => (
            <span className="chip" key={i}>
              {L(tech)}
            </span>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <SpotlightCard
      as="article"
      className="project-card"
      variants={itemVariants}
      layout={layout}
      initial={layout ? { opacity: 0, scale: 0.92 } : undefined}
      animate={layout ? { opacity: 1, scale: 1 } : undefined}
      exit={layout ? { opacity: 0, scale: 0.92, transition: { duration: 0.25 } } : undefined}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      {linkTo ? (
        <Link
          to={`${linkTo}?project=${project.slug}`}
          className="project-card__hit"
          data-cursor={t("cursor.view")}
          aria-label={t("proj.viewAria", { title })}
        >
          {body}
        </Link>
      ) : (
        <button
          className="project-card__hit"
          onClick={() => onOpen(project)}
          data-cursor={t("cursor.open")}
          aria-label={t("proj.openAria", { title })}
        >
          {body}
        </button>
      )}
    </SpotlightCard>
  );
}
