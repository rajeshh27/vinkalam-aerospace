import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from "react-router-dom";

const featuredServices = [
  {
    id: "01",
    title: "Geo-Spatial Services",
    desc: "Land surveying, GIS mapping, environmental monitoring, and terrain modeling.",
    image: "/assets/Topographic.webp",
    href: "/services#geo-spatial-services",
  },
  {
    id: "02",
    title: "Building Information Modelling (BIM)",
    desc: "Intelligent 3D BIM for design, construction, and facility lifecycle management.",
    image: "/assets/Drone-infrastructure-monitoring.webp",
    href: "/services#building-information-modelling-bim",
  },
  {
    id: "03",
    title: "CAD Conversion & Drafting Services",
    desc: "2D/3D drafting and digital blueprint conversion for modern engineering teams.",
    image: "/assets/Volumetric-Stockpile.webp",
    href: "/services#cad-conversion--drafting-services",
  },
  {
    id: "04",
    title: "GPR Surveys",
    desc: "Non-invasive subsurface analysis for safer planning and execution.",
    image: "/assets/DataAnalytics.webp",
    href: "/services#gpr-surveys",
  },
  {
    id: "05",
    title: "Drone Survey Solutions",
    desc: "Topographic mapping, infrastructure inspection, and site progress monitoring.",
    image: "/assets/Drone-thermal-imaging.webp",
    href: "/services#drone-survey-solutions",
  },
  {
    id: "06",
    title: "Drone Surveillance & Public Safety Support",
    desc: "Aerial monitoring for surveillance, emergency response, and public safety missions.",
    image: "/assets/Security-Surveillance.webp",
    href: "/services#drone-surveillance--public-safety-support",
  },
];

const whyChooseUs = [
  "Innovation-Driven Technology",
  "Precision & Reliability",
  "Industry Expertise",
  "Safety & Compliance",
  "Client-Centric Approach",
];

const App = () => {
  // --- PARALLAX EFFECT FOR HERO DRONE ---
  const { scrollY } = useScroll();
  const droneY = useTransform(scrollY, [0, 1000], [0, 300]);

  const taglinesRef = useRef(null);
  const { scrollYProgress: taglineProgress } = useScroll({
    target: taglinesRef,
    offset: ["start end", "end start"],
  });
  const newsX1 = useTransform(taglineProgress, [0, 0.5], ["-100%", "0%"]);
  const newsX2 = useTransform(taglineProgress, [0, 0.5], ["100%", "0%"]);
  const newsOpacity = useTransform(taglineProgress, [0.18, 0.5], [0, 1]);

  const servicesRef = useRef(null);

  const scrollToServices = () => {
    servicesRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="portfolio-container">
      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-bg-text">
          <motion.h1
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 0.05, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            VINKALAM
          </motion.h1>
        </div>

        <div className="hero-content">
          <div className="hero-left">
            <motion.p
              className="hero-tagline"
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              Welcome to the Era of Intelligent Flight
            </motion.p>

            <p className="hero-desc">
              Vinkalam Aerospace pioneers next-generation aviation and drone technologies, delivering
              smarter, faster, and safer aerial solutions for modern industries. From precision mapping and
              surveillance to advanced aerial transport systems, we help organizations improve efficiency,
              accuracy, and operational intelligence through innovative aerospace engineering.
            </p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button type="button" className="cta-button" onClick={scrollToServices}>
                Get Started
                <ArrowRight size={18} />
              </button>
            </motion.div>

            <motion.div
              className="hero-mini-note"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05 }}
            >
              Delivering Intelligent Aerial Services Across India.
            </motion.div>
          </div>

          <div className="hero-right">
            <motion.div
              className="drone-wrapper"
              style={{ y: droneY }}
            >
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 6, ease: "easeInOut", repeat: Infinity }}
              >
              <motion.img
                src="/assets/drone.png"
                alt="Vinkalam Drone"
                className="drone-img"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
              <motion.div
                className="drone-shadow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5, delay: 0.2 }}
              ></motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

      </section>

      <section
        ref={taglinesRef}
        className="home-brand-strip home-brand-marquee-shell relative-z"
        aria-labelledby="home-brand-lines-title"
      >
        <h2 id="home-brand-lines-title" className="visually-hidden">
          Vinkalam mission lines — Engineering the sky and empowering the future
        </h2>
        <div className="glass-strip home-brand-marquee-inner">
          <motion.p
            style={{ x: newsX1, opacity: newsOpacity }}
            className="home-tagline-marquee-line home-tag-line-1 news-slide-line"
          >
            Engineering the Sky
          </motion.p>
          <motion.p
            style={{ x: newsX2, opacity: newsOpacity }}
            className="home-tagline-marquee-line home-tag-line-2 news-slide-line"
          >
            Empowering the Future
          </motion.p>
        </div>
      </section>

      <section id="home-services" ref={servicesRef} className="home-featured section-royal">
        <div className="featured-head">
          <h2>Our Services</h2>
          <Link to="/services" className="featured-view-all">
            View all services
          </Link>
        </div>
        <div className="featured-grid">
          {featuredServices.map((item) => (
            <Link key={item.title} to={item.href} className="featured-card glass">
              <div className="featured-image-wrap">
                <img src={item.image} alt={item.title} className="featured-image" loading="lazy" />
              </div>
              <div className="featured-card-body">
                <p className="featured-id">{item.id}</p>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
              <span>Know more →</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="home-why section-royal">
        <h2>Why Choose Vinkalam Aerospace</h2>
        <div className="home-why-grid">
          {whyChooseUs.map((item) => (
            <article key={item} className="home-why-item">
              <h3>{item}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className="home-contact section-royal">
        <div className="home-contact-left">
          <p className="contact-subtitle-themed">CONTACT US</p>
          <h2>Visit Vinkalam Aerospace</h2>
          <p className="home-contact-company">Vinkalam Aerospace OPC Private Limited</p>
          <div className="home-contact-items">
            <a className="home-contact-item" href="tel:+919487584102">
              <Phone size={16} />
              <span>+91 94875 84102</span>
            </a>
            <a className="home-contact-item" href="tel:+919789595081">
              <Phone size={16} />
              <span>+91 97895 95081</span>
            </a>
            <a className="home-contact-item" href="mailto:vinkalamaerospace@gmail.com">
              <Mail size={16} />
              <span>vinkalamaerospace@gmail.com</span>
            </a>
            <div className="home-contact-item home-contact-address">
              <MapPin size={16} />
              <span>No.10, Govt High School Road, Muthu Kumaran Nagar, Pooranankuppam, Puducherry, India</span>
            </div>
          </div>
        </div>
        <div className="home-contact-map">
          <iframe
            title="Vinkalam Aerospace map"
            src="https://www.google.com/maps?q=Pooranankuppam%20Puducherry&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </div>
  );
};

export default App;