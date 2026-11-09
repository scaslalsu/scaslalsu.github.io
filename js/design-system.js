/* @ds-bundle: {"format":4,"namespace":"LSUASLA_SITE","components":[{"name":"CalendarMonth","sourcePath":"components/calendar/CalendarMonth.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"MediaPlaceholder","sourcePath":"components/core/MediaPlaceholder.jsx"},{"name":"PageHead","sourcePath":"components/core/PageHead.jsx"},{"name":"SectionHead","sourcePath":"components/core/SectionHead.jsx"},{"name":"CheckboxRow","sourcePath":"components/data/CheckboxRow.jsx"},{"name":"EventTable","sourcePath":"components/data/EventTable.jsx"},{"name":"IndexRow","sourcePath":"components/data/IndexRow.jsx"},{"name":"TableRow","sourcePath":"components/data/TableRow.jsx"},{"name":"MapLegend","sourcePath":"components/map/MapLegend.jsx"},{"name":"MapMarker","sourcePath":"components/map/MapMarker.jsx"},{"name":"FilterRow","sourcePath":"components/navigation/FilterRow.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"}],"sourceHashes":{"components/calendar/CalendarMonth.jsx":"e85ce8ec18a8","components/core/Eyebrow.jsx":"262187c09a42","components/core/MediaPlaceholder.jsx":"ee41aba678d0","components/core/PageHead.jsx":"1f75faa2a85f","components/core/SectionHead.jsx":"c50c2874d03f","components/data/CheckboxRow.jsx":"57b811780cea","components/data/EventTable.jsx":"d18111cbd66b","components/data/IndexRow.jsx":"d4032964bdc2","components/data/TableRow.jsx":"b6c559794602","components/map/MapLegend.jsx":"e923bba28c91","components/map/MapMarker.jsx":"0fa8d4aaf92e","components/navigation/FilterRow.jsx":"b22668ae9147","components/navigation/SiteFooter.jsx":"19dc8a640310","components/navigation/SiteHeader.jsx":"0f386a350580","ui_kits/website/AboutScreen.jsx":"9c82585b3646","ui_kits/website/CalendarScreen.jsx":"921a1126fe5a","ui_kits/website/HomeScreen.jsx":"aab99933176b","ui_kits/website/MapScreen.jsx":"ea496b5fca18"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LSUASLA_SITE = window.LSUASLA_SITE || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/calendar/CalendarMonth.jsx
try { (() => {
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function CalendarMonth({
  month = "September",
  year = 2026,
  startDay = 2,
  daysInMonth = 30,
  today,
  events = {},
  onPrev,
  onNext,
  onToday
}) {
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "var(--space-5)",
      marginBottom: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      fontSize: "var(--text-2xl)",
      fontWeight: 700,
      letterSpacing: "var(--text-2xl-ls)"
    }
  }, month, " ", year), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onPrev,
    "aria-label": "Previous month",
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--text-quiet)",
      padding: 0
    }
  }, "\u2039"), /*#__PURE__*/React.createElement("button", {
    onClick: onToday,
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      padding: 0,
      fontSize: "var(--text-sm)",
      fontWeight: 500,
      letterSpacing: "var(--text-sm-ls)",
      textTransform: "uppercase",
      textDecoration: "underline",
      textUnderlineOffset: "4px"
    }
  }, "Today"), /*#__PURE__*/React.createElement("button", {
    onClick: onNext,
    "aria-label": "Next month",
    style: {
      background: "none",
      border: "none",
      cursor: "pointer",
      color: "var(--text-quiet)",
      padding: 0
    }
  }, "\u203A"))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)"
    }
  }, DAYS.map(d => /*#__PURE__*/React.createElement("div", {
    key: d,
    style: {
      padding: "var(--space-3) var(--space-3)",
      borderLeft: "var(--rule-hair) solid var(--line-hair)",
      fontSize: "var(--text-xs)",
      fontWeight: 500,
      letterSpacing: "var(--text-xs-ls)",
      textTransform: "uppercase",
      color: "var(--text-secondary)"
    }
  }, d))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-thick) solid var(--line-rule)",
      borderBottom: "var(--rule-thick) solid var(--line-rule)"
    }
  }, weeks.map((week, wi) => /*#__PURE__*/React.createElement("div", {
    key: wi,
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(7,1fr)",
      borderBottom: wi === weeks.length - 1 ? "none" : "var(--rule-hair) solid var(--line-hair)"
    }
  }, week.map((d, di) => /*#__PURE__*/React.createElement("div", {
    key: di,
    style: {
      minHeight: 92,
      padding: "var(--space-2) var(--space-3)",
      borderLeft: di === 0 ? "none" : "var(--rule-hair) solid var(--line-hair)",
      background: d === null ? "var(--surface-sunken)" : "transparent"
    }
  }, d !== null && (d === today ? /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      width: 22,
      height: 22,
      borderRadius: "50%",
      background: "var(--color-ink)",
      color: "var(--color-surface)",
      fontSize: "var(--text-sm)",
      fontWeight: 700,
      letterSpacing: 0
    }
  }, d) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)",
      fontVariantNumeric: "tabular-nums"
    }
  }, d)), (events[d] || []).map(e => /*#__PURE__*/React.createElement("div", {
    key: e,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-2)",
      marginTop: "var(--space-2)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 2,
      alignSelf: "stretch",
      minHeight: 12,
      background: "var(--accent-trim)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)"
    }
  }, e))))))))));
}
Object.assign(__ds_scope, { CalendarMonth });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/calendar/CalendarMonth.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  as: Tag = "div",
  color = "var(--text-quiet)"
}) {
  return /*#__PURE__*/React.createElement(Tag, {
    style: {
      fontSize: "var(--text-xs)",
      fontWeight: "var(--text-xs-weight)",
      letterSpacing: "var(--text-xs-ls)",
      textTransform: "uppercase",
      color
    }
  }, children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/MediaPlaceholder.jsx
try { (() => {
function MediaPlaceholder({
  label = "[ IMAGE ]",
  ratio = "16 / 9",
  height,
  note
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-sunken)",
      aspectRatio: height ? undefined : ratio,
      height,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      letterSpacing: "var(--text-sm-ls)",
      textTransform: "uppercase",
      color: "var(--text-quiet)"
    }
  }, label)), note && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-quiet)",
      marginTop: "var(--space-2)"
    }
  }, note));
}
Object.assign(__ds_scope, { MediaPlaceholder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/MediaPlaceholder.jsx", error: String((e && e.message) || e) }); }

// components/core/PageHead.jsx
try { (() => {
function PageHead({
  title,
  lede,
  meta = [],
  size = "display"
}) {
  const fs = size === "display" ? "var(--text-3xl)" : "var(--text-2xl)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "space-between",
      gap: "var(--space-6)",
      padding: "var(--space-6) 0 var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h1", {
    style: {
      fontSize: fs,
      fontWeight: 700,
      lineHeight: "var(--text-3xl-lh)",
      letterSpacing: "var(--text-3xl-ls)"
    }
  }, title), lede && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: "var(--text-md)",
      color: "var(--text-secondary)",
      marginTop: "var(--space-3)",
      maxWidth: "62ch"
    }
  }, lede)), meta.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      display: "grid",
      gap: "var(--space-1)"
    }
  }, meta.map(m => /*#__PURE__*/React.createElement("div", {
    key: m,
    style: {
      fontSize: "var(--text-md)",
      color: "var(--text-secondary)"
    }
  }, m))));
}
Object.assign(__ds_scope, { PageHead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/PageHead.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionHead.jsx
try { (() => {
function SectionHead({
  label,
  action,
  actionHref = "#"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      gap: "var(--space-5)",
      marginBottom: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, label), action && /*#__PURE__*/React.createElement("a", {
    href: actionHref,
    style: {
      fontSize: "var(--text-md)",
      fontWeight: 500
    }
  }, action));
}
Object.assign(__ds_scope, { SectionHead });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionHead.jsx", error: String((e && e.message) || e) }); }

// components/data/CheckboxRow.jsx
try { (() => {
function CheckboxRow({
  label,
  checked = false,
  onChange,
  dot
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      padding: "var(--space-2) 0",
      cursor: "pointer"
    }
  }, /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 14,
      height: 14,
      flex: "0 0 auto",
      border: "var(--rule-hair) solid var(--color-ink)",
      background: checked ? "var(--color-ink)" : "transparent"
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: checked,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: "absolute",
      opacity: 0,
      width: 1,
      height: 1
    }
  }), dot && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: dot === "outline" ? "transparent" : dot,
      border: dot === "outline" ? "var(--rule-hair) solid var(--color-ink-2)" : "none"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-md)",
      fontWeight: checked ? 700 : 400,
      color: checked ? "var(--text-primary)" : "var(--text-secondary)"
    }
  }, label));
}
Object.assign(__ds_scope, { CheckboxRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/CheckboxRow.jsx", error: String((e && e.message) || e) }); }

// components/data/IndexRow.jsx
try { (() => {
function IndexRow({
  number,
  title,
  description,
  count,
  action = "View",
  href = "#",
  pending = false
}) {
  const ink = pending ? "var(--text-quiet)" : "var(--text-primary)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "40px minmax(140px,auto) 1fr auto auto",
      gap: "var(--space-4)",
      alignItems: "baseline",
      padding: "var(--space-3) 0",
      borderBottom: "var(--rule-hair) solid var(--line-hair)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 700,
      letterSpacing: 0,
      color: "var(--text-quiet)",
      fontVariantNumeric: "tabular-nums"
    }
  }, number), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-md)",
      fontWeight: 500,
      color: ink
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)",
      borderBottom: "1px dashed var(--line-hair)",
      transform: "translateY(-2px)"
    }
  }, description), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-quiet)"
    }
  }, count), pending ? /*#__PURE__*/React.createElement("span", null) : /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      fontSize: "var(--text-base)"
    }
  }, action));
}
Object.assign(__ds_scope, { IndexRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/IndexRow.jsx", error: String((e && e.message) || e) }); }

// components/data/TableRow.jsx
try { (() => {
function TableRow({
  date,
  title,
  tag,
  href,
  last = false
}) {
  const Cell = href ? "a" : "div";
  return /*#__PURE__*/React.createElement(Cell, {
    href: href,
    style: {
      display: "grid",
      gridTemplateColumns: "88px 1fr 160px",
      gap: "var(--space-4)",
      alignItems: "baseline",
      padding: "var(--space-3) 0",
      borderBottom: last ? "none" : "var(--rule-hair) solid var(--line-hair)",
      textDecoration: "none",
      color: "var(--text-primary)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)",
      fontVariantNumeric: "tabular-nums"
    }
  }, date), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)"
    }
  }, tag));
}
Object.assign(__ds_scope, { TableRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/TableRow.jsx", error: String((e && e.message) || e) }); }

// components/data/EventTable.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function EventTable({
  rows = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-thick) solid var(--line-rule)",
      borderBottom: "var(--rule-thick) solid var(--line-rule)"
    }
  }, rows.map((r, i) => /*#__PURE__*/React.createElement(__ds_scope.TableRow, _extends({
    key: (r.date || "") + r.title
  }, r, {
    last: i === rows.length - 1
  }))));
}
Object.assign(__ds_scope, { EventTable });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/EventTable.jsx", error: String((e && e.message) || e) }); }

// components/map/MapMarker.jsx
try { (() => {
const FILLS = {
  student: "var(--marker-student)",
  internship: "var(--marker-internship)",
  job: "var(--marker-job)",
  firm: "outline"
};
function MapMarker({
  kind = "student",
  size = 8,
  label
}) {
  const fill = FILLS[kind] || kind;
  const dot = /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      display: "inline-block",
      verticalAlign: "top",
      width: size,
      height: size,
      borderRadius: "50%",
      flex: "0 0 auto",
      background: fill === "outline" ? "transparent" : fill,
      border: fill === "outline" ? "var(--rule-hair) solid var(--color-ink-2)" : "none"
    }
  });
  if (!label) return dot;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "var(--space-2)",
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)"
    }
  }, dot, label);
}
Object.assign(__ds_scope, { MapMarker });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/MapMarker.jsx", error: String((e && e.message) || e) }); }

// components/map/MapLegend.jsx
try { (() => {
const LEGEND = [{
  kind: "student",
  label: "Student"
}, {
  kind: "internship",
  label: "Internship"
}, {
  kind: "job",
  label: "Job"
}, {
  kind: "firm",
  label: "Firm"
}];
function MapLegend({
  layers = [],
  onToggle,
  summary
}) {
  return /*#__PURE__*/React.createElement("aside", {
    style: {
      display: "grid",
      gap: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, "Layers"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--space-2)"
    }
  }, layers.map(l => /*#__PURE__*/React.createElement(__ds_scope.CheckboxRow, {
    key: l.label,
    label: l.label,
    checked: l.checked,
    dot: l.kind === "firm" ? "outline" : `var(--marker-${l.kind})`,
    onChange: v => onToggle && onToggle(l.label, v)
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)",
      paddingTop: "var(--space-4)"
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Eyebrow, null, "Legend"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      gap: "var(--space-4)",
      marginTop: "var(--space-3)"
    }
  }, LEGEND.map(l => /*#__PURE__*/React.createElement(__ds_scope.MapMarker, {
    key: l.kind,
    kind: l.kind,
    label: l.label
  })))), summary && /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)",
      paddingTop: "var(--space-4)",
      fontSize: "var(--text-lg)",
      fontWeight: 500
    }
  }, summary));
}
Object.assign(__ds_scope, { MapLegend });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/map/MapLegend.jsx", error: String((e && e.message) || e) }); }

// components/navigation/FilterRow.jsx
try { (() => {
function FilterRow({
  items = [],
  active,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)",
      flexWrap: "wrap"
    }
  }, items.map((item, i) => {
    const label = typeof item === "string" ? item : item.label;
    const on = label === active;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: label
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        color: "var(--text-quiet)",
        fontSize: "var(--text-sm)"
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("button", {
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(label),
      style: {
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        fontSize: "var(--text-sm)",
        fontWeight: on ? 700 : 500,
        letterSpacing: "var(--text-sm-ls)",
        textTransform: "uppercase",
        color: on ? "var(--accent-active)" : "var(--text-primary)",
        textDecoration: on ? "underline" : "none",
        textDecorationColor: "var(--accent-active)",
        textUnderlineOffset: "4px"
      }
    }, label));
  }));
}
Object.assign(__ds_scope, { FilterRow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/FilterRow.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
function SiteFooter({
  org = "LSU College of Art & Design",
  address = "[ Address ], Baton Rouge, LA [ ZIP ]",
  copyright = "© 2026 Louisiana State University. All rights reserved.",
  links = []
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)",
      padding: "var(--space-5) var(--space-5) var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-base)",
      fontWeight: 500
    }
  }, org), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-base)",
      color: "var(--text-secondary)",
      marginTop: "var(--space-1)"
    }
  }, address), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      letterSpacing: 0,
      color: "var(--text-quiet)",
      marginTop: "var(--space-4)"
    }
  }, copyright)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-4)"
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l.label,
    href: l.href || "#",
    style: {
      fontSize: "var(--text-base)"
    }
  }, l.label)))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
function SiteHeader({
  title = "Robert Reich School of Landscape Architecture",
  subtitle = "LSU College of Art & Design",
  nav = [],
  active,
  skipLink = true,
  href = "#"
}) {
  return /*#__PURE__*/React.createElement("header", null, skipLink && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--color-ink)",
      padding: "var(--space-1) var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#content",
    style: {
      color: "var(--color-surface)",
      textDecoration: "none",
      fontSize: "var(--text-xs)",
      fontWeight: "var(--text-xs-weight)",
      letterSpacing: "var(--text-xs-ls)",
      textTransform: "uppercase"
    }
  }, "Skip to content")), /*#__PURE__*/React.createElement("div", {
    style: {
      borderBottom: "var(--rule-thick) solid var(--line-rule)",
      padding: "var(--space-5) var(--space-5) var(--space-3)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      gap: "var(--space-6)"
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: href,
    style: {
      textDecoration: "none",
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 700,
      letterSpacing: "var(--text-sm-ls)",
      textTransform: "uppercase",
      color: "var(--text-primary)"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-xs)",
      fontWeight: 500,
      letterSpacing: "var(--text-xs-ls)",
      textTransform: "uppercase",
      color: "var(--text-secondary)",
      marginTop: "var(--space-1)"
    }
  }, subtitle)), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "var(--space-3)"
    }
  }, nav.map((item, i) => {
    const on = item.label === active || item.active;
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: item.label
    }, i > 0 && /*#__PURE__*/React.createElement("span", {
      "aria-hidden": "true",
      style: {
        color: "var(--text-quiet)",
        fontSize: "var(--text-sm)"
      }
    }, "\xB7"), /*#__PURE__*/React.createElement("a", {
      href: item.href || "#",
      "aria-current": on ? "page" : undefined,
      style: {
        fontSize: "var(--text-sm)",
        fontWeight: on ? 700 : 500,
        letterSpacing: "var(--text-sm-ls)",
        textTransform: "uppercase",
        color: on ? "var(--accent-active)" : "var(--text-primary)",
        textDecoration: on ? "underline" : "none",
        textDecorationColor: "var(--accent-active)",
        textUnderlineOffset: "4px"
      }
    }, item.label));
  })))));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/AboutScreen.jsx
try { (() => {
const {
  PageHead,
  SectionHead,
  IndexRow,
  MediaPlaceholder
} = window.LSUASLA_SITE;

// The About page was not defined in the source wireframes. Structure only; copy is deliberately unwritten.
function AboutScreen() {
  return /*#__PURE__*/React.createElement("main", {
    id: "content",
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      padding: "0 var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(PageHead, {
    title: "About",
    lede: "[ Program description \u2014 not yet written ]",
    meta: ["BLA · MLA", "Baton Rouge, Louisiana"]
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "var(--space-6)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    label: "[ Image \u2014 Studio or Site Work, 4:3 ]",
    ratio: "4 / 3"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionHead, {
    label: "Contacts"
  }), /*#__PURE__*/React.createElement(IndexRow, {
    number: "01",
    title: "[ Role ]",
    description: "[ Name, email ]",
    pending: true
  }), /*#__PURE__*/React.createElement(IndexRow, {
    number: "02",
    title: "[ Role ]",
    description: "[ Name, email ]",
    pending: true
  }))), /*#__PURE__*/React.createElement(Disclaimer, null));
}
Object.assign(window, {
  AboutScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/AboutScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CalendarScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  PageHead,
  FilterRow,
  CalendarMonth,
  EventTable,
  SectionHead
} = window.LSUASLA_SITE;
const MONTHS = [{
  month: "September",
  year: 2026,
  startDay: 2,
  daysInMonth: 30,
  today: 15,
  events: {
    2: ["Pin-Up"],
    10: ["Lecture"],
    16: ["ASLA"],
    22: ["School"],
    28: ["Deadline"],
    30: ["Review"]
  }
}, {
  month: "October",
  year: 2026,
  startDay: 4,
  daysInMonth: 31,
  events: {
    7: ["Lecture"],
    14: ["Pin-Up"],
    21: ["ASLA"],
    29: ["Review"]
  }
}];
const UPCOMING = [{
  date: "09.02",
  title: "BLA Fourth Year Pin-Up",
  tag: "Pin-Up"
}, {
  date: "09.10",
  title: "Visiting Critic Lecture",
  tag: "Lecture"
}, {
  date: "09.16",
  title: "ASLA Louisiana Chapter Meeting",
  tag: "ASLA"
}, {
  date: "09.28",
  title: "Portfolio Submission Deadline",
  tag: "Deadline"
}, {
  date: "09.30",
  title: "MLA Mid-Term Review",
  tag: "Review"
}];
function CalendarScreen() {
  const [i, setI] = React.useState(0);
  const [filter, setFilter] = React.useState("All");
  const m = MONTHS[i];
  const events = filter === "All" ? m.events : Object.fromEntries(Object.entries(m.events).filter(([, v]) => v.includes(filter)));
  const rows = filter === "All" ? UPCOMING : UPCOMING.filter(r => r.tag === filter);
  return /*#__PURE__*/React.createElement("main", {
    id: "content",
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      padding: "0 var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(PageHead, {
    title: "Calendar",
    lede: "Pin-ups, reviews, lectures, deadlines, and chapter meetings"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(FilterRow, {
    items: ["All", "Pin-Up", "Review", "Lecture", "ASLA", "Deadline", "School"],
    active: filter,
    onChange: setFilter
  })), /*#__PURE__*/React.createElement(CalendarMonth, _extends({}, m, {
    events: events,
    onPrev: () => setI(n => Math.max(0, n - 1)),
    onNext: () => setI(n => Math.min(MONTHS.length - 1, n + 1)),
    onToday: () => setI(0)
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "var(--space-7) 0 0"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: "Upcoming"
  }), /*#__PURE__*/React.createElement(EventTable, {
    rows: rows
  }), /*#__PURE__*/React.createElement(Disclaimer, null)));
}
Object.assign(window, {
  CalendarScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CalendarScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/HomeScreen.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const {
  MediaPlaceholder,
  SectionHead,
  PageHead,
  FilterRow,
  CalendarMonth,
  IndexRow
} = window.LSUASLA_SITE;
const EVENTS = {
  2: ["Pin-Up"],
  10: ["Lecture"],
  16: ["ASLA"],
  22: ["School"],
  28: ["Deadline"],
  30: ["Review"]
};
const RESOURCES = [{
  number: "01",
  title: "Reading List",
  description: "Books, essays, seminar texts, with links out",
  count: "42 items"
}, {
  number: "02",
  title: "Plant Catalog",
  description: "Species index, by region and condition",
  count: "310 items"
}, {
  number: "03",
  title: "Materials Index",
  description: "Samples, specs, suppliers",
  count: "86 items"
}, {
  number: "04",
  title: "Printing & Output",
  description: "Plotter sizes, stock, lab hours, costs",
  count: "12 items"
}, {
  number: "05",
  title: "Where Things Live",
  description: "Directory of physical resources — room, shelf, who holds the key",
  count: "24 items"
}, {
  number: "06",
  title: "[ Needs real name + scope ]",
  pending: true
}];
function Disclaimer() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontSize: "var(--text-base)",
      color: "var(--text-quiet)",
      padding: "var(--space-6) 0"
    }
  }, "Representative placeholder data \u2014 not real. Replace before any public use.");
}
function HomeScreen({
  onNavigate
}) {
  const [filter, setFilter] = React.useState("All");
  return /*#__PURE__*/React.createElement("main", {
    id: "content"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      padding: "var(--space-5) var(--space-5) 0"
    }
  }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
    label: "[ Video \u2014 Studio Review, Fall Term, 16:9 ]"
  }), /*#__PURE__*/React.createElement(PageHead, {
    title: "Landscape Architecture",
    meta: ["BLA · MLA", "Baton Rouge, Louisiana"]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)",
      padding: "var(--space-6) var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: "Calendar",
    action: "Full Calendar \u2192",
    actionHref: "#"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(FilterRow, {
    items: ["All", "Pin-Up", "Review", "Lecture", "ASLA", "Deadline", "School"],
    active: filter,
    onChange: setFilter
  })), /*#__PURE__*/React.createElement(CalendarMonth, {
    month: "September",
    year: 2026,
    startDay: 2,
    daysInMonth: 30,
    today: 15,
    events: filter === "All" ? EVENTS : Object.fromEntries(Object.entries(EVENTS).filter(([, v]) => v.includes(filter)))
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "var(--rule-hair) solid var(--line-hair)",
      padding: "var(--space-6) var(--space-5) 0"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto"
    }
  }, /*#__PURE__*/React.createElement(SectionHead, {
    label: "Resources",
    action: "All Resources \u2192",
    actionHref: "#"
  }), RESOURCES.map(r => /*#__PURE__*/React.createElement(IndexRow, _extends({
    key: r.number
  }, r))), /*#__PURE__*/React.createElement(Disclaimer, null))));
}
Object.assign(window, {
  HomeScreen,
  Disclaimer
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/MapScreen.jsx
try { (() => {
const {
  PageHead,
  MapLegend,
  MapMarker
} = window.LSUASLA_SITE;

// Fixed placeholder point set — percentage coordinates, not real geography.
const POINTS = [[7, 42, "internship"], [11, 27, "job"], [14, 34, "student"], [12, 66, "firm"], [17, 50, "job"], [19, 79, "job"], [21, 33, "internship"], [22, 78, "student"], [24, 40, "student"], [27, 71, "job"], [29, 29, "internship"], [32, 88, "student"], [34, 51, "job"], [34, 74, "firm"], [38, 41, "internship"], [40, 27, "student"], [40, 84, "job"], [43, 68, "job"], [45, 56, "student"], [47, 24, "internship"], [48, 92, "student"], [50, 61, "firm"], [51, 20, "internship"], [53, 45, "firm"], [56, 71, "student"], [57, 32, "internship"], [60, 55, "job"], [62, 45, "student"], [66, 30, "firm"], [69, 71, "internship"], [72, 39, "student"]];
function MapField({
  kinds = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      background: "var(--surface-sunken)",
      aspectRatio: "2 / 1",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "linear-gradient(to right,var(--color-line-quiet) 1px,transparent 1px),linear-gradient(to bottom,var(--color-line-quiet) 1px,transparent 1px)",
      backgroundSize: "8.33% 50%",
      opacity: 0.7
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "var(--text-sm)",
      letterSpacing: "var(--text-sm-ls)",
      textTransform: "uppercase",
      color: "var(--text-quiet)"
    }
  }, "[ Map \u2014 World, Equirectangular ]"), POINTS.filter(([,, kind]) => kinds.includes(kind)).map(([x, y, kind], i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      position: "absolute",
      left: x + "%",
      top: y + "%",
      transform: "translate(-50%,-50%)"
    }
  }, /*#__PURE__*/React.createElement(MapMarker, {
    kind: kind
  }))));
}
function MapScreen() {
  const [layers, setLayers] = React.useState([{
    label: "Current Students",
    kind: "student",
    checked: true
  }, {
    label: "Internships",
    kind: "internship",
    checked: true
  }, {
    label: "Jobs / Alumni-Employing Firms",
    kind: "job",
    checked: true
  }, {
    label: "Notable Firms",
    kind: "firm",
    checked: false
  }]);
  const shown = layers.filter(l => l.checked).length;
  return /*#__PURE__*/React.createElement("main", {
    id: "content",
    style: {
      maxWidth: "var(--page-max)",
      margin: "0 auto",
      padding: "0 var(--space-5)"
    }
  }, /*#__PURE__*/React.createElement(PageHead, {
    title: "Map",
    lede: "Where the program lives, works, and sends its graduates"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 340px",
      gap: "var(--space-6)",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(MapField, {
    kinds: layers.filter(l => l.checked).map(l => l.kind)
  }), /*#__PURE__*/React.createElement(Disclaimer, null)), /*#__PURE__*/React.createElement(MapLegend, {
    layers: layers,
    summary: "142 Points / " + shown + " Layers Shown",
    onToggle: (label, v) => setLayers(ls => ls.map(l => l.label === label ? {
      ...l,
      checked: v
    } : l))
  })));
}
Object.assign(window, {
  MapScreen,
  MapField
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/MapScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.CalendarMonth = __ds_scope.CalendarMonth;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.MediaPlaceholder = __ds_scope.MediaPlaceholder;

__ds_ns.PageHead = __ds_scope.PageHead;

__ds_ns.SectionHead = __ds_scope.SectionHead;

__ds_ns.CheckboxRow = __ds_scope.CheckboxRow;

__ds_ns.EventTable = __ds_scope.EventTable;

__ds_ns.IndexRow = __ds_scope.IndexRow;

__ds_ns.TableRow = __ds_scope.TableRow;

__ds_ns.MapLegend = __ds_scope.MapLegend;

__ds_ns.MapMarker = __ds_scope.MapMarker;

__ds_ns.FilterRow = __ds_scope.FilterRow;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
