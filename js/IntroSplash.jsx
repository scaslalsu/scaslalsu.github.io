// Opening animation on the home page: green ASLA logo -> turns purple -> dissolves into
// contour lines -> fades away to reveal the hero photo. Plays once per browser session.
// Turn it off with SHOW_INTRO in data/config.js. Click, tap or any key skips it.
const INTRO_GREEN = "#82BE41";
const INTRO_PURPLE = "#4A2E6B";
// Phase start times in ms: 1 logo in, 2 logo turns purple, 3 contours in / logo out, 4 fade to site.
const INTRO_STEPS = [150, 1350, 2150, 3150];
const INTRO_END = 3900;

function introWanted() {
  if (!window.SHOW_INTRO) return false;
  if (location.hash && location.hash !== "#") return false;
  try { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false; } catch (e) {}
  try { if (sessionStorage.getItem("introSeen")) return false; sessionStorage.setItem("introSeen", "1"); } catch (e) {}
  return true;
}

function IntroSplash() {
  const [on] = React.useState(introWanted);
  const [phase, setPhase] = React.useState(0);
  const [done, setDone] = React.useState(!on);
  const paths = React.useMemo(() => (on ? window.contourSegments({ levels: 34, relief: 1.1 }) : []), [on]);

  React.useEffect(() => {
    if (!on) return;
    const timers = INTRO_STEPS.map((t, i) => setTimeout(() => setPhase(i + 1), t));
    timers.push(setTimeout(() => setDone(true), INTRO_END));
    const skip = () => { timers.forEach(clearTimeout); setPhase(4); setTimeout(() => setDone(true), 450); };
    addEventListener("keydown", skip, { once: true });
    document.documentElement.style.overflow = "hidden";
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", skip); document.documentElement.style.overflow = ""; };
  }, [on]);
  React.useEffect(() => { if (done) document.documentElement.style.overflow = ""; }, [done]);

  if (done) return null;
  const purple = phase >= 2;
  const mark = (url, color, extra) => ({
    background: color, transition: "background-color 700ms ease-in-out",
    WebkitMaskImage: `url(${url})`, maskImage: `url(${url})`,
    WebkitMaskSize: "contain", maskSize: "contain", WebkitMaskRepeat: "no-repeat", maskRepeat: "no-repeat",
    WebkitMaskPosition: "center", maskPosition: "center", ...extra,
  });
  return (
    <div className="intro" aria-hidden="true" onClick={() => { setPhase(4); setTimeout(() => setDone(true), 450); }}
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "var(--color-bg)", display: "grid", placeItems: "center", cursor: "pointer",
        opacity: phase >= 4 ? 0 : 1, transition: "opacity 700ms ease-in-out" }}>
      <svg viewBox="0 0 2000 1400" preserveAspectRatio="xMidYMid slice" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        {paths.map((p) => (
          <path key={p.index} d={p.d} fill="none" stroke={INTRO_PURPLE} strokeWidth={p.index % 5 === 0 ? 2.4 : 1.2} strokeLinecap="round"
            style={{ opacity: phase >= 3 ? 0.55 : 0, transition: `opacity 600ms ease-out ${phase >= 3 && phase < 4 ? p.index * 22 : 0}ms` }} />
        ))}
      </svg>
      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: "calc(var(--intro-s) * 0.14)", "--intro-s": "min(26vw, 190px)",
        opacity: phase >= 1 && phase < 3 ? 1 : 0, transform: phase >= 3 ? "scale(1.06)" : phase >= 1 ? "none" : "translateY(14px)",
        transition: "opacity 800ms ease-out, transform 900ms ease-out" }}>
        <div style={mark("images/logo/asla-icon-green.svg", purple ? INTRO_PURPLE : INTRO_GREEN, { width: "var(--intro-s)", height: "var(--intro-s)" })} />
        <div style={mark("images/logo/asla-lsu-wordmark.png", purple ? INTRO_PURPLE : "var(--color-ink)", { width: "calc(var(--intro-s) * 1.85)", height: "calc(var(--intro-s) * 0.786)" })} />
      </div>
      <button type="button" onClick={(e) => { e.stopPropagation(); setPhase(4); setTimeout(() => setDone(true), 450); }}
        style={{ position: "absolute", right: "var(--space-5)", bottom: "var(--space-5)", background: "none", border: "none", cursor: "pointer",
          fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)" }}>Skip intro</button>
    </div>
  );
}

Object.assign(window, { IntroSplash });
