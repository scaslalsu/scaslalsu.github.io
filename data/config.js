// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS: the only file most officers ever need to edit.
// ─────────────────────────────────────────────────────────────
//
// STUDENT_SHEET_CSV_URL
//   The Google Sheet that holds student profiles, published as CSV.
//   In the Sheet: File > Share > Publish to web > pick the responses tab >
//   "Comma-separated values (.csv)" > Publish, then paste the link below.
//   Leave it as "" to show the sample/officer data instead.
//   Only rows whose "Approved" column says Yes appear on the site.
window.STUDENT_SHEET_CSV_URL = "";

// SHOW_STUDENTS
//   true  = show the Students and Work pages in the menu.
//   false = hide them (use while the student directory is still being filled in).
window.SHOW_STUDENTS = false;

// EVENTS_SHEET_CSV_URL
//   The Google Sheet that holds chapter events, published as CSV.
//   Columns: Date, Title, Type, Time, Place, Description, Show
//   Date can be 9/16/2026 or 2026-09-16. Type is one of:
//   Meeting, Workshop, Talk, Chapter, Volunteer, Deadline.
//   Put "No" in Show to hide an event without deleting it.
//   Publish the Events tab the same way as the student Sheet and paste the link.
//   Leave it as "" to show the sample events in data/eventData.js.
window.EVENTS_SHEET_CSV_URL = "";

// SHOW_LSU_DATES
//   true  = show LSU academic calendar dates (holidays, finals, drop dates) on the Calendar page.
//   The dates live in data/lsuCalendar.js; update them each summer.
window.SHOW_LSU_DATES = true;

// MERCH_URL
//   Link to the chapter's own merch store (must be a chapter-owned store, not another organization or the college).
//   Leave it as "" to hide the Merch section on the About page.
window.MERCH_URL = "";

// SHOW_INTRO
//   true  = play the logo animation the first time someone opens the home page (once per visit).
//   false = skip it.
window.SHOW_INTRO = true;
