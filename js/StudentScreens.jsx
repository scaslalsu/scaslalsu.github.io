const { PageHead, SectionHead, Eyebrow, FilterRow, MediaPlaceholder } = window.LSUASLA_SITE;

const SD_CSS = `
.sd-wrap{max-width:var(--page-max);margin:0 auto;padding:var(--space-7) var(--space-5)}
.sd-filters{display:grid;grid-template-columns:minmax(0,1fr) minmax(220px,320px);gap:var(--space-5) var(--space-7);align-items:end;padding-bottom:var(--space-5);border-bottom:var(--rule-hair) solid var(--line-hair)}
.sd-frows{display:grid;gap:var(--space-3)}
.sd-frow{display:grid;grid-template-columns:96px minmax(0,1fr);gap:var(--space-4);align-items:baseline}
.sd-input{display:block;width:100%;background:var(--surface-raised);border:var(--rule-hair) solid var(--line-hair);border-radius:0;padding:var(--space-3);font-family:inherit;font-size:var(--text-base);color:var(--text-primary);margin-top:var(--space-2)}
.sd-input:focus{outline:var(--rule-thick) solid var(--accent-trim);outline-offset:-2px}
.sd-count{display:flex;justify-content:space-between;gap:var(--space-4);padding:var(--space-4) 0;font-size:var(--text-base);color:var(--text-secondary)}
.sd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:var(--space-5);padding:var(--space-5) 0 var(--space-6);border-top:var(--rule-thick) solid var(--line-rule);border-bottom:var(--rule-thick) solid var(--line-rule)}
.sd-card{display:block;text-decoration:none;color:var(--text-primary)}
.sd-card:hover .sd-card-name{color:var(--link-color-hover);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}
.sd-card:focus-visible{outline:var(--rule-thick) solid var(--accent-trim);outline-offset:4px}
.sd-card-name{font-size:var(--text-base);font-weight:500;margin-top:var(--space-2);overflow-wrap:anywhere;text-wrap:pretty}
.sd-card-role{font-size:var(--text-sm);color:var(--text-secondary)}
.sd-meta{font-size:var(--text-base);color:var(--text-secondary)}
.sd-meta-q{font-size:var(--text-base);color:var(--text-quiet)}
.sd-tags{display:flex;flex-wrap:wrap;gap:var(--space-2);margin-top:var(--space-1)}
.sd-tag{font-size:var(--text-xs);font-weight:700;letter-spacing:var(--text-xs-ls);text-transform:uppercase;color:var(--text-secondary);border:var(--rule-hair) solid var(--line-hair);padding:var(--space-1) var(--space-2)}
.sd-initials{aspect-ratio:4/5;background:var(--surface-sunken);display:flex;align-items:center;justify-content:center;font-size:var(--text-2xl);font-weight:700;letter-spacing:var(--text-2xl-ls);color:var(--text-quiet)}
.sd-initials.lg{font-size:var(--text-3xl)}
.sd-shot{display:block;width:100%;aspect-ratio:4/5;object-fit:cover}
.sd-empty{padding:var(--space-8) 0;display:grid;gap:var(--space-3);justify-items:start}
.sd-empty p{font-size:var(--text-lg);font-weight:500}
.sd-linkbtn{background:none;border:0;padding:0;font:inherit;font-size:var(--text-md);font-weight:500;color:var(--link-color);text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px;cursor:pointer}
.sd-linkbtn:hover{color:var(--link-color-hover)}
.sd-overlay{position:fixed;inset:0;z-index:50;background:rgba(30,36,27,.55);overflow-y:auto;padding:var(--space-7) var(--space-5)}
.sd-panel{max-width:1080px;margin:0 auto;background:var(--surface-page);border-top:var(--rule-thick) solid var(--line-rule);border-bottom:var(--rule-thick) solid var(--line-rule);padding:0 var(--space-6) var(--space-6)}
.sd-bar{position:sticky;top:0;z-index:2;background:var(--surface-page);display:flex;justify-content:space-between;align-items:center;gap:var(--space-4);padding:var(--space-3) 0;border-bottom:var(--rule-hair) solid var(--line-hair)}
.sd-pager{display:flex;align-items:center;gap:var(--space-4)}
.sd-ctl{display:inline-flex;align-items:center;min-height:44px;background:none;border:0;padding:0;font-family:inherit;font-size:var(--text-sm);font-weight:500;letter-spacing:var(--text-sm-ls);text-transform:uppercase;color:var(--text-primary);text-decoration:none;cursor:pointer}
.sd-ctl:hover{color:var(--link-color-hover)}
.sd-profile{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:var(--space-7);padding:var(--space-6) 0}
.sd-name{font-size:var(--text-2xl);font-weight:700;line-height:var(--text-2xl-lh);letter-spacing:var(--text-2xl-ls);overflow-wrap:anywhere;text-wrap:balance}
.sd-facts{display:flex;flex-wrap:wrap;gap:var(--space-2) var(--space-6);margin-top:var(--space-4);padding:var(--space-3) 0;border-top:var(--rule-hair) solid var(--line-hair);border-bottom:var(--rule-hair) solid var(--line-hair)}
.sd-facts div{display:grid;gap:var(--space-1)}
.sd-facts dd{font-size:var(--text-md);margin:0}
.sd-bio{font-size:var(--text-md);line-height:var(--text-md-lh);color:var(--text-secondary);max-width:62ch;margin-top:var(--space-5);text-wrap:pretty}
.sd-contact{display:flex;flex-wrap:wrap;gap:var(--space-3);margin-top:var(--space-5)}
.sd-btn{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--space-4);border:var(--rule-hair) solid var(--color-ink);font-size:var(--text-xs);font-weight:700;letter-spacing:var(--text-xs-ls);text-transform:uppercase;color:var(--text-primary);text-decoration:none}
.sd-btn:hover{border-color:var(--link-color-hover);color:var(--link-color-hover)}
.sd-sub{margin-top:var(--space-5)}
.sd-projects{padding-top:var(--space-6);border-top:var(--rule-hair) solid var(--line-hair)}
.sd-pgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-6) var(--space-5)}
.sd-proj{display:grid;gap:var(--space-2);background:none;border:0;padding:0;font:inherit;text-align:left;color:var(--text-primary);cursor:zoom-in}
.sd-proj:hover .sd-ptitle{color:var(--link-color-hover)}
.sd-ptitle{font-size:var(--text-md);font-weight:500;margin-top:var(--space-1)}
.sd-light{position:fixed;inset:0;z-index:60;background:rgba(30,36,27,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:var(--space-6) var(--space-5);color:#F7F9F3}
.sd-light figure{width:100%;max-width:1100px;margin:0}
.sd-light figcaption{display:flex;justify-content:space-between;gap:var(--space-4);margin-top:var(--space-3);font-size:var(--text-base)}
.sd-light .sd-ctl{color:#F7F9F3;align-self:flex-end;max-width:1100px;width:100%;justify-content:flex-end}
.sd-light .sd-ctl:hover{color:var(--color-gold)}
.sd-mason{columns:4;column-gap:var(--space-2);padding-top:var(--space-2);border-top:var(--rule-thick) solid var(--line-rule)}
.sd-tile{position:relative;display:block;break-inside:avoid;margin-bottom:var(--space-2);overflow:hidden;text-decoration:none;color:var(--text-primary)}
.sd-tile .sd-img{filter:grayscale(1);transition:filter 240ms ease-out}
.sd-tile:hover .sd-img,.sd-tile:focus-visible .sd-img{filter:grayscale(0)}
.sd-tile:focus-visible{z-index:1;outline:var(--rule-thick) solid var(--accent-trim);outline-offset:3px}
.sd-cap{position:absolute;left:0;right:0;bottom:0;background:var(--surface-raised);border-top:var(--rule-thick) solid var(--line-rule);padding:var(--space-3);opacity:0;transition:opacity 120ms ease-out}
.sd-tile:hover .sd-cap,.sd-tile:focus-visible .sd-cap{opacity:1}
.sd-cap b{display:block;font-size:var(--text-md);font-weight:500}
.sd-cap span{font-size:var(--text-base);color:var(--text-secondary)}
@media (hover:none){.sd-cap{position:static;opacity:1;background:none;border-top:0;padding:var(--space-2) 0 var(--space-3)}.sd-tile .sd-img{filter:none}}
@media (max-width:1000px){.sd-mason{columns:2}.sd-profile{gap:var(--space-6)}.sd-pgrid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:720px){.sd-filters{grid-template-columns:minmax(0,1fr)}.sd-frow{grid-template-columns:minmax(0,1fr);gap:var(--space-2)}.sd-overlay{padding:0}.sd-panel{min-height:100%;padding:0 var(--space-4) var(--space-6);border-top:0}.sd-profile{grid-template-columns:minmax(0,1fr)}.sd-profile>:first-child{max-width:320px}.sd-pager span{display:none}}
@media (max-width:560px){.sd-mason{columns:1}.sd-pgrid{grid-template-columns:minmax(0,1fr)}.sd-wrap{padding:var(--space-6) var(--space-4)}}
`;

function useHash() {
  const [h, setH] = React.useState(location.hash);
  React.useEffect(() => { const f = () => setH(location.hash); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  return h;
}

// Loads students once (from the Google Sheet in data/config.js, or sample data).
function useRoster() {
  const [r, setR] = React.useState(null);
  React.useEffect(() => { let live = true; window.loadRoster().then(x => { if (live) setR(x); }); return () => { live = false; }; }, []);
  return r;
}
function RosterNote({ roster }) {
  if (!roster) return <p className="sd-meta-q">Loading…</p>;
  if (roster.error) return <p className="sd-meta-q">Student profiles couldn't load right now. Please try again later.</p>;
  return null;
}

function Headshot({ s, large }) {
  if (s.headshot && s.headshot !== "placeholder") return <img className="sd-shot" src={s.headshot} alt={s.name} />;
  if (s.headshot === "placeholder") return <MediaPlaceholder ratio="4 / 5" label="[ Headshot ]" />;
  return <div className={"sd-initials" + (large ? " lg" : "")} aria-hidden="true">{s.initials}</div>;
}

function Tags({ list }) {
  return <div className="sd-tags">{list.map(t => <span key={t} className="sd-tag">{t}</span>)}</div>;
}

function StudentCard({ s }) {
  return (
    <a className="sd-card" href={"#/students/" + s.slug}>
      <Headshot s={s} />
      <div className="sd-card-name">{s.name}</div>
      {s.role && <div className="sd-card-role">{s.role}</div>}
      <div className="sd-card-role" style={{ color: "var(--text-quiet)" }}>{s.year || "[ Year ]"} · {s.program || "[ Program ]"}</div>
    </a>
  );
}

function ProjectImage({ p, ratio, big }) {
  if (p.image) return <img src={p.image} alt={p.title} style={{ display: "block", width: "100%", aspectRatio: big ? undefined : ratio, objectFit: "cover" }} />;
  return <MediaPlaceholder ratio={ratio} label={big ? "[ Project image — " + p.title + " ]" : "[ Project image ]"} />;
}

function Lightbox({ p, onClose }) {
  return (
    <div className="sd-light" onClick={(e) => e.target === e.currentTarget && onClose()} role="dialog" aria-modal="true" aria-label={p.title}>
      <button className="sd-ctl" onClick={onClose}>Close</button>
      <figure>
        <ProjectImage p={p} ratio="16 / 10" big />
        <figcaption><span style={{ fontWeight: 500 }}>{p.title}</span><span style={{ color: "#CFC3DE" }}>{p.studio}, {p.year}</span></figcaption>
      </figure>
    </div>
  );
}

function StudentProfile({ s, list, onClose }) {
  const [shot, setShot] = React.useState(null);
  const n = list.length, i = Math.max(0, list.findIndex(x => x.slug === s.slug));
  const prev = list[(i - 1 + n) % n], next = list[(i + 1) % n];
  const ref = React.useRef(null);
  React.useEffect(() => { setShot(null); if (ref.current) ref.current.scrollTop = 0; }, [s.slug]);
  React.useEffect(() => {
    const k = (e) => {
      if (e.key === "Escape") { shot ? setShot(null) : onClose(); }
      else if (!shot && e.key === "ArrowLeft") location.hash = "#/students/" + prev.slug;
      else if (!shot && e.key === "ArrowRight") location.hash = "#/students/" + next.slug;
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [shot, prev, next]);
  React.useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, []);
  // Only allow normal web links from the Sheet; anything else (e.g. "javascript:") is dropped.
  const web = (u) => { u = (u || "").trim(); if (!u) return ""; if (!/^[a-z]+:/i.test(u)) u = "https://" + u; return /^https?:\/\//i.test(u) ? u : ""; };
  const contacts = [["Email", /^[^\s@]+@[^\s@]+$/.test(s.email || "") && "mailto:" + s.email], ["LinkedIn", web(s.linkedin)], ["Portfolio", web(s.portfolio)]].filter(c => c[1]);
  return (
    <div className="sd-overlay" ref={ref} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <article className="sd-panel" role="dialog" aria-modal="true" aria-label={s.name}>
        <div className="sd-bar">
          <div className="sd-pager">
            <a className="sd-ctl" href={"#/students/" + prev.slug} aria-label={"Previous: " + prev.name}>‹ Previous</a>
            <span className="sd-meta-q">{i + 1} / {n}</span>
            <a className="sd-ctl" href={"#/students/" + next.slug} aria-label={"Next: " + next.name}>Next ›</a>
          </div>
          <button className="sd-ctl" onClick={onClose}>Close</button>
        </div>
        <div className="sd-profile">
          <div><Headshot s={s} large /></div>
          <div>
            <h2 className="sd-name">{s.name}</h2>
            {s.pronouns && <div className="sd-meta-q" style={{ fontSize: "var(--text-md)", marginTop: "var(--space-2)" }}>{s.pronouns}</div>}
            {<dl className="sd-facts">
              {s.role && <div><dt><Eyebrow>Role</Eyebrow></dt><dd>{s.role}</dd></div>}
              <div><dt><Eyebrow>Year</Eyebrow></dt><dd>{s.year || "[ Year ]"}</dd></div>
              <div><dt><Eyebrow>Program</Eyebrow></dt><dd>{s.program || "[ Program ]"}</dd></div>
            </dl>}
            {s.bio && <p className="sd-bio">{s.bio}</p>}
            {contacts.length > 0 && <div className="sd-contact">{contacts.map(([l, h]) => <a key={l} className="sd-btn" href={h} target={l === "Email" ? undefined : "_blank"} rel="noopener">{l}</a>)}</div>}
          </div>
        </div>
        <section className="sd-projects">
          <SectionHead label={"Projects" + (s.projects.length ? " · " + s.projects.length : "")} />
          {s.projects.length ? (
            <div className="sd-pgrid">
              {s.projects.map((p, k) => (
                <button key={k} className="sd-proj" onClick={() => setShot(p)} aria-label={"Open " + p.title}>
                  <ProjectImage p={p} ratio="4 / 3" />
                  <span className="sd-ptitle">{p.title}</span>
                  <span className="sd-meta">{p.studio}, {p.year}</span>
                </button>
              ))}
            </div>
          ) : <p className="sd-meta-q" style={{ fontSize: "var(--text-md)" }}>No projects posted yet.</p>}
        </section>
      </article>
      {shot && <Lightbox p={shot} onClose={() => setShot(null)} />}
    </div>
  );
}

function PurpleHead({ title, lede, meta }) {
  return (
    <div className="band-purple" style={{ padding: "0 var(--space-5) var(--space-6)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
      <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}><PageHead title={title} lede={lede} meta={meta} /></div>
    </div>
  );
}

function FRow({ label, items, active, onChange }) {
  return <div className="sd-frow"><Eyebrow>{label}</Eyebrow><FilterRow items={items} active={active} onChange={onChange} /></div>;
}

const ALL = "All";
const uniq = (a) => [...new Set(a)].sort();

function StudentsScreen() {
  const hash = useHash();
  const roster = useRoster();
  const all = roster ? roster.students : [];
  const params = new URLSearchParams((hash.split("?")[1]) || "");
  const [year, setYear] = React.useState(params.get("year") || ALL);
  const [program, setProgram] = React.useState(params.get("program") || ALL);
  const [q, setQ] = React.useState(params.get("q") || "");
  const list = all.filter(s => (year === ALL || s.year === year) && (program === ALL || s.program === program) && (!q.trim() || s.name.toLowerCase().includes(q.trim().toLowerCase())));
  const slug = hash.split("?")[0].replace(/^#\/students\/?/, "");
  const open = slug && all.find(s => s.slug === slug);
  const navList = open && list.some(s => s.slug === open.slug) ? list : all;
  const clear = () => { setYear(ALL); setProgram(ALL); setQ(""); };
  const filtered = year !== ALL || program !== ALL || q.trim();
  return (
    <main id="content">
      <style>{SD_CSS}</style>
      <PurpleHead title="Students" lede="Third-, fourth-, and fifth-year chapter members, past gateway review." meta={["Student Chapter", all.length + " members"]} />
      <div className="sd-wrap">
        <div className="sd-filters">
          <div className="sd-frows">
            <FRow label="Year" items={[ALL, "3rd year", "4th year", "5th year"]} active={year} onChange={setYear} />
            <FRow label="Program" items={[ALL, "BLA", "MLA"]} active={program} onChange={setProgram} />
          </div>
          <label htmlFor="sd-q" style={{ display: "block" }}><Eyebrow as="span">Search by name</Eyebrow><input id="sd-q" className="sd-input" type="search" value={q} onChange={(e) => setQ(e.target.value)} /></label>
        </div>
        <div className="sd-count">
          <span>{list.length} {list.length === 1 ? "student" : "students"}{filtered ? " shown of " + all.length : ""}</span>
          <a href="#/work" style={{ fontSize: "var(--text-md)", fontWeight: 500 }}>Project gallery →</a>
        </div>
        {list.length ? (
          <div className="sd-grid">{list.map(s => <StudentCard key={s.slug} s={s} />)}</div>
        ) : !roster || roster.error ? <RosterNote roster={roster} /> : (
          <div className="sd-grid" style={{ display: "block" }}>
            <div className="sd-empty"><p>No students match these filters.</p><button className="sd-linkbtn" onClick={clear}>Clear filters</button></div>
          </div>
        )}
      </div>
      {open && <StudentProfile s={open} list={navList} onClose={() => { location.hash = "#/students"; }} />}
    </main>
  );
}

// Sample tints from the palette so the grayscale-to-color hover is visible before real images arrive.
const SD_TINTS = ["#C9D6B4", "#E4D49A", "#D9CCE6", "#B8C9A3", "#E8DDB8", "#C7BBD8"];
const SD_RATIOS = ["4 / 5", "4 / 3", "1 / 1", "3 / 4", "16 / 10", "5 / 4"];

function WorkScreen() {
  const roster = useRoster();
  const all = roster ? roster.work : [];
  const tiles = all.flatMap(s => s.projects.map(p => ({ ...p, student: s })));
  const [studio, setStudio] = React.useState(ALL);
  const [year, setYear] = React.useState(ALL);
  const list = tiles.filter(t => (studio === ALL || t.studio === studio) && (year === ALL || t.year === year));
  return (
    <main id="content">
      <style>{SD_CSS}</style>
      <PurpleHead title="Work" lede="Studio projects by chapter members." meta={["Student Chapter", tiles.length + " projects"]} />
      <div className="sd-wrap">
        <div className="sd-filters" style={{ gridTemplateColumns: "minmax(0,1fr)" }}>
          <div className="sd-frows">
            <FRow label="Studio" items={[ALL, ...uniq(tiles.map(t => t.studio))]} active={studio} onChange={setStudio} />
            <FRow label="Year" items={[ALL, ...uniq(tiles.map(t => t.year))]} active={year} onChange={setYear} />
          </div>
        </div>
        <div className="sd-count">
          <span>{list.length} {list.length === 1 ? "project" : "projects"}</span>
          <a href="#/students" style={{ fontSize: "var(--text-md)", fontWeight: 500 }}>Student directory →</a>
        </div>
        {roster && roster.sample && <p className="sd-meta-q" style={{ marginBottom: "var(--space-4)" }}>Representative placeholder projects — not real. Replace before any public use.</p>}
        {list.length ? (
          <div className="sd-mason">
            {list.map((t, k) => (
              <a key={k} className="sd-tile" href={"#/students/" + t.student.slug}>
                <div className="sd-img">{t.image ? <ProjectImage p={t} ratio={SD_RATIOS[k % SD_RATIOS.length]} /> : <div style={{ aspectRatio: SD_RATIOS[k % SD_RATIOS.length], background: SD_TINTS[k % SD_TINTS.length], display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ fontSize: "var(--text-sm)", letterSpacing: "var(--text-sm-ls)", textTransform: "uppercase", color: "var(--color-ink-2)" }}>[ Project image ]</span></div>}</div>
                <div className="sd-cap"><b>{t.title}</b><span>{t.studio}, {t.year}</span></div>
              </a>
            ))}
          </div>
        ) : (
          <div className="sd-grid" style={{ display: "block" }}>
            {!roster || roster.error ? <RosterNote roster={roster} /> : <div className="sd-empty"><p>No projects match these filters.</p><button className="sd-linkbtn" onClick={() => { setStudio(ALL); setYear(ALL); }}>Clear filters</button></div>}
          </div>
        )}
      </div>
    </main>
  );
}

Object.assign(window, { StudentsScreen, WorkScreen, StudentCard, StudentProfile });
