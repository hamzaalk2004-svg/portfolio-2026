import { profile } from "../data/profile";

export default function CV() {
  return (
    <section className="page">
      <p className="eyebrow">CV</p>
      <h1>Mon CV.</h1>

      <a href={profile.cv} download className="btn btn-primary">
        Télécharger en PDF ↓
      </a>

      <object data={profile.cv} type="application/pdf" className="cv-frame">
        <p className="empty">Aperçu indisponible, utilise le bouton ci-dessus.</p>
      </object>
    </section>
  );
}