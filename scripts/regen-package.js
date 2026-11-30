#!/usr/bin/env node
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const content = require("@learning-platform/content");
const ROOT = path.join(__dirname, "..", "content", "l2e-exploring-emerging-digital-technologies");
const packagePath = path.join(ROOT, "package.json");
const pkg = content.loadPackageSync(ROOT, {
  readText: (filePath) => fs.readFileSync(filePath, "utf8"),
  joinPath: (...parts) => path.join(...parts),
  fileExists: (filePath) => fs.existsSync(filePath)
});
const validation = content.validatePackage(pkg);
if (!validation.valid) {
  console.error(content.formatIssues(validation.issues));
  process.exit(1);
}
fs.writeFileSync(packagePath, `${JSON.stringify(pkg, null, 2)}\n`);
console.log(JSON.stringify({
  activities: pkg.activities.length,
  weeks: pkg.weeks.length,
  loTitles: (pkg.learningOutcomes || []).map((o) => o.metadata?.title),
  w8pp: (pkg.weeks || []).find((w) => w.id === "week-8")?.metadata?.professionalPractice
}, null, 2));
