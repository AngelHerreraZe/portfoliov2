import React from "react";
import { motion } from "framer-motion";

const rows = [
  {
    columns: "1.3fr 1fr",
    items: [
      {
        name: "Orderxlify",
        description:
          "Plataforma en producción para restaurantes: backend, panel interno, marketplace y apps móvil/desktop.",
        tags: ["Node.js", "Express", "PostgreSQL"],
        url: "https://orderxlify.com",
        badge: "linear-gradient(120deg,#7dffcf,#7cc7ff)",
      },
      {
        name: "Huicaxo",
        description:
          "Planificación de viajes — app móvil offline-first, panel admin y portal de proveedores.",
        tags: ["Next.js", "React Native"],
        url: "https://huicaxo.com",
        badge: "linear-gradient(120deg,#ff9ad6,#b98cff)",
      },
    ],
  },
  {
    columns: "1.3fr 1fr",
    items: [
      {
        name: "Ecommerce React",
        description:
          "Tienda con carrito, checkout y panel de usuario construida en React y Redux.",
        tags: ["React", "Redux", "Bootstrap"],
        url: "https://libre-mercadeo.netlify.app/",
        badge: "linear-gradient(120deg,#ff9ad6,#b98cff)",
      },
      {
        name: "Pokedex",
        description:
          "Explorador de Pokémon con datos en vivo de la PokeAPI.",
        tags: ["React", "Redux"],
        url: "https://pokedex-app-ahz-ihg.netlify.app/",
        badge: "linear-gradient(120deg,#7cc7ff,#7dffcf)",
      },
    ],
  },
  {
    columns: "1fr 1.3fr",
    items: [
      {
        name: "Rick & Morty",
        description:
          "Catálogo de personajes vía la API pública de la serie.",
        tags: ["React", "Axios"],
        url: "https://rickandmortyahz.netlify.app/",
        badge: "linear-gradient(120deg,#7dffcf,#ffe27d)",
      },
      {
        name: "Ecommerce Vanilla JS",
        description:
          "La misma tienda, sin frameworks — JavaScript puro de extremo a extremo.",
        tags: ["JavaScript", "HTML", "CSS"],
        url: "https://ecommerce-angel-isaias.netlify.app/",
        badge: "linear-gradient(120deg,#ffe27d,#ff9ad6)",
      },
    ],
  },
];

const ProjectCard = ({ project, delay }) => (
  <motion.div
    className="project-ring-wrap"
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.5, delay }}
  >
    <div className="project-ring"></div>
    <a href={project.url} target="_blank" rel="noreferrer" className="project-card">
      <div className="project-sheen"></div>
      <div className="project-card-head">
        <div className="project-name">{project.name}</div>
        <div className="project-badge" style={{ background: project.badge }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#09090f" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"></line><polyline points="7 7 17 7 17 17"></polyline></svg>
        </div>
      </div>
      <p className="project-description">{project.description}</p>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span className="tag" key={tag}>{tag}</span>
        ))}
      </div>
    </a>
  </motion.div>
);

const Projects = () => {
  return (
    <section className="projects" id="proyectos">
      <h2 className="section-title">Proyectos destacados</h2>
      {rows.map((row, rowIndex) => (
        <div
          className="projects-row"
          style={{ "--row-cols": row.columns }}
          key={rowIndex}
        >
          {row.items.map((project, itemIndex) => (
            <ProjectCard project={project} delay={itemIndex * 0.08} key={project.name} />
          ))}
        </div>
      ))}
    </section>
  );
};

export default Projects;
