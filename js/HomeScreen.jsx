const { SectionHead, Eyebrow, EventTable } = window.LSUASLA_SITE;


const HERO_IMGS = [
  "images/r0.jpg",
  "images/r1.jpg",
  "images/r2.jpg",
  "images/r3.jpg",
];

const SLIDES = [
  { src: "images/r5.jpg", kicker: "Service", caption: "Marsh plant day, coastal Louisiana" },
  { src: "images/r6.jpg", kicker: "Field Trip", caption: "Dune Planting in Grand Isle" },
  { src: "images/r7.jpg", kicker: "Chapter Event", caption: "Plant Swap!!" },
  { src: "images/r8.jpg", kicker: "Members", caption: "Field Studies in Landscape Architecture - Brazil Trip" },
];

function Img({ src, ratio = "16 / 9", alt = "" }) {
  return <div style={{ aspectRatio: ratio, background: "var(--surface-sunken)", overflow: "hidden" }}><img src={src} alt={alt} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} /></div>;
}

// Next four events, from the Events Sheet (see data/config.js).
function UpcomingList() {
  const data = window.useEvents();
  if (!data) return <p style={{ padding: "var(--space-5) 0" }}>Loading events…</p>;
  const rows = window.upcomingEvents(data.events, 4).map((e) => ({ date: window.eventDateLabel(e), title: e.title, tag: e.tag }));
  if (!rows.length) return <p style={{ padding: "var(--space-5) 0" }}>{data.error ? "The events list could not be loaded." : "No upcoming events posted yet. Check back soon."}</p>;
  return <EventTable rows={rows} />;
}

function Disclaimer() {
  return <div style={{ textAlign: "center", fontSize: "var(--text-base)", color: "var(--text-quiet)", padding: "var(--space-6) 0" }}></div>;
}

function Hero() {
  const [i, setI] = React.useState(0);
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % HERO_IMGS.length), 4000);
    return () => clearInterval(t);
  }, [tick]);
  const step = (d) => { setI((n) => (n + d + HERO_IMGS.length) % HERO_IMGS.length); setTick((t) => t + 1); };
  const [hover, setHover] = React.useState(null);
  const navZone = (side) => ({ position: "absolute", top: 0, bottom: 0, [side]: 0, width: "18%", zIndex: 2, display: "flex", alignItems: "center", justifyContent: side === "left" ? "flex-start" : "flex-end", padding: "0 var(--space-4)", background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "32px", lineHeight: 1, cursor: "pointer", opacity: hover === side ? 1 : 0, transition: "opacity 120ms ease-out" });
  return (
    <section id="hero" className="band-purple" style={{ position: "relative", height: "100vh", borderBottom: "var(--rule-thick) solid var(--line-rule)", overflow: "hidden" }}>
      {HERO_IMGS.map((src, n) => (
        <img key={src} src={src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: n === i ? 1 : 0, transition: "opacity 900ms ease-out" }} />
      ))}
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(30,36,27,0.45), rgba(30,36,27,0.15) 40%, rgba(30,36,27,0.6))" }}></div>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", display: "grid", gridTemplateRows: "auto 1fr auto", maxWidth: "var(--page-max)", margin: "0 auto", padding: "var(--space-6) var(--space-5)" }}>
        <div></div>
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "var(--space-6)", paddingTop: "var(--space-4)" }}>
          <h1 style={{ fontSize: "var(--text-3xl)", fontWeight: 700, lineHeight: "var(--text-3xl-lh)", letterSpacing: "var(--text-3xl-ls)" }}>Student Chapter<br />of ASLA at LSU</h1>
          <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-quiet)" }}></div>
        </div>
        <div style={{ fontSize: "var(--text-xs)", fontWeight: 500, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)", maxWidth: "62ch" }}>American Society of Landscape Architects - Louisiana State University</div>
      </div>
    </section>
  );
}

function Slideshow() {
  const [i, setI] = React.useState(0);
  const s = SLIDES[i];
  const btn = { background: "none", border: 0, cursor: "pointer", padding: 0, fontSize: "var(--text-2xl)", lineHeight: 1, color: "var(--text-primary)" };
  return (
    <div>
      <Img src={s.src} />
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--space-5)", paddingTop: "var(--space-3)" }}>
        <div>
          <Eyebrow>{s.kicker}</Eyebrow>
          <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-1)" }}>{s.caption}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          <span style={{ fontSize: "var(--text-sm)", letterSpacing: 0, color: "var(--text-quiet)", fontVariantNumeric: "tabular-nums" }}>{i + 1} / {SLIDES.length}</span>
          <button aria-label="Previous" style={btn} onClick={() => setI((n) => (n - 1 + SLIDES.length) % SLIDES.length)}>‹</button>
          <button aria-label="Next" style={btn} onClick={() => setI((n) => (n + 1) % SLIDES.length)}>›</button>
        </div>
      </div>
    </div>
  );
}

// Merch callout: shows while the tee sale in data/config.js (window.MERCH) is open.
function MerchCallout() {
  const m = window.MERCH;
  if (!m || !m.show) return null;
  const now = Date.now();
  if (now >= Date.parse(m.close)) return null;
  const go = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const about = [...document.querySelectorAll("header a, nav a")].find((a) => a.textContent.trim() === "About");
    if (about) about.click();
    setTimeout(() => { const el = document.getElementById("max-conrad-tee"); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" }); }, 300);
  };
  const soon = now < Date.parse(m.open);
  return (
    <div style={{ padding: "0 var(--space-5)" }}>
      <a href="#" onClick={go} style={{ maxWidth: "var(--page-max)", margin: "0 auto", display: "grid", gridTemplateColumns: "clamp(64px, 18vw, 120px) minmax(0,1fr) auto", gap: "var(--space-5)", alignItems: "center", padding: "var(--space-4)", border: "var(--rule-thick) solid var(--line-rule)", background: "var(--surface-raised)", textDecoration: "none", color: "var(--text-primary)" }}>
        <img src={m.photo} alt="" style={{ width: "100%", aspectRatio: "1 / 1", objectFit: "cover", display: "block" }} />
        <div>
          <Eyebrow>Merch</Eyebrow>
          <div style={{ fontSize: "var(--text-lg)", fontWeight: 700, marginTop: "var(--space-1)" }}>{m.name} · ${m.price}, shipping included</div>
          <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-1)" }}>{soon ? "Orders open December 5." : "Orders open today only. Green or black ink."}</div>
        </div>
        <span style={{ fontSize: "var(--text-base)", fontWeight: 700, whiteSpace: "nowrap" }}>Order →</span>
      </a>
    </div>
  );
}

function HomeScreen() {
  return (
    <main id="content">
      <Hero />
      <div style={{ padding: "160px var(--space-5) var(--space-7)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto", display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1.1fr)", gap: "var(--space-7)", alignItems: "start" }}>
          <div>
            <SectionHead label="The Chapter" />
            <p style={{ fontSize: "var(--text-md)", maxWidth: "62ch", marginTop: "var(--space-4)" }}>A student chapter of the American Society of Landscape Architects. The chapter runs meetings, workshops, field trips, volunteer days, and portfolio nights, and sends delegations to state and national ASLA events.</p>
            <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", maxWidth: "62ch", marginTop: "var(--space-4)" }}>Events are posted on the calendar page. As a general rule, events happen biweekly on Wednesday afternoons.</p>
          </div>
          <Slideshow />
        </div>
      </div>
      <MerchCallout />
      <div className="band-purple" style={{ borderTop: "var(--rule-thick) solid var(--line-rule)", padding: "var(--space-7) var(--space-5) var(--space-6)", marginTop: "var(--space-7)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
          <SectionHead label="Upcoming Events" action="Full Calendar →" actionHref="#/calendar" />
          <UpcomingList />
          <div style={{ padding: "var(--space-6) 0" }}></div>
        </div>
      </div>
    </main>
  );
}

Object.assign(window, { HomeScreen, Disclaimer, Hero, Slideshow, Img });
