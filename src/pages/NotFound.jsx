import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page">
      <p className="eyebrow">Erreur 404</p>
      <h1>Page introuvable</h1>
      <Link to="/">← Retour à l'accueil</Link>
    </section>
  );
}