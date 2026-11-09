const { PageHead, SectionHead, Eyebrow } = window.LSUASLA_SITE;


const OFFICERS = [
  { role: "President", name: "Isa Periban", src: "images/officers/isa-periban.jpg" },
  { role: "Vice President", name: "Clara Flynn", src: "images/officers/clara-flynn.jpg" },
  { role: "Treasurer", name: "Ceci Lopez", src: "images/officers/ceci-lopez.jpg" },
  { role: "Secretary", name: "Carlisle Quackenbos", src: "images/officers/carlisle-quackenbos.jpg" },
  { role: "Event Coordinator", name: "Logan Barez", src: "images/officers/logan-barez.jpg" },
  { role: "Social Media Coordinator", name: "Marina Daniels", src: "images/officers/marina-daniels.jpg" },
  { role: "Fundraising Coordinator", name: "Cole Snyder", src: "images/officers/cole-snyder.jpg" },
  { role: "Internship Coordinator", name: "Luka Hernandez", src: "images/officers/luka-hernandez.jpg" },
  { role: "Landscape Coordinator", name: "Kaleb Syndor", src: "images/officers/kaleb-syndor.jpg" },
];

const SUBNAV = [
  { label: "Calendar", route: true },
  { label: "About", id: "about-chapter" },
  { label: "Member of the Month", id: "member-of-the-month" },
  { label: "Meet the Team", id: "meet-the-team" },
  { label: "Max Conrad Tee", id: "max-conrad-tee" },
];

function JumpRow() {
  const go = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)", paddingTop: "var(--space-4)" }}>
      {SUBNAV.filter((s) => s.id !== "max-conrad-tee" || window.MERCH_URL).map((s, i) => (
        <React.Fragment key={s.label}>
          {i > 0 && <span style={{ color: "var(--text-quiet)" }}>·</span>}
          <a href="#" onClick={s.route ? undefined : go(s.id)} style={{ fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase" }}>{s.label}</a>
        </React.Fragment>
      ))}
    </div>
  );
}

function AboutScreen() {
  return (
    <main id="content">
      <div className="band-purple" style={{ padding: "0 var(--space-5) var(--space-6)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
          <PageHead title="About" />
          <JumpRow />
        </div>
      </div>

      <div style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "var(--space-7) var(--space-5) 0" }}>
        <section id="about-chapter">
          <SectionHead label="The Chapter" />
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "var(--space-7)", alignItems: "start", marginTop: "var(--space-4)" }}>
            <div>
              <p style={{ fontSize: "var(--text-md)", maxWidth: "62ch" }}>The chapter is the student arm of the American Society of Landscape Architects. It organizes meetings, workshops, field trips, and volunteer days through the academic year, and connects students to the state chapter and to practitioners.</p>
              <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", maxWidth: "62ch", marginTop: "var(--space-4)" }}>Membership is open to all year levels. Dues, meeting times, and the officer nomination form are announced at the first meeting of each semester.</p>
            </div>
            <Img src="images/r10.jpg" />
          </div>
        </section>

        <section id="member-of-the-month" style={{ paddingTop: "var(--space-7)" }}>
          <SectionHead label="Member of the Month" action="Nominate →" actionHref="https://docs.google.com/forms/d/e/1FAIpQLScqsPdYSC3t708-NDmpo7ms7wnoLU4LEK7LBp6l6S6e5T3qfA/viewform" />
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,0.8fr) minmax(0,1.2fr)", gap: "var(--space-7)", alignItems: "start", marginTop: "var(--space-4)" }}>
            <Img src="images/r11.jpg" ratio="4 / 5" />
            <div>
              <Eyebrow>September 2026</Eyebrow>
              <div style={{ fontSize: "var(--text-xl)", fontWeight: 700, marginTop: "var(--space-2)" }}>[ Member name ]</div>
              <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", maxWidth: "62ch", marginTop: "var(--space-3)" }}>[ Citation — why this member was nominated. Written by the nominating member, two or three sentences. ]</p>
            </div>
          </div>
        </section>

        <section id="meet-the-team" style={{ paddingTop: "var(--space-7)" }}>
          <SectionHead label="Meet the Team" />
          <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-2)" }}>Student chapter officers, 2026–2027</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "var(--space-5)", marginTop: "var(--space-5)" }}>
            {OFFICERS.map((o) => (
              <div key={o.name}>
                <Img src={o.src} ratio="4 / 5" alt={o.name} />
                <div style={{ fontSize: "var(--text-base)", fontWeight: 500, marginTop: "var(--space-2)" }}>{o.name}</div>
                <div style={{ fontSize: "var(--text-sm)", letterSpacing: 0, color: "var(--text-secondary)" }}>{o.role}</div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {window.MERCH_URL && <div className="band-purple" id="max-conrad-tee" style={{ borderTop: "var(--rule-thick) solid var(--line-rule)", padding: "var(--space-7) var(--space-5) var(--space-6)", marginTop: "var(--space-7)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
          <SectionHead label="MERCH!" action="Order →" actionHref={window.MERCH_URL} />
          <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "var(--space-7)", alignItems: "start", marginTop: "var(--space-4)" }}>
            <div>
              <p style={{ fontSize: "var(--text-md)", maxWidth: "62ch" }}>Get it now before supplies runs out!</p>
              <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", maxWidth: "62ch", marginTop: "var(--space-4)" }}></p>
            </div>
            <div style={{ aspectRatio: "16 / 9", background: "var(--surface-sunken)", overflow: "hidden" }}><img src="images/r12.png" alt="Chapter tee design" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} /></div>
          </div>
          <div style={{ padding: "var(--space-6) 0 0" }}></div>
        </div>
      </div>}
    </main>
  );
}

Object.assign(window, { AboutScreen, OFFICERS });
