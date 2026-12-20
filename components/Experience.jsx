import SectionHead from "./SectionHead";
import { experience, education } from "@/data/profile";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="wrap">
        <SectionHead index="05" label="experience" title="Experience, education and training" />
        <div className="xp-grid">
          <div>
            <h3 className="col-title">Experience</h3>
            <ol className="timeline">
              {experience.map((x) => (
                <li key={x.role} data-reveal>
                  <span className="node" />
                  <time className="mono">{x.period}</time>
                  <h4>{x.role}</h4>
                  <p>{x.org}</p>
                  <ul className="xp-points">{x.points.map((t) => <li key={t}>{t}</li>)}</ul>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h3 className="col-title">Education &amp; training</h3>
            <div className="edu">
              {education.map((e, i) => (
                <article key={e.title} className={`edu-card ${i === 1 ? "accent" : ""}`} data-reveal>
                  <time className="mono">{e.period}</time>
                  <h4>{e.title}</h4>
                  <p className="sub">{e.sub}</p>
                  <p>{e.org}</p>
                  {e.extra && <span className="badge">{e.extra}</span>}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
