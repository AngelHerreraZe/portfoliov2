import React from "react";
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <motion.div
      className="contact-ring-wrap"
      id="contacto"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
    >
      <div className="project-ring"></div>
      <section className="contact">
        <div>
          <h2 className="contact-title">Construyamos algo juntos</h2>
          <p className="contact-subtitle">Disponible para roles full stack y freelance.</p>
        </div>
        <div className="contact-actions">
          <a href="mailto:angelherrera1996@gmail.com" className="btn-primary">Email</a>
          <a
            href="https://www.linkedin.com/in/angel-herrera-zer/"
            target="_blank"
            rel="noreferrer"
            className="btn-ghost"
          >
            LinkedIn
          </a>
        </div>
        <div className="contact-copyright">© 2024 Angel Herrera</div>
      </section>
    </motion.div>
  );
};

export default Footer;
