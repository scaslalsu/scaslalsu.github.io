// Chapter events. Loaded from the Events Google Sheet when
// EVENTS_SHEET_CSV_URL is set in data/config.js; otherwise the samples below.
window.SAMPLE_EVENTS = [
  ["2026-11-04", "General Body Meeting and Portfolio Review", "Meeting", "", "", ""],
  ["2026-11-11", "Firm Crawl (Tentative)", "Chapter", "", "", ""],
  ["2026-11-18", "Firm Crawl (Tentative)", "Chapter", "", "", ""],
  ["2026-11-19", "ASLA x NAMLA Potluck", "Chapter", "", "", ""],
  ["2026-11-20", "Ice Cream Social (Tentative)", "Chapter", "", "", ""],
  ["2026-12-04", "Holiday Banquet", "Chapter", "6:30 PM", "", ""],
];

const MONTH_NAMES = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const TYPES = ["Meeting", "Workshop", "Talk", "Chapter", "Volunteer", "Deadline", "LSU"];

// Accepts 2026-09-16, 9/16/2026, 9/16/26 and Sheets date-times like 9/16/2026 17:30:00.
const parseDate = (v) => {
  v = (v || "").trim(); let m;
  if ((m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) return new Date(+m[1], m[2] - 1, +m[3]);
  if ((m = v.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/))) return new Date(m[3].length === 2 ? 2000 + +m[3] : +m[3], m[1] - 1, +m[2]);
  return null;
};
const makeEvent = ([date, title, tag, time, place, description]) => {
  const d = parseDate(date);
  if (!d || !title) return null;
  tag = TYPES.find(t => t.toLowerCase() === (tag || "").trim().toLowerCase()) || "Chapter";
  return { d, title: title.trim(), tag, time: (time || "").trim(), place: (place || "").trim(), description: (description || "").trim() };
};
const pad = (n) => String(n).padStart(2, "0");
window.eventDateLabel = (e) => pad(e.d.getMonth() + 1) + "." + pad(e.d.getDate());

// LSU academic dates (data/lsuCalendar.js), one entry per day of a multi-day range.
const lsuEvents = () => {
  if (!window.SHOW_LSU_DATES) return [];
  const out = [];
  (window.LSU_ACADEMIC || []).forEach(([start, end, title]) => {
    const a = parseDate(start), b = parseDate(end) || a;
    if (!a) return;
    const range = b > a ? " (" + MONTH_NAMES[a.getMonth()].slice(0, 3) + " " + a.getDate() + " – " + MONTH_NAMES[b.getMonth()].slice(0, 3) + " " + b.getDate() + ")" : "";
    for (const d = new Date(a); d <= b; d.setDate(d.getDate() + 1))
      out.push({ d: new Date(d), title, tag: "LSU", time: "", place: "LSU", description: "LSU academic calendar" + range + "." });
  });
  return out;
};

let eventsPromise = null;
window.loadEvents = () => eventsPromise || (eventsPromise = (async () => {
  const url = window.EVENTS_SHEET_CSV_URL;
  let rows = window.SAMPLE_EVENTS, sample = true;
  if (url) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error("Sheet returned " + res.status);
      const [headers, ...body] = window.parseCSV(await res.text());
      const col = (name) => headers.findIndex(h => h.trim().toLowerCase() === name);
      const idx = ["date", "title", "type", "time", "place", "description"].map(col);
      const show = col("show");
      rows = body.filter(c => show < 0 || !/^(n|no|false|hide)$/i.test((c[show] || "").trim()))
        .map(c => idx.map(i => (i < 0 ? "" : c[i] || "")));
      sample = false;
    } catch (err) {
      console.error("Could not load the events Sheet:", err);
      return { events: lsuEvents().sort((a, b) => a.d - b.d), sample: false, error: true };
    }
  }
  const events = rows.map(makeEvent).filter(Boolean).concat(lsuEvents()).sort((a, b) => a.d - b.d);
  return { events, sample };
})());

// Upcoming events from today on (Home page list).
window.upcomingEvents = (events, n) => {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return events.filter(e => e.d >= t && e.tag !== "LSU").slice(0, n);
};

// One entry per month, from the first event's month through the later of the
// last event's month and the current month.
window.buildMonths = (events) => {
  const now = new Date();
  const first = events.length ? events[0].d : now;
  const last = events.length && events[events.length - 1].d > now ? events[events.length - 1].d : now;
  const months = [];
  for (let y = first.getFullYear(), mo = first.getMonth(); y < last.getFullYear() || (y === last.getFullYear() && mo <= last.getMonth()); mo === 11 ? (y++, mo = 0) : mo++) {
    const list = {};
    events.filter(e => e.d.getFullYear() === y && e.d.getMonth() === mo).forEach(e => { (list[e.d.getDate()] = list[e.d.getDate()] || []).push(e); });
    months.push({
      month: MONTH_NAMES[mo], year: y, monthNum: mo + 1,
      startDay: new Date(y, mo, 1).getDay(), daysInMonth: new Date(y, mo + 1, 0).getDate(),
      today: now.getFullYear() === y && now.getMonth() === mo ? now.getDate() : undefined,
      events: list,
    });
  }
  return months;
};

window.useEvents = () => {
  const [state, setState] = React.useState(null);
  React.useEffect(() => { window.loadEvents().then(setState); }, []);
  return state;
};
