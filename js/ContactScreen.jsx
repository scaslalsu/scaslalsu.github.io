const { PageHead, SectionHead, Eyebrow } = window.LSUASLA_SITE;

const FIELD = { display: "block", width: "100%", background: "var(--surface-raised)", border: "var(--rule-hair) solid var(--line-hair)", borderRadius: 0, padding: "var(--space-3)", fontFamily: "inherit", fontSize: "var(--text-base)", color: "var(--text-primary)" };

function Field({ label, id, multiline }) {
  return (
    <label htmlFor={id} style={{ display: "block" }}>
      <span style={{ display: "block", fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)", marginBottom: "var(--space-2)" }}>{label}</span>
      {multiline
        ? <textarea id={id} rows={6} style={FIELD}></textarea>
        : <input id={id} type="text" style={FIELD} />}
    </label>
  );
}

function ContactScreen() {
  const [sent, setSent] = React.useState(false);
  return (
    <main id="content">
      <div className="band-purple" style={{ padding: "0 var(--space-5) var(--space-6)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
          <PageHead title="Contact" />
        </div>
      </div>

      <div style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "var(--space-7) var(--space-5) var(--space-7)", display: "grid", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,0.8fr)", gap: "var(--space-7)", alignItems: "start" }}>
        <section>
          <SectionHead label="Send a message" />
          <form style={{ display: "grid", gap: "var(--space-4)", marginTop: "var(--space-4)", maxWidth: "62ch" }} onSubmit={(e) => { e.preventDefault(); const v = (id) => (document.getElementById(id).value || "").trim(); const body = v("c-message") + "

" + v("c-name") + (v("c-email") ? " (" + v("c-email") + ")" : ""); location.href = "mailto:scaslalsu@gmail.com?subject=" + encodeURIComponent(v("c-subject") || "Website message") + "&body=" + encodeURIComponent(body); setSent(true); }}>
            <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)", gap: "var(--space-4)" }}>
              <Field id="c-name" label="Name" />
              <Field id="c-email" label="Email" />
            </div>
            <Field id="c-subject" label="Subject" />
            <Field id="c-message" label="Message" multiline />
            <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
              <button type="submit" style={{ fontFamily: "inherit", fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", padding: "var(--space-3) var(--space-5)", background: "var(--color-ink)", color: "var(--color-surface)", border: 0, borderRadius: 0, cursor: "pointer" }}>Submit</button>
              {sent && <span style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)" }}>Your email app should open with this message. Press send there.</span>}
            </div>
          </form>
        </section>

        <section>
          <SectionHead label="Elsewhere" />
          <div style={{ marginTop: "var(--space-4)", borderTop: "var(--rule-thick) solid var(--line-rule)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
            {[
              { label: "Instagram", href: "https://www.instagram.com/asla_lsu/" },
              { label: "Facebook", href: "https://www.facebook.com/LSUASLA" },
              { label: "Louisiana Chapter — ASLA", href: "https://www.lcasla.org/" },
              { label: "Landscape Architecture Program", href: "https://design.lsu.edu/landscape-architecture/" },
            ].map((l, i) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener" style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-4)", padding: "var(--space-3) 0", fontSize: "var(--text-base)", textDecoration: "none", borderTop: i ? "var(--rule-hair) solid var(--line-hair)" : 0 }}>
                <span>{l.label}</span><span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <div style={{ marginTop: "var(--space-5)" }}>
            <Eyebrow>Email</Eyebrow>
            <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-2)" }}><a href="mailto:scaslalsu@gmail.com">scaslalsu@gmail.com</a></div>
          </div>
        </section>
      </div>
    </main>
  );
}

Object.assign(window, { ContactScreen });
