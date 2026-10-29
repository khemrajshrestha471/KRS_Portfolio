import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "emailjs-com";
import ReCAPTCHA from "react-google-recaptcha";
import PageTransition from "../components/PageTransition";
import { PageHero } from "../components/Chrome";
import { EASE, Reveal, SpotlightCard, Stagger, itemVariants } from "../components/Motion";
import Icon from "../components/Icon";
import { useTheme } from "../hooks/useTheme";
import { profile, socials } from "../data/profile";
import { useLang } from "../i18n/LanguageContext";
import { emit } from "../three/store";

const channels = [
  {
    icon: "mail",
    label: "contact.email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    copy: profile.email,
  },
  {
    icon: "linkedin",
    label: "LinkedIn",
    value: "in/khemrajshrestha471",
    href: "https://www.linkedin.com/in/khemrajshrestha471/",
  },
  {
    icon: "whatsapp",
    label: "contact.phone",
    value: profile.phone,
    href: `https://wa.me/${profile.phoneE164}`,
    copy: profile.phone,
  },
];

/*
 * reCAPTCHA renders a fixed 304px-wide iframe. Rather than letting it overflow
 * (or wrapping it in a scroll box), scale it down to the available width.
 */
function FitCaptcha({ children }) {
  const outer = useRef(null);
  const inner = useRef(null);
  const [fit, setFit] = useState({ scale: 1, height: 78 });

  useEffect(() => {
    const measure = () => {
      if (!outer.current || !inner.current) return;
      const natural = inner.current.offsetWidth || 304;
      const scale = Math.min(1, outer.current.clientWidth / natural);
      setFit({ scale, height: inner.current.offsetHeight * scale });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(outer.current);
    ro.observe(inner.current);
    measure();
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={outer} className="form__captcha" style={{ height: fit.height || undefined }}>
      <div ref={inner} className="form__captcha-inner" style={{ transform: fit.scale < 1 ? `scale(${fit.scale})` : undefined }}>
        {children}
      </div>
    </div>
  );
}

function Field({ label, name, type = "text", textarea = false, ...rest }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <label className="field">
      <Comp name={name} type={textarea ? undefined : type} placeholder=" " required {...rest} />
      <span className="field__label">{label}</span>
      <span className="field__line" />
    </label>
  );
}

function ChannelCard({ c }) {
  const { t } = useLang();
  const label = t(c.label);
  const [copied, setCopied] = useState(false);
  const copy = async (e) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(c.copy);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (err) {
      window.location.href = c.href;
    }
  };

  return (
    <SpotlightCard className="channel" variants={itemVariants}>
      <a href={c.href} target="_blank" rel="noopener noreferrer" className="channel__main">
        <span className="channel__icon">
          <Icon name={c.icon} />
        </span>
        <span>
          <span className="mono muted channel__label">{label}</span>
          <span className="channel__value">{c.value}</span>
        </span>
      </a>
      {c.copy ? (
        <button className="channel__action" onClick={copy} aria-label={t("contact.copy", { label })}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={copied ? "ok" : "copy"}
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              style={{ display: "inline-flex" }}
            >
              <Icon name={copied ? "check" : "copy"} />
            </motion.span>
          </AnimatePresence>
        </button>
      ) : (
        <span className="channel__action" aria-hidden="true">
          <Icon name="arrow" />
        </span>
      )}
    </SpotlightCard>
  );
}

export default function Contact() {
  const form = useRef(null);
  const { theme } = useTheme();
  const { t, lang } = useLang();
  const [verified, setVerified] = useState(false);

  // The reCAPTCHA widget re-mounts on theme/language change, discarding its token.
  useEffect(() => setVerified(false), [theme, lang]);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = (e) => {
    e.preventDefault();
    setStatus("sending");
    emailjs
      .sendForm("service_zefpl8q", "template_q7kpe0c", form.current, "qiXAomFTvl83lpCKw")
      .then(() => {
        form.current.reset();
        setStatus("sent");
        emit("message-sent"); // the 3D paper plane takes off
      })
      .catch((err) => {
        console.error("Error sending email:", err);
        setStatus("error");
      });
  };

  return (
    <PageTransition>
      <PageHero
        eyebrow={t("contact.eyebrow")}
        title={t("contact.title")}
        accent={t("contact.accent")}
        lead={t("contact.lead")}
        slot="contact-hero"
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container contact">
          <div className="contact__side">
            <Stagger className="channels">
              {channels.map((c) => (
                <ChannelCard key={c.label} c={c} />
              ))}
            </Stagger>

            <Reveal className="contact__location card">
              <div className="contact__map" aria-hidden="true">
                <span className="contact__ping" />
              </div>
              <div>
                <span className="mono muted">{t("contact.basedIn")}</span>
                <p className="h3">{t("contact.city")}</p>
                <p className="muted">{t("contact.tz")}</p>
              </div>
            </Reveal>

            <Reveal className="contact__socials">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  title={s.name}
                  whileHover={{ y: -4, rotate: -6 }}
                >
                  <Icon name={s.icon} />
                </motion.a>
              ))}
            </Reveal>
          </div>

          <Reveal className="contact__form-wrap" delay={0.1}>
            <SpotlightCard className="contact__form-card">
              <AnimatePresence mode="wait">
                {status === "sent" ? (
                  <motion.div
                    key="sent"
                    className="sent"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <svg viewBox="0 0 52 52" className="sent__check" aria-hidden="true">
                      <motion.circle
                        cx="26"
                        cy="26"
                        r="24"
                        fill="none"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, ease: EASE }}
                      />
                      <motion.path
                        fill="none"
                        d="M14 27 l8 8 l16 -18"
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.5, delay: 0.6, ease: EASE }}
                      />
                    </svg>
                    <h3 className="h2">{t("contact.sent.title")}</h3>
                    <p className="muted">{t("contact.sent.text")}</p>
                    <button className="btn" onClick={() => setStatus("idle")}>
                      {t("contact.sent.again")}
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    ref={form}
                    onSubmit={submit}
                    className="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                  >
                    <h2 className="h3">{t("contact.form.title")}</h2>
                    <div className="form__row">
                      <Field label={t("contact.form.name")} name="name" autoComplete="name" />
                      <Field label={t("contact.form.email")} name="email" type="email" autoComplete="email" />
                    </div>
                    <Field label={t("contact.form.subject")} name="subject" />
                    <Field label={t("contact.form.message")} name="message" textarea rows={6} />

                    <FitCaptcha>
                      <ReCAPTCHA
                        key={`${theme}-${lang}`}
                        sitekey="6LfakowiAAAAALbS94ZaquYxhzYOBMhvJ_XlCfTI"
                        theme={theme}
                        hl={lang}
                        onChange={(v) => setVerified(Boolean(v))}
                        onExpired={() => setVerified(false)}
                      />
                    </FitCaptcha>

                    {status === "error" && (
                      <p className="form__error" role="alert">
                        {t("contact.form.error")}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn btn--primary form__submit"
                      disabled={!verified || status === "sending"}
                    >
                      {status === "sending" ? t("contact.form.sending") : t("contact.form.send")}
                      <Icon name="arrow" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </Reveal>
        </div>
      </section>
    </PageTransition>
  );
}
