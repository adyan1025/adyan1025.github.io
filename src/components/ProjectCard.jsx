import { motion } from "framer-motion";

function ProjectCard({ name, description, thumbnail, link, delay = 0 }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
    >
      <div className="project-thumbnail">
        {thumbnail ? (
          <img src={thumbnail} alt={name} />
        ) : (
          <div className="project-thumbnail-placeholder" />
        )}
      </div>
      <div className="project-info">
        <h3 className="project-name">{name}</h3>
        <p className="project-description">{description}</p>
      </div>
    </motion.a>
  );
}

export default ProjectCard;
