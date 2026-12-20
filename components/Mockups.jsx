import { Snowflake, Droplet, Zap, Sparkles, Plug, Leaf, Check, Home, Play, LayoutGrid, Layers, PieChart, Star, History, Search, ArrowRight, Users, BookOpen, BookMarked, Library, ShieldCheck } from "lucide-react";
// Illustrative CSS mockups built only from known project information. Not screenshots.
const Frame = ({ url, children, tone = "light" }) => (
  <div className={`frame ${tone}`}>
    <div className="frame-bar">
      <span className="dots"><i /><i /><i /></span>
      <span className="url">{url}</span>
    </div>
    <div className="frame-body">{children}</div>
  </div>
);

export function SahulatMock() {
  const steps = ["Requested", "Accepted", "On the way", "In Progress", "Completed"];
  const svc = [[Snowflake, "AC Repair"], [Droplet, "Plumbing"], [Zap, "Electrician"], [Sparkles, "Home Cleaning"], [Plug, "Appliance Repair"], [Leaf, "Beauty & Wellness"]];
  return (
    <Frame url="sahulat · trusted services, made simple" tone="cream">
      <div className="m-sa">
        <div className="sa-nav"><b>SAHULAT</b><em>Login</em></div>
        <div className="sa-hero">
          <div className="sa-copy">
            <h5>Trusted services, made simple.</h5>
            <p>Book reliable local professionals whenever you need them.</p>
            <div className="sa-btns"><i className="navy">Get Started</i><i>Login</i></div>
            <ul className="sa-checks"><li>Verified professionals</li><li>Live booking tracking</li><li>Clear pricing</li></ul>
          </div>
          <div className="sa-navy">
            <div className="sa-card">
              <div className="sa-row"><b>AC Repair</b><span className="live"><u />Live tracking</span></div>
              <small>Ali Provider · DHA</small>
              <ol className="sa-steps">
                {steps.map((t, i) => <li key={t} className={i < 2 ? "done" : i === 2 ? "now" : ""}><span>{i < 2 ? <Check size={9} strokeWidth={3} /> : i + 1}</span>{t}</li>)}
              </ol>
              <div className="sa-ver"><ShieldCheck size={11} /> Verified Provider</div>
            </div>
          </div>
        </div>
        <b className="sa-h">Services for every part of your home</b>
        <div className="sa-svc">{svc.map(([I, t]) => <div key={t}><span><I size={12} /></span>{t}</div>)}</div>
      </div>
    </Frame>
  );
}

export function RentEaseMock() {
  const homes = [["Nova Villa", "Villa", "Rs. 185,000", "4 Beds · 4 Baths", "h1"], ["Olive Residence", "Apartment", "Rs. 125,000", "3 Beds · 3 Baths", "h2"], ["Pearl Heights", "Villa", "Rs. 95,000", "4 Beds · 3 Baths", "h3"]];
  return (
    <Frame url="rentease · find · rent · live better">
      <div className="m-re">
        <div className="re-nav"><b>RentEase</b><span>Home</span><span>Properties</span><span>Locations</span><span>About</span><em>List Property</em><em className="fill">Sign In</em></div>
        <div className="re-hero">
          <div className="re-copy">
            <small>Find your next home</small>
            <h5>A place that feels like home.</h5>
            <p>Discover beautiful rental homes in the places you love.</p>
            <div className="re-filter"><span><small>Location</small>Anywhere</span><span><small>Property type</small>All types</span><span><small>Monthly budget</small>Any budget</span><i>Search homes</i></div>
          </div>
          <div className="re-feature"><span className="photo h1" /><em className="new">NEW</em><b>Nova Villa</b><small>DHA Phase 6, Karachi</small><strong>Rs. 185,000</strong></div>
        </div>
        <div className="re-cards">
          {homes.map(([n, t, pr, bd, h]) => (
            <div className="re-card" key={n}><span className={`photo ${h}`}><em>{t}</em></span><b>{n}</b><small>{bd}</small><strong>{pr}</strong></div>
          ))}
        </div>
      </div>
    </Frame>
  );
}

export function ELibraryMock() {
  const stats = [[BookOpen, "Total Books"], [Users, "Readers"], [BookMarked, "Readable Books"], [Library, "Categories"]];
  return (
    <Frame url="e-library · your library, beautifully organized" tone="sage">
      <div className="m-lb">
        <div className="lb-nav"><span className="lb-logo" /><b>eLibrary<small>DIGITAL LIBRARY</small></b><em><u />System online</em></div>
        <div className="lb-hero">
          <div className="lb-copy">
            <span className="lb-pill"><Sparkles size={9} /> YOUR PERSONAL LIBRARY</span>
            <h5>Your Library, <i>Beautifully Organized.</i></h5>
            <p>Discover, read and enjoy your favorite books, all in one beautifully organized place.</p>
            <div className="lb-search"><Search size={11} /><span>Search your books...</span><i><ArrowRight size={11} /></i></div>
          </div>
          <div className="lb-art">
            <span className="lb-chip c1">Curated collection</span>
            <div className="lb-cover"><i /><i /><i /></div>
            <div className="lb-float f1"><span><BookOpen size={10} /></span><div><small>Book Titles</small><s /></div></div>
            <div className="lb-float f2"><span><Users size={10} /></span><div><small>Readers</small><s /></div></div>
          </div>
          <div className="lb-hills" />
        </div>
        <div className="lb-stats">{stats.map(([I, t]) => <div key={t}><span><I size={11} /></span><small>{t}</small><s /></div>)}</div>
      </div>
    </Frame>
  );
}

export function DevPrepMock() {
  const side = [[Home, "Home"], [Play, "Practice"], [LayoutGrid, "Topics"], [Layers, "Flashcards"], [PieChart, "Progress"], [Star, "Favorites"], [History, "History"]];
  return (
    <Frame url="devprep · interview preparation studio" tone="navy">
      <div className="m-dp">
        <aside><b><span className="dp-logo">&gt;_</span>DevPrep</b>{side.map(([I, t], i) => <span key={t} className={i === 0 ? "on" : ""}><I size={11} />{t}</span>)}</aside>
        <div className="dp-main">
          <div className="dp-hero">
            <small className="mono">{"// interview preparation studio"}</small>
            <h5>Prepare smarter.<br /><i>Answer confidently.</i></h5>
            <p>Topic-based mock interviews, instant explanations and flashcards.</p>
            <div className="dp-form"><span><small>TOPIC</small>JavaScript</span><span><small>DIFFICULTY</small>Intermediate</span><span><small>QUESTIONS</small>10</span><i>Start Interview →</i></div>
          </div>
          <div className="dp-stats">{["Questions answered", "Accuracy", "Current streak", "Best score"].map((t) => <div key={t}><s /><small>{t}</small></div>)}</div>
          <div className="dp-back"><b>Jump back in</b><div><span><em className="js">JS</em>JavaScript<small>Intermediate</small></span><span><em className="rx">Rx</em>React<small>Intermediate</small></span></div></div>
        </div>
      </div>
    </Frame>
  );
}

export function ResumeMock() {
  return (
    <Frame url="resume maker · build a resume that gets noticed" tone="cream">
      <div className="m-rm">
        <div className="rm-nav"><b>Resume<i>Maker</i></b><span className="on">Home</span><span>Templates</span><span>My Resumes</span><em>Create My Resume</em></div>
        <div className="rm-hero">
          <div className="rm-copy">
            <small>RESUME MAKER</small>
            <h5>Build a resume that <i>gets noticed.</i></h5>
            <p>Pick from genuinely different templates, edit with a live A4 preview, tune the look, and check your resume quality before you download.</p>
            <div className="rm-btns"><i className="dk">Create My Resume</i><i>Explore Templates</i></div>
          </div>
          <div className="rm-stack">
            <div className="rm-page p1"><b /><s /><s className="short" /><h6 /><s /><s /><s className="short" /><h6 /><s /><s /></div>
            <div className="rm-page p3"><div className="hd"><b /><s /></div><h6 /><s /><s className="short" /><h6 /><s /></div>
            <div className="rm-page p2"><aside><b /><s /><s /><s /><s /></aside><div><h6 /><s /><s /><s className="short" /><h6 /><s /><s /></div></div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

export const mockups = { sahulat: SahulatMock, rentease: RentEaseMock, elibrary: ELibraryMock, devprep: DevPrepMock, resume: ResumeMock };
