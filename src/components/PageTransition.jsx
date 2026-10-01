import React from "react";
import { motion } from "framer-motion";
import Footer from "./Footer";

/*
 * Page shell. The cover/reveal overlay lives in RouteTransition; this
 * only fades the freshly mounted page up as the columns lift away.
 */
export default function PageTransition({ children }) {
  return (
    <motion.div
      className="page"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.35 } }}
    >
      <main id="main">{children}</main>
      <Footer />
    </motion.div>
  );
}
