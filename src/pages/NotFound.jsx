import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Magnetic, SplitText } from "../components/Motion";
import Icon from "../components/Icon";
import { useLang } from "../i18n/LanguageContext";
import { Slot } from "../components/Chapter";

export default function NotFound() {
  const { t } = useLang();
  return (
    <PageTransition>
      <section className="notfound container">
        <Slot name="nf-slot" className="notfound__slot" />
        <motion.span
          className="notfound__code"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          aria-hidden="true"
        >
          404
        </motion.span>
        <h1 className="h2">
          <SplitText text={t("nf.title")} animateOnMount delay={0.5} />
        </h1>
        <p className="lead">{t("nf.lead")}</p>
        <Magnetic>
          <Link to="/" className="btn btn--primary">
            {t("nf.back")} <Icon name="arrow" />
          </Link>
        </Magnetic>
      </section>
    </PageTransition>
  );
}
