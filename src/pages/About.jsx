import { profile } from "../data/profile";

export default function About() {
  const info = [
    { label: "Localisation", value: profile.location },
    { label: "Email", value: profile.email },
    {
      label: "Langues",
      value: profile.languages
        .map((l) => (l.level ? `${l.name} (${l.level})` : l.name))
        .join(", "),
    },
    { label: "Disponibilité", value: profile.availability },
  ].filter((i) => i.value);

  return (
    <section className="page">
      <p className="eyebrow">À propos</p>
      <h1>
        {profile.name}, <em>{profile.title.toLowerCase()}</em>.
      </h1>

      <div className="about">
        <div className="about-bio">
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <dl className="about-info">
          {info.map((i) => (
            <div key={i.label}>
              <dt>{i.label}</dt>
              <dd>{i.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}