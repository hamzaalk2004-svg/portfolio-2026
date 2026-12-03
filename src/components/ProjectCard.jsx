import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <Link to={`/projets/${project.slug}`} className="card">
      {project.cover && (
        <img src={project.cover} alt="" className="card-cover" />
      )}

      <div className="card-top">
        <span>{project.number}</span>
        <span>
          {project.category} · {project.year}
        </span>
      </div>

      <h2 className="card-title">{project.title}</h2>
      <p className="card-summary">{project.summary}</p>

      <ul className="tags">
        {project.stack.map((tech) => (
          <li key={tech}>{tech}</li>
        ))}
      </ul>

      <div className="card-bottom">
        {project.status && (
          <span className="status">
            <span className="dot" />
            {project.status}
          </span>
        )}
        <span className="card-arrow">→</span>
      </div>
    </Link>
  );
}