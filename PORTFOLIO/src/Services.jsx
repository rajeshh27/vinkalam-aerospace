import React from "react";
import { motion } from "framer-motion";
import { Navigation, Cpu, Zap, Shield, Globe, Hexagon } from "lucide-react";

const servicesData = [
  {
    id: "01",
    title: "Geo-Spatial Services",
    desc: "Land surveying, GIS mapping, environmental monitoring, urban planning, construction analysis, and terrain modeling.",
    details: "Our geo-spatial solutions deliver highly accurate aerial data that helps organizations make informed and efficient decisions.",
    image: "/assets/Topographic.webp",
    icon: <Navigation size={24} />
  },
  {
    id: "02",
    title: "Building Information Modelling (BIM)",
    desc: "Architectural design, structural engineering, MEP systems, construction management, and facility management.",
    details: "Our BIM solutions improve project coordination, reduce errors, and enhance operational efficiency.",
    image: "/assets/Drone-infrastructure-monitoring.webp",
    icon: <Cpu size={24} />
  },
  {
    id: "03",
    title: "CAD Conversion & Drafting Services",
    desc: "2D drafting, 3D modelling, engineering drawings, construction documentation, design optimization, and blueprint conversion.",
    details: "We transform legacy drawings and physical documents into accurate digital formats.",
    image: "/assets/Volumetric-Stockpile.webp",
    icon: <Zap size={24} />
  },
  {
    id: "04",
    title: "GPR Surveys",
    desc: "Utility detection, concrete scanning, geological studies, archaeological investigation, and underground structure detection.",
    details: "Our Ground Penetrating Radar survey solutions provide accurate subsurface insights while minimizing structural disturbance.",
    image: "/assets/DataAnalytics.webp",
    icon: <Shield size={24} />
  },
  {
    id: "05",
    title: "Drone Survey Solutions",
    desc: "Topographic mapping, infrastructure inspection, agricultural monitoring, land analysis, aerial photography, and site progress tracking.",
    details: "We combine precision drones with advanced analytics to deliver fast, accurate, and cost-effective survey solutions.",
    image: "/assets/Drone-thermal-imaging.webp",
    icon: <Globe size={24} />
  },
  {
    id: "06",
    title: "Drone Surveillance & Public Safety Support",
    desc: "Large area surveillance, crowd monitoring, emergency response, incident detection, and security operations.",
    details: "Vinkalam Aerospace contributes to enhancing operational awareness and public safety through intelligent aerial systems.",
    image: "/assets/Security-Surveillance.webp",
    icon: <Hexagon size={24} />
  }
];

const industries = [
  "Agriculture",
  "Construction",
  "Infrastructure",
  "Government & Public Safety",
  "Real Estate",
  "Environmental Management",
  "Engineering & Surveying",
  "Urban Development",
];

const Services = () => {
  const word = "SERVICES";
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

  return (
    <div className="page services-page">
      <section className="inner-hero inner-hero-services">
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
              {char}
            </motion.span>
          ))}
        </motion.h1>
      </section>

      <div className="services-content">
        <div className="services-text">
          <motion.p 
            className="subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            WHAT WE DO
          </motion.p>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Our Services
          </motion.h1>
          <motion.p 
            className="description"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            We provide advanced drone and aerospace solutions tailored to industrial, commercial, and government applications.
          </motion.p>
        </div>

        {/* Industries we serve */}
        <section className="industries-strip">
          <h2>Industries We Serve</h2>
          <div className="industries-marquee">
            <div className="industries-track">
              {industries.concat(industries).map((name, idx) => (
                <div key={`${name}-${idx}`} className="industry-chip">
                  {name}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="service-list">
          {servicesData.map((service) => (
            <article
              key={service.id}
              id={service.title.toLowerCase().replaceAll(" ", "-").replace(/[()&]/g, "")}
              className="service-card"
            >
              <div className="service-card-media">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <div className="service-card-main">
                <div className="service-card-header">
                  <span className="service-card-id">{service.id}</span>
                  <h3 className="service-card-title">{service.title}</h3>
                </div>
                <div className="service-card-icon">{service.icon}</div>
                <p className="service-card-desc">{service.desc}</p>
                <p className="service-card-detail">{service.details}</p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Services;
