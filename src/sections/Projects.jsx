import "../styling/Projects.css";
import ProjectCard from "../components/ProjectCard";

import LaptopPrice from "../assets/project-thumbnails/ml-laptop.png"
import RoaringKnight from "../assets/project-thumbnails/knight.jpeg"
import Paper from "../assets/project-thumbnails/cs-paper.png"
import TrustCircle from "../assets/project-thumbnails/trust-circle.png"
import Fencing from "../assets/project-thumbnails/fencing.png"
import Jim from "../assets/project-thumbnails/jim.png"

const projects = [
  {
    name: "trust circle",
    description: "Group savings platform where friends or teammates contribute money on a recurring basis toward a shared goal, winner of SAP 2025 STAR Hackathon.",
    thumbnail: TrustCircle,
    links: [
      { url: "https://github.com/adyan1025/trust-circle" },
    ],
  },
  {
    name: "open source fencing agent",
    description: "Contributed to open source fencing agent software to enable OpenStack compatibility.",
    thumbnail: Fencing,
    links: [
      { url: "https://github.com/ClusterLabs/fence-agents" },
    ],
  },
  {
    name: "laptop price predictive model",
    description: "Machine learning model for predicting laptop prices.",
    thumbnail: LaptopPrice,
    links: [
      { url: "https://laptop-price-model-o7dn7zb2nma2ldxrjdcz33.streamlit.app/"},
      { url: "https://github.com/adyan1025/laptop-price-model"},
    ],
  },
  {
    name: "computing curriculum paper",
    description: "Research paper on the hidden curriculum in computer science on TikTok, published at SIGCSE 2026.",
    thumbnail: Paper,
    links: [
      { url: "https://scholar.google.com/citations?view_op=view_citation&hl=en&user=i14wBbMAAAAJ&citation_for_view=i14wBbMAAAAJ:u5HHmVD_uO8C"},
      { url: "https://dl.acm.org/doi/10.1145/3770762.3772651" },
      { url: "https://github.com/adyan1025/proj-hidden-curriculum" },
    ],
  },
  {
    name: "roaring knight simulator",
    description: "Faithful Roaring Knight battle in browser from DELTARUNE™ Chapter 3 (under construction).",
    thumbnail: RoaringKnight,
    links: [
      { url: "https://github.com/adyan1025/roaringknight-fight" },
    ],
  },
  {
    name: "jim, live ai workout agent",
    description: "Computer-vision assisted workout tracker. Submitted for Philly Codefest.",
    thumbnail: Jim,
    links: [
      {url: "https://philly-codefest-2024.devpost.com/?_gl=1*fhj14q*_gcl_au*MTQwODc4ODk1NC4xNzgzNjEzMTU5*_ga*NjU0MTkwMzU3LjE3ODM2MTMxNTk.*_ga_0YHJK3Y10M*czE3ODM2MTMxNTkkbzEkZzEkdDE3ODM2MTMxNzQkajQ1JGwwJGgw"},
      { url: "https://github.com/adyan1025/jim" },
    ],
  },
];

function Projects() {
  return (
    <div id="projects" className="projects-wrapper">
      <header className="projects-header">
        <h2>projects</h2>
      </header>

      <div className="projects-grid">
        {projects.map((project, i) => (
          <ProjectCard
            key={i}
            id={i + 1}
            {...project}
            delay={i * 0.08}
          />
        ))}
      </div>
    </div>
  );
}

export default Projects;
