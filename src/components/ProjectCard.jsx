import { motion } from "framer-motion";
import { FaGithub, FaBook, FaLink } from "react-icons/fa";

function getLinkIcon(url) {
  if (url.includes("github.com")) return <FaGithub />;
  else if (url.includes("dl.acm.org")) return <FaBook />;
  return <FaLink />;
}

function ProjectCard({ name, description, thumbnail, links = [], delay = 0 }) {
  const variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut", delay } },
    hover: { scale: 1.03, transition: { duration: 0.2, ease: "easeOut" } },
  };

  return (
    <motion.div
      className="project-card"
      variants={variants}
      initial="hidden"
      whileInView="visible"
      whileHover="hover"
      viewport={{ once: true, amount: 0.2 }}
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
      {links.length > 0 && (
        <div className="project-links">
          {links.map(({ url, label }) => (
            <a
              key={url}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {getLinkIcon(url)}
              <span>{label}</span>
            </a>
          ))}
        </div>
      )}
    </motion.div>
  );
}

export default ProjectCard;
