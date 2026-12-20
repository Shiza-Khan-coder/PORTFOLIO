import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon, Mail, ArrowUpRight } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <span className="sp sp1" aria-hidden="true">✦</span><span className="sp sp2" aria-hidden="true">✦</span>
      <div className="wrap contact-in">
        <p className="mono contact-kicker">06/contact</p>
        <h2>LET&apos;S BUILD SOMETHING MEANINGFUL.</h2>
        <p className="contact-sub">
          I&apos;m looking for opportunities where I can contribute as a Full-Stack Developer and continue building real-world products.
        </p>
        <a className="mail-big" href={`mailto:${profile.email}`}>{profile.email}<ArrowUpRight size={28} /></a>
        <div className="contact-row">
          <a className="btn btn-light" href={`mailto:${profile.email}`}><Mail size={17} /> Email</a>
          <a className="btn btn-outline-light" href={profile.github} target="_blank" rel="noreferrer"><GithubIcon size={17} /> GitHub</a>
          <a className="btn btn-outline-light" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={17} /> LinkedIn</a>
        </div>
      </div>
    </section>
  );
}
