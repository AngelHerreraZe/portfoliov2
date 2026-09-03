import React from "react";
import { motion } from "framer-motion";

const stack = ["React", "Node.js", "Express", "PostgreSQL", "JavaScript"];

const Hero = () => {
  return (
    <section className="hero" id="top">
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <span className="hero-badge-dot"></span>
        Disponible para nuevos proyectos
      </motion.div>

      <motion.h1
        className="hero-title"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Full-stack developer
        <br />
        <span className="hero-gradient">construyendo el futuro, hoy.</span>
      </motion.h1>

      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        React en el frontend, Node.js y Express en el backend, PostgreSQL
        sosteniendo los datos. Interfaces con brillo, ingeniería sin fisuras.
      </motion.p>

      <motion.div
        className="hero-cta-row"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <a href="#proyectos" className="btn-primary">
          Ver proyectos
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </a>
        <a href="#contacto" className="btn-ghost">Contactar</a>
      </motion.div>

      <motion.div
        className="hero-stack"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        id="stack"
      >
        {stack.map((tech) => (
          <span className="tag" key={tech}>{tech}</span>
        ))}
      </motion.div>
    </section>
  );
};

export default Hero;
