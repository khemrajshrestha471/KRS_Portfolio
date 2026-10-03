import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import Icon from "./Icon";
import { EASE } from "./Motion";
import { useLang } from "../i18n/LanguageContext";

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/* Warm the browser cache so the viewer opens instantly. */
const preload = (src) => {
  const img = new Image();
  img.src = src;
};

/*
 * Document chip shown inside an experience card: thumbnail of the real
 * page + label. Opens the centered viewer.
 */
export function CertificateButton({ certificate, company, period }) {
  const { t, L } = useLang();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef(null);

  const close = useCallback(() => {
    setOpen(false);
    // Return focus to where the user was.
    requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  return (
    <>
      <button
        ref={triggerRef}
        className="cert-chip"
        onClick={() => setOpen(true)}
        onMouseEnter={() => preload(certificate.image)}
        onFocus={() => preload(certificate.image)}
        data-cursor={t("cursor.view")}
        aria-haspopup="dialog"
      >
        <span className="cert-chip__thumb">
          <img src={certificate.thumb} alt="" loading="lazy" />
        </span>
        <span className="cert-chip__text">
          <span className="cert-chip__cta">
            <Icon name="award" /> {t("cert.view")}
          </span>
          <span className="cert-chip__meta mono">
            {L(certificate.title)} · {L(certificate.issued)}
          </span>
        </span>
        <span className="cert-chip__arrow" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <CertificateViewer certificate={certificate} company={company} period={period} onClose={close} />
        )}
      </AnimatePresence>
    </>
  );
}

function CertificateViewer({ certificate, company, period, onClose }) {
  const { t, L } = useLang();
  const title = L(certificate.title);
  const [loaded, setLoaded] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const panelRef = useRef(null);
  const stageRef = useRef(null);
  const imgRef = useRef(null);
  const anchor = useRef(null); // where to keep the clicked point after zooming

  // Lock page scroll, close on Escape, keep Tab focus inside the dialog.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "Tab") {
        const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)];
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        // Focus can land on <body> (e.g. after clicking the image) — pull it back in.
        if (!panelRef.current.contains(document.activeElement)) {
          e.preventDefault();
          (e.shiftKey ? last : first).focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      } else if ((e.key === "+" || e.key === "=" || e.key === "-") && !e.ctrlKey && !e.metaKey) {
        setZoomed(e.key !== "-");
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  // After zooming in, scroll so the point that was clicked stays under the pointer.
  useLayoutEffect(() => {
    const stage = stageRef.current;
    const img = imgRef.current;
    if (!stage || !img) return;
    if (zoomed && anchor.current) {
      const { fx, fy, ox, oy } = anchor.current;
      // offsetLeft/Top include the stage padding around the page.
      stage.scrollLeft = img.offsetLeft + fx * img.offsetWidth - ox;
      stage.scrollTop = img.offsetTop + fy * img.offsetHeight - oy;
    } else if (!zoomed) {
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    }
    anchor.current = null;
  }, [zoomed]);

  const toggleZoomAt = (e) => {
    if (!zoomed) {
      const r = imgRef.current.getBoundingClientRect();
      const s = stageRef.current.getBoundingClientRect();
      anchor.current = {
        fx: (e.clientX - r.left) / r.width,
        fy: (e.clientY - r.top) / r.height,
        ox: e.clientX - s.left,
        oy: e.clientY - s.top,
      };
    }
    setZoomed((z) => !z);
  };

  return createPortal(
    <motion.div
      className="cert-modal"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.25, delay: 0.05 } }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        className="cert-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cert-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.97, transition: { duration: 0.25 } }}
        transition={{ duration: 0.55, ease: EASE }}
      >
        <header className="cert-modal__head">
          <span className="cert-modal__badge" aria-hidden="true">
            <Icon name="award" />
          </span>
          <div className="cert-modal__titles">
            <h2 id="cert-title">{title}</h2>
            <p className="muted">
              {company} · <span className="mono">{period}</span>
            </p>
          </div>
          <div className="cert-modal__actions">
            <button
              className="icon-btn"
              onClick={() => setZoomed((z) => !z)}
              aria-pressed={zoomed}
              title={zoomed ? `${t("cert.fit")} (−)` : `${t("cert.zoomIn")} (+)`}
              aria-label={zoomed ? t("cert.fit") : t("cert.zoomIn")}
            >
              <Icon name={zoomed ? "zoomOut" : "zoomIn"} />
            </button>
            <a
              className="icon-btn"
              href={certificate.image}
              target="_blank"
              rel="noopener noreferrer"
              title={t("cert.openTab")}
              aria-label={t("cert.openTab")}
            >
              <Icon name="external" />
            </a>
            <a
              className="icon-btn"
              href={certificate.image}
              download={certificate.file}
              title={t("cert.download")}
              aria-label={t("cert.download")}
            >
              <Icon name="download" />
            </a>
            <button className="icon-btn icon-btn--close" onClick={onClose} title={t("cert.close")} aria-label={t("close")} autoFocus>
              <Icon name="close" />
            </button>
          </div>
        </header>

        <div ref={stageRef} className={`cert-modal__stage ${zoomed ? "is-zoomed" : ""}`}>
          {!loaded && <div className="cert-modal__skeleton" aria-hidden="true" />}
          <motion.img
            ref={imgRef}
            src={certificate.image}
            alt={t("cert.alt", { title, company })}
            className="cert-modal__img"
            onLoad={() => setLoaded(true)}
            onClick={toggleZoomAt}
            initial={false}
            animate={loaded ? { opacity: 1, filter: "blur(0px)" } : { opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.5, ease: EASE }}
            draggable={false}
          />
        </div>

        <AnimatePresence>
          {loaded && !zoomed && (
            <motion.p
              className="cert-modal__hint mono"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.4 } }}
              exit={{ opacity: 0, y: 8 }}
            >
              {t("cert.hint")}
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>,
    document.body
  );
}
