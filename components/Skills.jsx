import SectionHead from "./SectionHead";
import { GroupIcon } from "./Icons";
import { skills } from "@/data/profile";

export default function Skills() {
  return (
    <section id="skills" className="section section-tint">
      <div className="wrap">
        <SectionHead index="02" label="skills" title="The full stack, end to end">
          Everything needed to take an idea from the interface to the API to the database, and deploy it.
        </SectionHead>
        <div className="skill-grid">
          {skills.map((g, i) => (
            <article key={g.group} className={`skill-card sk-${i}`} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <header>
                <span className="sk-icon"><GroupIcon name={g.icon} /></span>
                <div>
                  <h3>{g.group}</h3>
                  <p>{g.note}</p>
                </div>
              </header>
              <ul>{g.items.map((s) => <li key={s}><i />{s}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
