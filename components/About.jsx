import SectionHead from "./SectionHead";
import { carried } from "@/data/profile";

const media = ["Mass Communication", "Electronic Media & Production", "Research", "Content", "Communication", "Media"];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <SectionHead index="01" label="about" title="From Media → To Code">
          My media background is a strength. It taught me communication, research, storytelling and how to understand an audience. I now combine those skills with the technical ability to build complete web applications.
        </SectionHead>

        <div className="path" data-reveal>
          <div className="stage stage-media">
            <h3>Media</h3>
            <ul className="tags">{media.map((m) => <li key={m}>{m}</li>)}</ul>
          </div>
          <div className="link" aria-hidden="true"><span>↓</span></div>
          <div className="stage stage-web">
            <h3>Web Development</h3>
            <p>Saylani Mass IT Training: HTML, CSS, JavaScript, React and Next.js.</p>
          </div>
          <div className="link" aria-hidden="true"><span>↓</span></div>
          <div className="stage stage-full">
            <h3>Full-Stack Development</h3>
            <p>Node.js, Express, MongoDB, JWT and Socket.IO — complete applications from interface to database.</p>
          </div>
        </div>

        <div className="carried" data-reveal>
          <h3 className="carried-title">What carried over</h3>
          <div className="carried-grid">
            {carried.map((c, i) => (
              <div className="carried-item" key={c.from} style={{ "--i": i }}>
                <span className="from">{c.from}</span>
                <span className="arrow" aria-hidden="true">→</span>
                <span className="to">{c.to}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
