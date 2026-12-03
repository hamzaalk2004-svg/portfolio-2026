import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import { projects, categories } from "../data/projects";

export default function Projects() {
  const [active, setActive] = useState("Tous");

  const visible =
    active === "Tous"
      ? projects
      : projects.filter((p) => p.category === active);

  return (
    <section className="page">
      <p className="eyebrow">Projets</p>
      <h1>Ce que j'ai construit.</h1>

      <div className="filters">
        {categories.map((c) => (
          <button
            key={c}
            className={c === active ? "filter active" : "filter"}
            onClick={() => setActive(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {visible.length > 0 ? (
        <div className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      ) : (
        <p className="empty">
          Rien dans cette catégorie pour l'instant, des projets arrivent.
        </p>
      )}
    </section>
  );
}