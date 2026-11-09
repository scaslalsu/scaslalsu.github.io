const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// Local calendar: same structure and trim as the design system's CalendarMonth,
// plus cell hover and a click-to-expand detail card for a day's events.
function EventCalendar({ month, year, startDay, daysInMonth, today, events = {}, onPrev, onNext, onToday }) {
  const [open, setOpen] = React.useState(null);
  const [hover, setHover] = React.useState(null);
  React.useEffect(() => { setOpen(null); }, [month, year]);

  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const navBtn = { background: "none", border: "none", cursor: "pointer", color: "var(--text-quiet)", padding: 0 };
  return (
    <div>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--space-5)", marginBottom: "var(--space-4)" }}>
        <h2 style={{ fontSize: "var(--text-2xl)", fontWeight: 700, letterSpacing: "var(--text-2xl-ls)" }}>{month} {year}</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}>
          <button onClick={onPrev} aria-label="Previous month" style={navBtn}>‹</button>
          <button onClick={onToday} style={{ background: "none", border: "none", cursor: "pointer", padding: 0, fontSize: "var(--text-sm)", fontWeight: 500, letterSpacing: "var(--text-sm-ls)", textTransform: "uppercase", textDecoration: "underline", textUnderlineOffset: "4px" }}>Today</button>
          <button onClick={onNext} aria-label="Next month" style={navBtn}>›</button>
        </div>
      </div>
      <div style={{ borderTop: "var(--rule-hair) solid var(--line-hair)" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)" }}>
          {DAYS.map((d) => (
            <div key={d} style={{ padding: "var(--space-3)", borderLeft: "var(--rule-hair) solid var(--line-hair)", fontSize: "var(--text-xs)", fontWeight: 500, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)" }}>{d}</div>
          ))}
        </div>
        <div style={{ borderTop: "var(--rule-thick) solid var(--line-rule)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
          {weeks.map((week, wi) => {
            const openInWeek = week.some((d) => d !== null && d === open);
            return (
              <div key={wi}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", borderBottom: wi === weeks.length - 1 && !openInWeek ? "none" : "var(--rule-hair) solid var(--line-hair)" }}>
                  {week.map((d, di) => {
                    const dayEvents = (d && events[d]) || [];
                    const isOpen = d !== null && d === open;
                    const isHover = d !== null && d === hover;
                    const clickable = dayEvents.length > 0;
                    return (
                      <div key={di}
                        onMouseEnter={() => d !== null && setHover(d)}
                        onMouseLeave={() => setHover(null)}
                        onClick={() => clickable && setOpen(isOpen ? null : d)}
                        aria-expanded={clickable ? isOpen : undefined}
                        style={{ minHeight: 92, padding: "var(--space-2) var(--space-3)", borderLeft: di === 0 ? "none" : "var(--rule-hair) solid var(--line-hair)", cursor: clickable ? "pointer" : "default", background: d === null ? "var(--surface-sunken)" : isOpen ? "var(--surface-raised)" : isHover ? "var(--surface-raised)" : "transparent", boxShadow: isOpen ? "inset 0 -2px 0 var(--accent-trim)" : "none", transition: "background 120ms ease-out" }}>
                        {d !== null && (
                          d === today ? (
                            <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 22, height: 22, borderRadius: "50%", background: "var(--color-ink)", color: "var(--color-surface)", fontSize: "var(--text-sm)", fontWeight: 700, letterSpacing: 0 }}>{d}</span>
                          ) : (
                            <span style={{ fontSize: "var(--text-base)", color: isHover || isOpen ? "var(--text-primary)" : "var(--text-secondary)", fontVariantNumeric: "tabular-nums" }}>{d}</span>
                          )
                        )}
                        {dayEvents.map((e) => (
                          <div key={e.title} style={{ display: "flex", alignItems: "center", gap: "var(--space-2)", marginTop: "var(--space-2)" }}>
                            <span aria-hidden="true" style={{ width: 2, alignSelf: "stretch", minHeight: 12, background: isHover || isOpen ? "var(--accent-trim-hover)" : "var(--accent-trim)" }} />
                            <span style={{ fontSize: "var(--text-base)", fontWeight: isOpen ? 700 : 400 }}>{e.tag}</span>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
                {openInWeek && (
                  <div style={{ background: "var(--surface-raised)", borderBottom: wi === weeks.length - 1 ? "none" : "var(--rule-hair) solid var(--line-hair)", padding: "var(--space-5) var(--space-5) var(--space-5)" }}>
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: "var(--space-5)", marginBottom: "var(--space-4)" }}>
                      <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-quiet)" }}>{month} {open}, {year}</div>
                      <button onClick={() => setOpen(null)} style={{ background: "none", border: 0, cursor: "pointer", padding: 0, fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-secondary)" }}>Close</button>
                    </div>
                    <div style={{ display: "grid", gap: "var(--space-5)" }}>
                      {(events[open] || []).map((e) => (
                        <div key={e.title} style={{ display: "grid", gridTemplateColumns: "minmax(0,1.2fr) minmax(0,2fr)", gap: "var(--space-6)", borderTop: "var(--rule-thick) solid var(--line-rule)", paddingTop: "var(--space-4)" }}>
                          <div>
                            <div style={{ fontSize: "var(--text-md)", fontWeight: 500 }}>{e.title}</div>
                            <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)", marginTop: "var(--space-2)" }}>{e.time}</div>
                            <div style={{ fontSize: "var(--text-base)", color: "var(--text-secondary)" }}>{e.place}</div>
                          </div>
                          <div>
                            <div style={{ fontSize: "var(--text-xs)", fontWeight: 700, letterSpacing: "var(--text-xs-ls)", textTransform: "uppercase", color: "var(--text-quiet)" }}>{e.tag}</div>
                            <p style={{ fontSize: "var(--text-base)", maxWidth: "62ch", marginTop: "var(--space-2)" }}>{e.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { EventCalendar });
