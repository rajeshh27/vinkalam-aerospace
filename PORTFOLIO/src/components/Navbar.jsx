import React, { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const routeTitle = (pathname) => {
  if (pathname === "/") return "Home";
  if (pathname.startsWith("/services")) return "Services";
  if (pathname.startsWith("/about")) return "About";
  if (pathname.startsWith("/contact")) return "Contact";
  return "Vinkalam";
};

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="nav-wrap">
      <div className="nav-strip nav-strip-white">
        <NavLink to="/" className="nav-brand-cluster" aria-label="Vinkalam Aerospace home" onClick={closeMenu}>
          <img src="/assets/logo.png" alt="" width={34} height={34} className="nav-logo-img-ring" decoding="async" />
          <div className="nav-brand-lines">
            <span className="nav-brand-org">Vinkalam Aerospace</span>
            <span className="nav-brand-page">{routeTitle(location.pathname)}</span>
          </div>
        </NavLink>

        {/* Mobile Menu Icon */}
        <button className="nav-mobile-toggle" onClick={toggleMenu} aria-label="Toggle navigation">
          <motion.div animate={{ rotate: isOpen ? 90 : 0 }} transition={{ duration: 0.2 }}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.div>
        </button>

        {/* Desktop Nav */}
        <nav className="nav-links desktop-nav" aria-label="Primary navigation">
          <NavLink to="/" end className={({ isActive }) => (isActive ? "nav-link-active" : "nav-link")}>
            Home
          </NavLink>
          <NavLink to="/services" className={({ isActive }) => (isActive ? "nav-link-active" : "nav-link")}>
            Services
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? "nav-link-active" : "nav-link")}>
            About Us
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? "nav-link-active" : "nav-link")}>
            Contact
          </NavLink>
        </nav>
      </div>

      {/* Mobile Nav Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="mobile-nav-dropdown"
          >
            <nav className="mobile-nav-links">
              <NavLink to="/" end className={({ isActive }) => (isActive ? "mobile-nav-link-active" : "mobile-nav-link")} onClick={closeMenu}>
                Home
              </NavLink>
              <NavLink to="/services" className={({ isActive }) => (isActive ? "mobile-nav-link-active" : "mobile-nav-link")} onClick={closeMenu}>
                Services
              </NavLink>
              <NavLink to="/about" className={({ isActive }) => (isActive ? "mobile-nav-link-active" : "mobile-nav-link")} onClick={closeMenu}>
                About Us
              </NavLink>
              <NavLink to="/contact" className={({ isActive }) => (isActive ? "mobile-nav-link-active" : "mobile-nav-link")} onClick={closeMenu}>
                Contact
              </NavLink>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
