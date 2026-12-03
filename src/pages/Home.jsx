import { Link } from "react-router-dom";
import { lazy, Suspense } from "react";

const HeroScene = lazy(() => import("../components/HeroScene"));
import { profile } from "../data/profile";
import { projects } from "../data/projects";

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      <section className="hero">
        <div className="hero-text">
          {profile.availability && (
            <p className="badge">
              <span className="dot" />
              {profile.availability}
            </p>
          )}
          <p className="eyebrow">
            {profile.title} — {profile.location}
          </p>
          <h1>
            Je conçois des applications <em>web</em> qui servent vraiment.
          </h1>
          <p className="lead">
            Je pars d'un besoin réel et je construis le tout : interface, base
            de données, mise en ligne.
          </p>
          <div className="hero-actions">
            <Link to="/projets" className="btn btn-primary">
              Voir mes projets
            </Link>
            <Link to="/cv" className="btn btn-ghost">
              Mon CV
            </Link>
          </div>
        </div>

        <div className="hero-scene">
  <Suspense fallback={null}>
    <HeroScene />
  </Suspense>
</div>
      </section>

      <section className="featured">
        <p className="eyebrow">Projets sélectionnés</p>
        {featured.map((p) => (
          <Link key={p.slug} to={`/projets/${p.slug}`} className="featured-row">
            <span className="featured-number">{p.number}</span>
            <span className="featured-title">{p.title}</span>
            <span className="featured-meta">
              {p.category} · {p.year}
            </span>
            <span className="featured-arrow">→</span>
          </Link>
        ))}
        <Link to="/projets" className="featured-all">
          Tous les projets →
        </Link>
      </section>
    </>
  );
}