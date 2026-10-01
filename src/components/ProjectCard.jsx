import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SpotlightCard, itemVariants } from "./Motion";
import Icon from "./Icon";

/*
 * Clickable project tile. Either navigates (linkTo) or calls onOpen,
 * which the Projects page uses to open the detail modal.
 */
export default function ProjectCard({ project, onOpen, linkTo, layout = false }) {
  const body = (
    <>
      <div className="project-card__media">
        <motion.img
          layoutId={onOpen ? `project-img-${project.slug}` : undefined}
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
        />
        <span className="project-card__metric mono">{project.metric}</span>
      </div>
      <div className="project-card__body">
        <div className="project-card__top">
          <span className="mono muted">{project.year}</span>
          <span className="project-card__arrow">
            <Icon name="arrow" />
          </span>
        </div>
        <h3 className="h3">{project.title}</h3>
        <p className="muted">{project.subtitle}</p>
        <div className="project-card__stack">
          {project.stack.slice(0, 3).map((t) => (
            <span className="chip" key={t}>
              {t}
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
          data-cursor="View"
          aria-label={`View ${project.title}`}
        >
          {body}
        </Link>
      ) : (
        <button
          className="project-card__hit"
          onClick={() => onOpen(project)}
          data-cursor="Open"
          aria-label={`Open details for ${project.title}`}
        >
          {body}
        </button>
      )}
    </SpotlightCard>
  );
}
