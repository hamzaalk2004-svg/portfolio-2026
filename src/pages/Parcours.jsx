import { parcours } from "../data/profile";

export default function Parcours() {
  return (
    <section className="page">
      <p className="eyebrow">Parcours</p>
      <h1>Formation et expérience.</h1>

      <ol className="timeline">
        {parcours.map((item) => (
          <li key={item.period + item.title}>
            <span className="timeline-period">{item.period}</span>
            <div>
              <p className="timeline-type">
                {item.type === "experience" ? "Expérience" : "Formation"}
              </p>
              <h2>{item.title}</h2>
              <p className="timeline-place">{item.place}</p>
              {item.description && (
                <p className="timeline-desc">{item.description}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}