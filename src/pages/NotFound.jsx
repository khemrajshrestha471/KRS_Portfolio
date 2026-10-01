import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PageTransition from "../components/PageTransition";
import { Magnetic, SplitText } from "../components/Motion";
import Icon from "../components/Icon";

export default function NotFound() {
  return (
    <PageTransition>
      <section className="notfound container">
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
          <SplitText text="This page wandered off." animateOnMount delay={0.5} />
        </h1>
        <p className="lead">The page you're looking for doesn't exist or has moved.</p>
        <Magnetic>
          <Link to="/" className="btn btn--primary">
            Back home <Icon name="arrow" />
          </Link>
        </Magnetic>
      </section>
    </PageTransition>
  );
}
