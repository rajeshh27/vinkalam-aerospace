import React from "react";
import { NavLink } from "react-router-dom";
import { Building2, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <img className="footer-logo-img" src="/assets/logo.png" alt="Vinkalam Aerospace" />
          </div>
          <div className="footer-tag">
            Delivering Intelligent Aerial Services Across India
          </div>
          <div className="footer-tagline-2">
            Vinkalam Aerospace — Engineering the Sky, Empowering the Future.
          </div>
        </div>

        <div className="footer-contact">
          <h4>Contact Details</h4>
          <div className="footer-contact-item">
            <Building2 size={15} />
            <span>CIN: U30300PY2026OPC009613</span>
          </div>
          <a className="footer-contact-item" href="mailto:vinkalamaerospace@gmail.com">
            <Mail size={15} />
            <span>vinkalamaerospace@gmail.com</span>
          </a>
          <a className="footer-contact-item" href="tel:+919487584102">
            <Phone size={15} />
            <span>+91 94875 84102</span>
          </a>
          <a className="footer-contact-item" href="tel:+919789595081">
            <Phone size={15} />
            <span>+91 97895 95081</span>
          </a>
          <div className="footer-contact-item footer-contact-address">
            <MapPin size={15} />
            <span>No.10, Govt High School Road, Muthu Kumaran Nagar, Pooranankuppam, Puducherry, India</span>
          </div>
        </div>

        <div className="footer-links" aria-label="Footer navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <a href="mailto:vinkalamaerospace@gmail.com">Email</a>
          <a href="tel:+919487584102">Call +91 94875 84102</a>
        </div>

        <div className="footer-meta">
          <div>© {new Date().getFullYear()} Vinkalam Aerospace</div>
          <div className="footer-small">All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
}

