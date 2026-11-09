// One object per spreadsheet row. Column names match the sheet headers.
// year_level: 3, 4 or 5 (post-gateway students only). pN_title / pN_studio / pN_year: up to 6 projects.
// headshot: image URL, "placeholder" for a sample box, or blank for initials.
// Sample project rows used by the Work gallery until real submissions arrive.
window.SAMPLE_WORK_ROWS = [
{name:"Luka Hernandez",pronouns:"he/him",year_level:"4",program:"BLA",email:"student1@example.edu",linkedin:"https://linkedin.com/",portfolio:"https://example.com/",headshot:"placeholder",
p1_title:"St. Claude Ave corridor",p1_studio:"LA 4001",p1_year:"2026",p2_title:"Bayou St. John edge",p2_studio:"LA 3002",p2_year:"2025",p3_title:"Campus lakes planting plan",p3_studio:"LA 2001",p3_year:"2025",p4_title:"Lafitte Greenway extension",p4_studio:"LA 4001",p4_year:"2026",p5_title:"Marsh edge field study",p5_studio:"LA 3002",p5_year:"2025",p6_title:"Tree canopy survey",p6_studio:"LA 2001",p6_year:"2025"},
{name:"Avery Thibodeaux",pronouns:"she/her",year_level:"3",program:"BLA",email:"student2@example.edu",linkedin:"",portfolio:"https://example.com/",headshot:"",
p1_title:"Gentilly rain gardens",p1_studio:"LA 2001",p1_year:"2026",p2_title:"Schoolyard commons",p2_studio:"LA 2001",p2_year:"2025",p3_title:"Neighborhood bioswale",p3_studio:"LA 3002",p3_year:"2026",p4_title:"Front-yard retention study",p4_studio:"LA 2001",p4_year:"2026"},
{name:"Jordan Nguyen",pronouns:"they/them",year_level:"5",program:"MLA",email:"student3@example.edu",linkedin:"https://linkedin.com/",portfolio:"",headshot:"placeholder",
p1_title:"Atchafalaya basin field station",p1_studio:"LA 7003",p1_year:"2026",p2_title:"Sediment diversion atlas",p2_studio:"LA 7003",p2_year:"2025",p3_title:"Ridge restoration",p3_studio:"LA 4001",p3_year:"2025"},
{name:"Maria-Valentina Castellanos-Fontenot de la Cruz",pronouns:"",year_level:"5",program:"MLA",email:"student4@example.edu",linkedin:"https://linkedin.com/",portfolio:"https://example.com/",headshot:"placeholder",
p1_title:"River Road plantation landscapes",p1_studio:"LA 7003",p1_year:"2025",p2_title:"Cemetery garden district",p2_studio:"LA 4001",p2_year:"2026",p3_title:"Levee-top promenade",p3_studio:"LA 7003",p3_year:"2026",p4_title:"Live oak allée study",p4_studio:"LA 3002",p4_year:"2025",p5_title:"Courtyard planting palette",p5_studio:"LA 3002",p5_year:"2025"},
{name:"Sam Broussard",pronouns:"he/him",year_level:"3",program:"BLA",email:"student5@example.edu",linkedin:"",portfolio:"",headshot:"placeholder"},
{name:"Priya Raman",pronouns:"she/her",year_level:"4",program:"MLA",email:"student6@example.edu",linkedin:"https://linkedin.com/",portfolio:"https://example.com/",headshot:"",
p1_title:"Mid-City street trees",p1_studio:"LA 4001",p1_year:"2026",p2_title:"Pocket park network",p2_studio:"LA 3002",p2_year:"2026",p3_title:"Parking lot retrofit",p3_studio:"LA 2001",p3_year:"2025"}
];
const ORD={"3":"3rd","4":"4th","5":"5th"};
const slugify = (n) => n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const normalize = (r) => {
  const parts = r.name.split(/\s+/);
  const initials = (parts[0][0] + (parts.length > 1 ? parts[parts.length-1][0] : "")).toUpperCase();
  const projects = [];
  for (let i=1;i<=6;i++) if (r["p"+i+"_title"]) projects.push({ title:r["p"+i+"_title"], studio:r["p"+i+"_studio"], year:r["p"+i+"_year"], image:r["p"+i+"_image"]||"" });
  return { ...r, slug:slugify(r.name), initials, projects, bio:r.bio||"", year:r.year_level ? ORD[r.year_level]+" year" : "" };
};
// Directory currently lists the chapter officers (About page).
// Fill in each officer below. year_level: "3", "4" or "5". program: "BLA" or "MLA".
window.OFFICER_DETAILS = {
  "Isa Periban":         { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Clara Flynn":         { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Ceci Lopez":          { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Carlisle Quackenbos": { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Logan Barez":         { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Marina Daniels":      { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Cole Snyder":         { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Luka Hernandez":      { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" },
  "Kaleb Syndor":        { year_level:"", program:"", pronouns:"", email:"", linkedin:"", portfolio:"", bio:"" }
};
window.buildStudents = () => (window.OFFICERS||[]).map(o => ({ name:o.name, role:o.role, headshot:o.src, ...(window.OFFICER_DETAILS[o.name]||{}) }))
  .filter(r => !r.year_level || +r.year_level >= 3).map(normalize);
window.buildSampleWork = () => window.SAMPLE_WORK_ROWS.map(normalize);

// ── Google Sheet loader ─────────────────────────────────────
// Reads the published Sheet (see data/config.js) and turns each approved row
// into a student. Column headers can be the friendly Google Form question titles
// ("Full name", "Class year", "Project 1 title", "Project 1 image", ...) or the
// short keys used above (name, year_level, p1_title, p1_image, ...).
const HEADER_ALIASES = {
  approved: "approved", full_name: "name", name: "name", pronouns: "pronouns",
  class_year: "year_level", year: "year_level", year_level: "year_level", program: "program",
  email: "email", email_address: "email", linkedin: "linkedin", linkedin_url: "linkedin",
  portfolio: "portfolio", portfolio_url: "portfolio", portfolio_link: "portfolio",
  headshot: "headshot", photo: "headshot", short_bio: "bio", bio: "bio",
};
const headerKey = (h) => {
  const k = h.toLowerCase().replace(/\(.*?\)/g, "").trim().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
  const m = k.match(/^(?:project_?|p)(\d)_(title|studio|year|image)$/);
  if (m) return "p" + m[1] + "_" + m[2];
  return HEADER_ALIASES[k] || k;
};
// Small CSV parser (handles quoted fields with commas, quotes and line breaks).
const parseCSV = (text) => {
  const rows = []; let row = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && text[i + 1] === "\n") i++; row.push(f); rows.push(row); row = []; f = ""; }
    else f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
};
// Google Drive share links don't display as images; convert them to Drive's image link.
const driveImage = (u) => {
  if (!u) return "";
  const m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
  return m ? "https://drive.google.com/thumbnail?id=" + m[1] + "&sz=w1600" : u.trim();
};
const sheetRow = (headers, cells) => {
  const r = {};
  headers.forEach((h, i) => { r[headerKey(h)] = (cells[i] || "").trim(); });
  r.year_level = ((r.year_level || "").match(/[345]/) || [""])[0];
  r.program = /mla/i.test(r.program || "") ? "MLA" : /bla/i.test(r.program || "") ? "BLA" : (r.program || "");
  r.headshot = driveImage(r.headshot);
  for (let i = 1; i <= 6; i++) if (r["p" + i + "_image"]) r["p" + i + "_image"] = driveImage(r["p" + i + "_image"]);
  return r;
};
window.parseCSV = parseCSV;
let rosterPromise = null;
window.loadRoster = () => rosterPromise || (rosterPromise = (async () => {
  const url = window.STUDENT_SHEET_CSV_URL;
  if (!url) return { students: window.buildStudents(), work: window.buildSampleWork(), sample: true };
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error("Sheet returned " + res.status);
    const [headers, ...rows] = parseCSV(await res.text());
    const people = rows.map(c => sheetRow(headers, c))
      .filter(r => r.name && /^(y|yes|true|x|approved)$/i.test(r.approved || ""))
      .map(normalize)
      .sort((a, b) => a.name.localeCompare(b.name));
    return { students: people, work: people, sample: false };
  } catch (err) {
    console.error("Could not load the student Sheet:", err);
    return { students: [], work: [], sample: false, error: true };
  }
})());
