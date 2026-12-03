import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];

  if (!project) {
    return (
      <section className="page">
        <p className="eyebrow">Erreur 404</p>
        <h1>Projet introuvable</h1>
        <Link to="/projets">← Retour aux projets</Link>
      </section>
    );
  }

  const next = projects[(index + 1) % projects.length];

  return (
    <article className="page project">
      <Link to="/projets" className="back">
        ← Tous les projets
      </Link>

      <p className="eyebrow">
        {project.number} — {project.category}
      </p>
      <h1>{project.title}</h1>
      <p className="lead">{project.summary}</p>

      <dl className="meta">
        <div>
          <dt>Année</dt>
          <dd>{project.year}</dd>
        </div>
        <div>
          <dt>Catégorie</dt>
          <dd>{project.category}</dd>
        </div>
        {project.status && (
          <div>
            <dt>Statut</dt>
            <dd>{project.status}</dd>
          </div>
        )}
        <div>
          <dt>Stack</dt>
          <dd>{project.stack.join(", ")}</dd>
        </div>
      </dl>

      <div className="project-links">
        {project.link && (
          <a href={project.link} target="_blank" rel="noreferrer" className="btn btn-primary">
            Voir le site ↗
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="btn btn-ghost">
            Code source ↗
          </a>
        )}
      </div>

      {project.images && project.images.length > 0 && (
        <div className="gallery">
          {project.images.map((img) => (
            <figure key={img.src}>
              <img src={img.src} alt={img.alt} loading="lazy" />
              <figcaption>{img.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="case">
        <section>
          <h2>Le problème</h2>
          <p>{project.problem}</p>
        </section>

        <section>
          <h2>La solution</h2>
          <p>{project.solution}</p>
        </section>

        <section>
          <h2>Fonctionnalités</h2>
          <ul className="features">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      </div>

      {projects.length > 1 && (
        <Link to={`/projets/${next.slug}`} className="next">
          <span className="eyebrow">Projet suivant</span>
          <span className="next-title">{next.title} →</span>
        </Link>
      )}
    </article>
  );
}