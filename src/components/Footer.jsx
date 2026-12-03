import { profile } from "../data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 {profile.name}</span>
      <span>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        {profile.linkedin && (
          <> · <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></>
        )}
      </span>
    </footer>
  );
}