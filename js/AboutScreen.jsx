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
  { label: "Meet the Team", id: "meet-the-team" },
  { label: "Merch", id: "max-conrad-tee" },
];

function JumpRow() {
  const go = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 90, behavior: "smooth" });
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--space-3)", paddingTop: "var(--space-4)" }}>
      {SUBNAV.filter((s) => s.id !== "max-conrad-tee" || merchOn()).map((s, i) => (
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

      {merchOn() && <MerchSection />}
    </main>
  );
}

// ── Merch: tee order form. Settings live in data/config.js (window.MERCH). ──
function merchOn() {
  const m = window.MERCH;
  return !!(window.MERCH_URL || (m && m.show));
}

const M_FIELD = { display: "block", width: "100%", background: "var(--surface-raised)", border: "var(--rule-hair) solid var(--line-hair)", borderRadius: 0, padding: "var(--space-3)", fontFamily: "inherit", fontSize: "var(--text-base)", color: "var(--text-primary)" };
const M_LABEL = { display: "block", fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)", marginBottom: "var(--space-2)" };
const M_BTN = { fontFamily: "inherit", fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", padding: "var(--space-3) var(--space-5)", background: "var(--color-ink)", color: "var(--color-surface)", border: 0, borderRadius: 0, cursor: "pointer", textDecoration: "none", display: "inline-block" };
const M_BTN_LINE = { ...M_BTN, background: "transparent", color: "var(--text-primary)", border: "var(--rule-hair) solid var(--line-hair)" };

function MerchSection() {
  const m = window.MERCH || {};
  const now = Date.now();
  const state = window.MERCH_URL ? "link" : now < Date.parse(m.open) ? "soon" : now >= Date.parse(m.close) ? "closed" : "open";
  const sizes = (m.sizes || []).filter((s) => (m.soldOut || []).indexOf(s) < 0);
  const blank = () => ({ size: sizes[0] || "", color: (m.colors || [])[0] || "", qty: 1 });
  const [lines, setLines] = React.useState([blank()]);
  const [who, setWho] = React.useState({ name: "", email: "", address: "" });
  const [sent, setSent] = React.useState(null);
  const count = lines.reduce((n, l) => n + (Number(l.qty) || 0), 0);
  const total = count * (m.price || 0);
  const setLine = (i, k, v) => setLines(lines.map((l, j) => (j === i ? { ...l, [k]: v } : l)));

  const submit = (e) => {
    e.preventDefault();
    const items = lines.filter((l) => Number(l.qty) > 0).map((l) => l.qty + " x " + l.size + " / " + l.color + " ink");
    const body = [
      "Name: " + who.name,
      "Email: " + who.email,
      "Ship to: " + who.address,
      "",
      "Order:",
      ...items,
      "",
      "Shirts: " + count + "   Total: $" + total,
      "Paying on PayPal with my name in the note.",
    ].join("\n");
    location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("Tee order: " + who.name) + "&body=" + encodeURIComponent(body);
    setSent(total);
  };

  const closedMsg = { soon: "Orders open December 5.", closed: "The sale has closed." }[state];

  return (
    <div className="band-purple" id="max-conrad-tee" style={{ borderTop: "var(--rule-thick) solid var(--line-rule)", padding: "var(--space-7) var(--space-5) var(--space-6)", marginTop: "var(--space-7)" }}>
      <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
        <SectionHead label="MERCH!" {...(state === "link" ? { action: "Order →", actionHref: window.MERCH_URL } : {})} />
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "var(--space-7)", alignItems: "start", marginTop: "var(--space-4)" }}>
          <div>
            <p style={{ fontSize: "var(--text-md)", maxWidth: "62ch" }}>{m.name}. ${m.price} each, shipping included.</p>
            {closedMsg && <p style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-4)" }}>{closedMsg}</p>}

            {state === "open" && !sent && (
              <form onSubmit={submit} style={{ display: "grid", gap: "var(--space-4)", marginTop: "var(--space-5)", maxWidth: "62ch" }}>
                {lines.map((l, i) => (
                  <div key={i} style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr) 72px auto", gap: "var(--space-3)", alignItems: "end" }}>
                    <label><span style={M_LABEL}>Size</span>
                      <select required value={l.size} onChange={(e) => setLine(i, "size", e.target.value)} style={M_FIELD}>
                        {(m.sizes || []).map((s) => { const out = (m.soldOut || []).indexOf(s) > -1; return <option key={s} value={s} disabled={out}>{s}{out ? " (sold out)" : ""}</option>; })}
                      </select></label>
                    <label><span style={M_LABEL}>Ink</span>
                      <select required value={l.color} onChange={(e) => setLine(i, "color", e.target.value)} style={M_FIELD}>
                        {(m.colors || []).map((c) => <option key={c} value={c}>{c}</option>)}
                      </select></label>
                    <label><span style={M_LABEL}>Qty</span>
                      <input type="number" min="1" max="10" required value={l.qty} onChange={(e) => setLine(i, "qty", e.target.value)} style={M_FIELD} /></label>
                    <button type="button" aria-label="Remove" disabled={lines.length < 2} onClick={() => setLines(lines.filter((_, j) => j !== i))} style={{ ...M_BTN_LINE, padding: "var(--space-3)", opacity: lines.length < 2 ? 0.3 : 1 }}>×</button>
                  </div>
                ))}
                <div><button type="button" onClick={() => setLines([...lines, blank()])} style={M_BTN_LINE}>+ Another shirt</button></div>

                <label><span style={M_LABEL}>Name</span><input required value={who.name} onChange={(e) => setWho({ ...who, name: e.target.value })} style={M_FIELD} /></label>
                <label><span style={M_LABEL}>Email</span><input type="email" required value={who.email} onChange={(e) => setWho({ ...who, email: e.target.value })} style={M_FIELD} /></label>
                <label><span style={M_LABEL}>Shipping address</span><textarea required rows={3} value={who.address} onChange={(e) => setWho({ ...who, address: e.target.value })} style={M_FIELD}></textarea></label>

                <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)", flexWrap: "wrap" }}>
                  <button type="submit" disabled={!sizes.length} style={M_BTN}>Send order · ${total}</button>
                  <span style={{ fontSize: "var(--text-sm)", color: "var(--text-secondary)" }}>Opens your email app. Press send, then pay.</span>
                </div>
              </form>
            )}

            {sent !== null && (
              <div style={{ marginTop: "var(--space-5)", maxWidth: "62ch" }}>
                <p style={{ fontSize: "var(--text-base)" }}>1. Press send on the email that just opened.</p>
                <p style={{ fontSize: "var(--text-base)", marginTop: "var(--space-2)" }}>2. Pay ${sent} on PayPal. Put your name in the payment note.</p>
                <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-4)", flexWrap: "wrap" }}>
                  <a href={m.paypal + "/" + sent} target="_blank" rel="noopener" style={M_BTN}>Pay ${sent} on PayPal</a>
                  <button type="button" onClick={() => setSent(null)} style={M_BTN_LINE}>Edit order</button>
                </div>
              </div>
            )}
          </div>
          <div style={{ background: "var(--surface-sunken)", overflow: "hidden" }}><img src={m.photo || "images/merch-tee.png"} alt={m.name} style={{ width: "100%", height: "auto", display: "block" }} /></div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { AboutScreen, OFFICERS });
