import { skills } from "../data/profile";

export default function Skills() {
  return (
    <section className="page">
      <p className="eyebrow">Compétences</p>
      <h1>Ce que je maîtrise.</h1>

      <div className="skills">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="skill-group">
            <h2>{group}</h2>
            <ul className="tags">
              {items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}