import { profile } from "../data/profile";

export default function Contact() {
  const links = [
    profile.email && {
      label: "Email",
      text: profile.email,
      href: `mailto:${profile.email}`,
    },
    profile.linkedin && {
      label: "LinkedIn",
      text: "Mon profil",
      href: profile.linkedin,
    },
    profile.github && {
      label: "GitHub",
      text: "Mes dépôts",
      href: profile.github,
    },
  ].filter(Boolean);

  return (
    <section className="page">
      <p className="eyebrow">Contact</p>
      <h1>
        Parlons de votre <em>projet</em>.
      </h1>

      <div className="contact-list">
        {links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="contact-row">
            <span className="contact-label">{l.label}</span>
            <span className="contact-text">{l.text}</span>
            <span>↗</span>
          </a>
        ))}
      </div>
    </section>
  );
}