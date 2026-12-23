// BrewOS build helper: split readable app.js into i18n data (terser-minified)
// and core logic (obfuscated for the shipped bundle). Readable app.js stays
// in the repo as the portfolio showcase; only hardened bundles are served.
"use strict";
const fs = require("fs");
const lines = fs.readFileSync("app.js", "utf8").split("\n");
const i = lines.findIndex((l) => l.startsWith("const I18N="));
if (i < 0) { console.error("I18N line not found"); process.exit(1); }
fs.writeFileSync(".i18n.tmp.js", lines[i].replace(/^const I18N=/, "window.I18N=") + "\n");
fs.writeFileSync(".core.tmp.js", lines.slice(0, i).concat(lines.slice(i + 1)).join("\n"));
console.log("split ok: i18n line", i + 1);
