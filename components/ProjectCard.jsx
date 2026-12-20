import { mockups } from "./Mockups";
import { ArrowRight, GithubIcon } from "./Icons";

export default function ProjectCard({ p }) {
  const Mock = mockups[p.id];
  return (
    <article className={`proj ${p.layout} proj-${p.id}`} data-reveal>
      <div className="proj-visual">
        <div className="stage-plate"><span className="big-no" aria-hidden="true">{p.no}</span><div className="tilt"><Mock /></div></div>
      </div>
      <div className="proj-info">
        <span className="proj-no mono">{p.no}</span>
        <h3>{p.name}</h3>
        <p className="kind">{p.kind}</p>
        {p.features.length > 0 && (
          <ul className="feat">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        )}
        <div className="tech">
          <span className="tech-label">Tech stack</span>
          <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="proj-cta">
          <a href={p.live} target="_blank" rel="noreferrer" className="btn btn-primary">LIVE DEMO <ArrowRight size={16} /></a>
          <a href={p.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon size={16} /> GITHUB <ArrowRight size={16} /></a>
        </div>
      </div>
    </article>
  );
}
