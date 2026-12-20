import { profile } from "@/data/profile";
import { ArrowRight, Download, GithubIcon, Mail } from "./Icons";

const Tok = ({ c, children }) => <span className={`t-${c}`}>{children}</span>;

export default function Hero() {
  return (
    <section id="home" className="hero">
      <span className="sp sp1" aria-hidden="true">✦</span><span className="sp sp2" aria-hidden="true">✦</span><span className="sp sp3" aria-hidden="true">✦</span>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><i /> Open to full-stack roles</p>
          <h1 className="hero-name">
            <span>SHIZA</span>
            <span>KHAN</span>
          </h1>
          <h2 className="hero-title">
            <span className="rule" /> FULL-STACK DEVELOPER
          </h2>
          <p className="hero-sub">{profile.tagline}</p>
          <div className="cta-row">
            <a href="#projects" className="btn btn-primary">View My Work <ArrowRight size={17} /></a>
            <a href={profile.cv} download className="btn btn-ghost"><Download size={17} /> Download CV</a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn-ghost"><GithubIcon size={17} /> GitHub</a>
            <a href="#contact" className="btn btn-ghost"><Mail size={17} /> Contact Me</a>
          </div>
          <ul className="stack-strip" aria-label="Core stack">
            {["Next.js", "React", "Node.js", "Express", "MongoDB"].map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="editor">
            <div className="win-bar">
              <span className="dots"><i /><i /><i /></span>
              <span className="tab on">bookings.js</span>
              <span className="tab">auth.js</span>
              <span className="tab">Booking.js</span>
            </div>
            <pre className="code">
<Tok c="c">{"// POST /api/bookings — create a booking"}</Tok>{"\n"}
<Tok c="k">router</Tok>.<Tok c="f">post</Tok>(<Tok c="s">{'"/"'}</Tok>, <Tok c="f">auth</Tok>, <Tok c="f">authorize</Tok>(<Tok c="s">{'"customer"'}</Tok>),{"\n"}
{"  "}<Tok c="k">async</Tok> (req, res) =&gt; {"{"}{"\n"}
{"    "}<Tok c="k">const</Tok> booking = <Tok c="k">await</Tok> Booking.<Tok c="f">create</Tok>({"{"}{"\n"}
{"      "}...req.body,{"\n"}
{"      "}customer: req.user.id,{"\n"}
{"      "}status: <Tok c="s">{'"requested"'}</Tok>,{"\n"}
{"    "}{"});"}{"\n\n"}
{"    "}io.<Tok c="f">to</Tok>(booking.provider).<Tok c="f">emit</Tok>({"\n"}
{"      "}<Tok c="s">{'"booking:new"'}</Tok>, booking{"\n"}
{"    "});{"\n"}
{"    "}res.<Tok c="f">status</Tok>(<Tok c="n">201</Tok>).<Tok c="f">json</Tok>(booking);{"\n"}
{"  "}{"}"}{"\n"}
{");"}
            </pre>
          </div>

          <div className="term">
            <div className="win-bar"><span className="dots"><i /><i /><i /></span><span className="tab on">terminal</span></div>
            <pre className="code small">
<Tok c="g">$</Tok> npm run build{"\n"}
<Tok c="d">✓ Compiled successfully</Tok>{"\n"}
<Tok c="g">$</Tok> git push origin main<span className="caret" />
            </pre>
          </div>

          <div className="chip-card">
            <span className="chip-dot" />
            <div>
              <strong>Role-based auth</strong>
              <small>JWT · Customer / Provider / Admin</small>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
