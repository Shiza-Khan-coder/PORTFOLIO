import SectionHead from "./SectionHead";
import { earlier } from "@/data/profile";
import { ArrowUpRight } from "./Icons";

export default function EarlierBuilds() {
  return (
    <section id="earlier" className="section section-tint">
      <div className="wrap">
        <SectionHead index="04" label="archive" title="EARLIER BUILDS">
          Where the practice started. Smaller projects, still live.
        </SectionHead>
        <ol className="archive">
          {earlier.map((e, i) => (
            <li key={e.name} data-reveal style={{ "--d": `${i * 90}ms` }}>
              <a href={e.url} target="_blank" rel="noreferrer">
                <span className="a-no mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="a-name">
                  {e.name}
                  {e.note && <small>{e.note}</small>}
                </span>
                <span className="a-host mono">{e.host}</span>
                <span className="a-go"><ArrowUpRight size={20} /></span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
