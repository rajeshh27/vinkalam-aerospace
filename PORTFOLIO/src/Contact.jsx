import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Building2 } from "lucide-react";

const FOUNDER_FIRST = "Puthupattan";
const FOUNDER_LAST = "Pravin";
const ORGANIZATION_LONG = "Vinkalam Aerospace OPC Private Limited";

const Contact = () => {
  const word = "CONTACT US";
  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
  };
  const letter = {
    hidden: { top: "-70vh", opacity: 0 },
    visible: {
      top: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const nameWordVariants = {
    hidden: { opacity: 0, y: 12 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.28 + i * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    }),
  };

  const orgWordVariants = {
    hidden: { opacity: 0, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      transition: { duration: 0.48 },
    },
  };

  const founderNameWrap = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.12,
      },
    },
  };

  const orgLineWrap = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.45,
      },
    },
  };

  const orgPieces = ORGANIZATION_LONG.split(" ");

  return (
    <div className="page contact-page">
      <section className="inner-hero inner-hero-contact">
        <div className="inner-hero-overlay" />
        <motion.h1
          variants={container}
          initial="hidden"
          animate="visible"
          aria-label={word}
          className="inner-hero-word"
        >
          {word.split("").map((char, i) => (
            <motion.span key={`${char}-${i}`} variants={letter} className="about-letter" aria-hidden="true">
              {char === " " ? "\u00A0" : char}
            </motion.span>
          ))}
        </motion.h1>
      </section>

      <div className="contact-panel section-royal">
        <div className="contact-shell">
          <motion.article
            className="contact-founder-hero glass-content-card"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="contact-founder-photo-wrap">
              <img
                src="/assets/founder.png"
                alt="Puthupattan Pravin, Director at Vinkalam Aerospace"
                className="contact-founder-photo-display"
                loading="lazy"
              />
            </div>
            <div className="contact-founder-copy">
              <motion.p
                className="contact-founder-name-line"
                initial="hidden"
                animate="visible"
                variants={founderNameWrap}
              >
                <motion.span className="contact-name-span" variants={nameWordVariants} custom={0}>
                  {FOUNDER_FIRST}
                </motion.span>
                <motion.span className="contact-name-span" variants={nameWordVariants} custom={1}>
                  {FOUNDER_LAST}
                </motion.span>
              </motion.p>
              <p className="contact-founder-role">Director · Founder</p>
              <motion.p className="contact-org-animated" initial="hidden" animate="visible" variants={orgLineWrap}>
                {orgPieces.map((piece, wi) => (
                  <motion.span key={piece + wi} className="contact-org-word" variants={orgWordVariants}>
                    {piece}
                  </motion.span>
                ))}
              </motion.p>
            </div>
          </motion.article>

          <div className="contact-aside">
            <motion.div
              className="contact-aside-block contact-aside-details glass-content-card"
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            >
              <p className="contact-subtitle-themed">REACH US</p>
              <h2 className="contact-title-themed">Vinkalam Aerospace</h2>
              <div className="contact-details contact-details-contact">
                <div className="contact-item contact-item-start">
                  <div className="contact-icon-themed">
                    <Building2 size={16} />
                  </div>
                  <span className="contact-text-themed">CIN: U30300PY2026OPC009613</span>
                </div>
                <a className="contact-item" href="mailto:vinkalamaerospace@gmail.com">
                  <div className="contact-icon-themed">
                    <Mail size={16} />
                  </div>
                  <span className="contact-text-themed">vinkalamaerospace@gmail.com</span>
                </a>
                <a className="contact-item" href="tel:+919487584102">
                  <div className="contact-icon-themed">
                    <Phone size={16} />
                  </div>
                  <span className="contact-text-themed">+91 94875 84102</span>
                </a>
                <a className="contact-item" href="tel:+919789595081">
                  <div className="contact-icon-themed">
                    <Phone size={16} />
                  </div>
                  <span className="contact-text-themed">+91 97895 95081</span>
                </a>
                <div className="contact-item contact-item-start">
                  <div className="contact-icon-themed">
                    <MapPin size={16} />
                  </div>
                  <span className="contact-text-themed">
                    No.10, Govt High School Road, Muthu Kumaran Nagar, Pooranankuppam, Puducherry, India
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="contact-map-wrap contact-map-compact"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            >
              <iframe
                title="Vinkalam Aerospace location map"
                src="https://www.google.com/maps?q=Pooranankuppam%20Puducherry&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
