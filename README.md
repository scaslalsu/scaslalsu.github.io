# LSU ASLA Student Chapter website

A plain static site: no build step, no server. GitHub Pages (or any free static host) serves these files as they are.

## What's where

| Path | What it is | Edit it? |
|---|---|---|
| `data/config.js` | Site settings: links to the student and events Google Sheets | **Yes**, the one file officers change |
| `data/eventData.js` | Sample events and the code that reads the events Sheet | Rarely |
| `data/studentData.js` | Sample students, officer details, and the code that reads the Sheet | Rarely |
| `js/AboutScreen.jsx` | About page: officer names, roles and photos | Each year, when officers change |
| `js/HomeScreen.jsx` | Home page photos and slideshow | When photos change |
| `js/ContactScreen.jsx`, `js/StudentScreens.jsx`, others | Page layouts | Only to change the design |
| `js/design-system.js`, `index.html` | Colors, type, shared components from Claude Design | Avoid; change these in Claude Design |
| `images/` | Photos (`images/officers/` for officer headshots) | Add or swap files |
| `js/lib/` | React and Babel libraries | Never |

## Logo and intro animation

Logo files are in `images/logo/` (icon, full lockup in color and black and white, and the wordmark).
The home page opens with a short logo animation once per visit. Visitors can click or press any key to skip it,
and it never plays for people whose device asks for reduced motion. Set `SHOW_INTRO` to false in `data/config.js` to turn it off.

## Adding events (no code)

Events come from an **Events** Google Sheet owned by the chapter's Google account. They feed both the Calendar page
and the "Upcoming Events" list on the Home page (the next four events from today).

1. Make a Sheet with these columns in row 1: **Date, Title, Type, Time, Place, Description, Show**.
   `data/events-sheet-template.csv` is a starter you can import (File > Import).
2. One row per event. Date as `9/16/2026` (or `2026-09-16`). Type is one of Meeting, Workshop, Talk, Chapter,
   Volunteer, Deadline (anything else shows as Chapter). Type **No** in Show to hide an event without deleting it.
3. One-time setup: **File > Share > Publish to web**, choose the Events tab and **Comma-separated values (.csv)**,
   click Publish, and paste that link into `data/config.js` as `EVENTS_SHEET_CSV_URL`.
4. Edits show up within about 5 minutes. No redeploy needed. Until the link is set, the site shows the sample
   events in `data/eventData.js`.

### LSU academic dates

The Calendar also shows LSU's academic calendar (classes begin, holidays, drop dates, finals) under the **LSU** filter.
They are not shown in the Home page list. LSU has no live feed, so each summer copy the new year's dates from the
[LSU Registrar](https://lsu.edu/registrar/academics/academic-calendars/index.php) into `data/lsuCalendar.js`.
Set `SHOW_LSU_DATES` to false in `data/config.js` to hide them.

## Adding students (no code)

Students are listed from a Google Sheet owned by the chapter's Google account.

1. Students fill out the chapter's Google Form. Its questions must use these titles so the site can read them:
   Full name, Pronouns, Class year, Program, Email address, LinkedIn URL, Portfolio link, Headshot, Short bio,
   and for each project (1 to 6): Project 1 title, Project 1 studio, Project 1 year, Project 1 image.
   `data/student-sheet-template.csv` has the full header row.
2. In the responses Sheet, add a column at the end named **Approved**. An officer types **Yes** to publish a student.
   Anyone without Yes stays hidden. Delete the Yes (or the row) to take someone down.
3. Images: use a link to an image file. Google Drive links work if the file is shared as "Anyone with the link can view".
   Paths to images in this repository also work, for example `images/students/jane-doe-1.jpg`.
4. Changes show up on the site within about 5 minutes of editing the Sheet (Google's publish delay). No redeploy needed.

### One-time Sheet setup

In the responses Sheet: **File > Share > Publish to web**, choose the responses tab and **Comma-separated values (.csv)**,
click Publish, and paste that link into `data/config.js` as `STUDENT_SHEET_CSV_URL`.
Until that link is set, the Students page shows the officers and the Work page shows sample projects.

Note: everything in the published Sheet is public, including unapproved rows, to anyone who finds the link.
Keep sensitive questions out of the form.

## Editing a file

On GitHub, open the file, click the pencil icon, make the change, and click **Commit changes**.
The live site updates a minute or two later. Every change is saved in the history, so mistakes can be undone.

## Previewing on your own computer (optional)

Open this folder in VS Code and use the **Live Server** extension, or run `python3 -m http.server` in the folder
and visit http://localhost:8000. Opening `index.html` by double-clicking will not load the pages.

## Handoff checklist (each spring)

- [ ] Add the new web lead as an owner of the chapter's GitHub organization
- [ ] Share the chapter Google account (Form + Sheet) with the new officers
- [ ] Update officers on the About page and their photos in `images/officers/`
- [ ] Confirm who holds the domain login and when it renews
