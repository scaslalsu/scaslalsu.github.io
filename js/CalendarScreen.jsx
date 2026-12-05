const { PageHead, FilterRow, EventTable, SectionHead } = window.LSUASLA_SITE;

function CalendarScreen() {
  const data = window.useEvents();
  const MONTHS = React.useMemo(() => window.buildMonths(data ? data.events : []), [data]);
  const current = Math.max(0, MONTHS.findIndex((x) => x.today));
  const [pick, setI] = React.useState(null);
  const i = pick === null ? current : pick;
  const [filter, setFilter] = React.useState("All");
  const m = MONTHS[i];
  const events = filter === "All" ? m.events : Object.fromEntries(Object.entries(m.events).map(([d, list]) => [d, list.filter((e) => e.tag === filter)]).filter(([, list]) => list.length));
  const rows = Object.entries(events).flatMap(([d, list]) => list.map((e) => ({ date: window.eventDateLabel(e), title: e.title, tag: e.tag })));
  return (
    <main id="content">
      <div className="band-purple" style={{ padding: "0 var(--space-5) var(--space-6)", borderBottom: "var(--rule-thick) solid var(--line-rule)" }}>
        <div style={{ maxWidth: "var(--page-max)", margin: "0 auto" }}>
          <PageHead title="Calendar" />
          <p style={{ fontSize: "var(--text-md)", maxWidth: "62ch", marginTop: "var(--space-3)" }}>Chapter meetings, workshops, field trips and volunteer days. Most events are on Wednesday afternoons, every other week.</p>
        </div>
      </div>
      <div style={{ maxWidth: "var(--page-max)", margin: "0 auto", padding: "var(--space-7) var(--space-5) 0" }}>
      <EventCalendar {...m} events={events}
        onPrev={() => setI(Math.max(0, i - 1))}
        onNext={() => setI(Math.min(MONTHS.length - 1, i + 1))}
        onToday={() => setI(current)} />
      <div style={{ padding: "var(--space-7) 0 0" }}>
        <SectionHead label="Upcoming" />
        {data && data.error ? <p style={{ padding: "var(--space-5) 0" }}>The events list could not be loaded. Please try again later.</p>
          : rows.length ? <EventTable rows={rows} /> : <p style={{ padding: "var(--space-5) 0" }}>{data ? "No events posted for this month yet." : "Loading events…"}</p>}
        <Disclaimer />
      </div>
      </div>
    </main>
  );
}

Object.assign(window, { CalendarScreen });
