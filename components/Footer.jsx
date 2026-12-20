import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon, Mail } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <strong>{profile.name}</strong>
          <span>Full-Stack Developer</span>
        </div>
        <nav aria-label="Social">
          <a href={profile.github} target="_blank" rel="noreferrer"><GithubIcon size={16} /> GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={16} /> LinkedIn</a>
          <a href={`mailto:${profile.email}`}><Mail size={16} /> Email</a>
        </nav>
      </div>
    </footer>
  );
}
