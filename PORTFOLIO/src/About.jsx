import React from "react";
import { motion } from "framer-motion";

const About = () => {
  const word = "ABOUT US";

  const container = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.08, delayChildren: 0.2 },
    },
  };

  // 🔥 KEY CHANGE: animate `top` + `opacity` (NO transforms)
  // This keeps `background-attachment: fixed` working on each letter
  const letter = {
    hidden: { top: "-100vh", opacity: 0 },
    visible: {
      top: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const principles = [
    "Continuous innovation",
    "Precision engineering",
    "Ethical business practices",
    "Sustainable technology",
    "Client-focused service",
  ];

  const sectors = [
    "Agriculture",
    "Infrastructure",
    "Surveillance",
    "Construction",
    "Urban Planning",
    "Environmental Monitoring",
  ];

  return (
    <div className="page about-page">
      <section className="inner-hero inner-hero-about">
        <div className="inner-hero-overlay" />
        <div className="about-mask">
          <motion.h1
            variants={container}
            initial="hidden"
            animate="visible"
            aria-label={word}
          >
            {word.split("").map((char, i) => (
              <motion.span
                key={`${char}-${i}`}
                variants={letter}
                className="about-letter"
                aria-hidden="true"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </motion.h1>
        </div>
      </section>

      <section className="about-content-section about-redesign relative-z section-about-clear">
        <div className="about-redesign-top">
          <motion.div
            className="about-intro-card glass-content-card"
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="about-kicker">ABOUT VINKALAM AEROSPACE</p>
            <h2>Engineering reliable aerial systems for modern India</h2>
            <p>
              Vinkalam Aerospace OPC Private Limited is an Indian aerospace company focused on the
              development and manufacturing of advanced aerial systems and drone-based technologies.
              Established on January 28, 2026, and registered in Puducherry, the company operates as a
              One Person Company (OPC) under the leadership of Director Puthupattan Pravin.
            </p>
          </motion.div>

          <motion.div
            className="about-company-meta"
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <article className="about-image-card">
              <img src="/assets/logo.png" alt="Vinkalam Aerospace logo" loading="lazy" />
            </article>
            <article className="meta-item glass-content-card">
              <h3>Company Name</h3>
              <p>Vinkalam Aerospace OPC Private Limited</p>
            </article>
            <article className="meta-item glass-content-card">
              <h3>Company Identification Number</h3>
              <p><strong>CIN:</strong> U30300PY2026OPC009613</p>
            </article>
            <article className="meta-item glass-content-card">
              <h3>Registered Office</h3>
              <p>Puducherry, India</p>
            </article>
          </motion.div>
        </div>

        <motion.div
          className="about-mission-vision-grid"
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <article className="about-focus-card glass-content-card">
            <h3>Our Vision</h3>
            <p>
              To become a leading aerospace and drone technology company delivering intelligent aerial
              solutions that transform industries through innovation, safety, and sustainability.
            </p>
          </article>

          <article className="about-focus-card glass-content-card">
            <h3>Our Mission</h3>
            <p>
              Our mission is to design and deliver high-quality aerospace and drone solutions that exceed
              client expectations through responsible engineering and future-ready technology.
            </p>
          </article>
        </motion.div>

        <motion.div
          className="about-bottom-grid"
          initial={{ y: 36, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <article className="about-panel glass">
            <h3>Our Principles</h3>
            <ul>
              {principles.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>

          <article className="about-panel glass">
            <h3>Sectors We Support</h3>
            <div className="sector-tags">
              {sectors.map((sector) => (
                <span key={sector} className="sector-tag">{sector}</span>
              ))}
            </div>
          </article>
        </motion.div>

        <motion.div
          className="about-gallery-grid"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <article className="about-gallery-item">
            <img src="/assets/Drone-infrastructure-monitoring.webp" alt="Drone monitoring infrastructure" loading="lazy" />
          </article>
          <article className="about-gallery-item">
            <img src="/assets/Drone-thermal-imaging.webp" alt="Thermal drone inspection operations" loading="lazy" />
          </article>
          <article className="about-gallery-item">
            <img src="/assets/Topographic.webp" alt="Topographic survey mapping by drones" loading="lazy" />
          </article>
        </motion.div>
      </section>
    </div>
  );
};

export default About;