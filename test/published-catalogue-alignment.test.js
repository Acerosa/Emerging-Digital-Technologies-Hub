const assert = require("node:assert/strict");
const { createRequire } = require("node:module");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const requireEsm = createRequire(__filename);

test("learner package produces a coherent marking-spec manifest", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const result = checkCatalogueAlignment(pkg);
  assert.equal(result.ok, true, result.issues.join("\n"));
  assert.ok(result.activityCount >= 71, `expected >=71 activities, got ${result.activityCount}`);
  assert.ok(result.markingQuestionCount > 50, "expected marking keys for interactive weeks");
});

test("expanded Weeks 2–3 activity ids are present with expected versions", async function () {
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const byId = new Map(pkg.activities.map((a) => [a.id, a]));

  assert.equal(byId.get("week-2-starter")?.version, "0.1.0");
  assert.equal(byId.get("week-2-iot-sectors")?.version, "0.1.0");
  assert.equal(byId.get("week-2-reflection")?.version, "0.1.1");
  assert.equal(byId.get("week-3-local-vs-cloud")?.version, "0.1.0");
  assert.equal(byId.get("week-3-models-match")?.version, "0.1.0");
  assert.equal(byId.get("week-3-starter")?.version, "0.1.0");
});

test("Week 4 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week4 = pkg.activities.filter((a) => a.id.startsWith("week-4-"));
  assert.equal(week4.length, 21);
  assert.ok(week4.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-4-starter-q1:r1"));
  assert.ok(keys.has("week-4-aon-q:a1"));
  assert.ok(keys.has("week-4-ai-q1"));
  assert.ok(keys.has("week-4-kc-q5"));
  assert.ok(keys.has("week-4-ref-q"));
  assert.equal(keys.has("week-4-rt-q:t8"), false);
  assert.equal(keys.has("week-4-kc-q6"), false);
});

test("Week 5 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week5 = pkg.activities.filter((a) => a.id.startsWith("week-5-"));
  assert.equal(week5.length, 32);
  assert.ok(week5.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-5-starter-q1"));
  assert.ok(keys.has("week-5-vr-or-not-q:v1"));
  assert.ok(keys.has("week-5-compare-sort-q:c1"));
  assert.ok(keys.has("week-5-3d-process-q:p1"));
  assert.ok(keys.has("week-5-kc-q5"));
  assert.ok(keys.has("week-5-ref-q"));
  assert.equal(keys.has("week-5-kc-q6"), false);
});

test("Week 6 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week6 = pkg.activities.filter((a) => a.id.startsWith("week-6-"));
  assert.equal(week6.length, 30);
  assert.ok(week6.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-6-starter-q1"));
  assert.ok(keys.has("week-6-match-uses-q:m1"));
  assert.ok(keys.has("week-6-compare-q5"));
  assert.ok(keys.has("week-6-kc-q5"));
  assert.ok(keys.has("week-6-5g-apply-q"));
  assert.ok(keys.has("week-6-ref-q"));
  assert.equal(keys.has("week-6-kc-q6"), false);
});


test("Week 7 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week7 = pkg.activities.filter((a) => a.id.startsWith("week-7-"));
  assert.equal(week7.length, 25);
  assert.ok(week7.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-7-starter-q1"));
  assert.ok(keys.has("week-7-match-uses-q:u1"));
  assert.ok(keys.has("week-7-consolidate-map-q:c1"));
  assert.ok(keys.has("week-7-kc-q5"));
  assert.ok(keys.has("week-7-drone-apply-q"));
  assert.ok(keys.has("week-7-ref-q"));
  assert.equal(keys.has("week-7-kc-q6"), false);
});


test("Week 8 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week8 = pkg.activities.filter((a) => a.id.startsWith("week-8-"));
  assert.equal(week8.length, 25);
  assert.ok(week8.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-8-starter-q1"));
  assert.ok(keys.has("week-8-classify-context-q:x1"));
  assert.ok(keys.has("week-8-match-apps-q:m1"));
  assert.ok(keys.has("week-8-kc-q5"));
  assert.ok(keys.has("week-8-personal-apply-q"));
  assert.ok(keys.has("week-8-ref-q"));
  assert.equal(keys.has("week-8-kc-q6"), false);
});

test("Week 9 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week9 = pkg.activities.filter((a) => a.id.startsWith("week-9-"));
  assert.equal(week9.length, 25);
  assert.ok(week9.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-9-starter-q1"));
  assert.ok(keys.has("week-9-problem-objective-solution-q1:x1"));
  assert.ok(keys.has("week-9-scenario-retail-q1"));
  assert.ok(keys.has("week-9-reflection-q"));
});

test("Week 10 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week10 = pkg.activities.filter((a) => a.id.startsWith("week-10-"));
  assert.equal(week10.length, 25);
  assert.ok(week10.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-10-starter-q1"));
  assert.ok(keys.has("week-10-productivity-vs-efficiency-q:x1"));
  assert.ok(keys.has("week-10-reflection-q"));
});

test("Week 11 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week11 = pkg.activities.filter((a) => a.id.startsWith("week-11-"));
  assert.equal(week11.length, 25);
  assert.ok(week11.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-11-starter-q1"));
  assert.ok(keys.has("week-11-measure-ways-q1:w1"));
  assert.ok(keys.has("week-11-reflection-q"));
});

test("Week 12 activities produce marking keys for choice and classification blocks", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const week12 = pkg.activities.filter((a) => a.id.startsWith("week-12-"));
  assert.equal(week12.length, 25);
  assert.ok(week12.every((a) => a.version === "0.1.0"));

  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-12-starter-q1"));
  assert.ok(keys.has("week-12-classify-costs-q1:c1"));
  assert.ok(keys.has("week-12-compare-q1:f1"));
  assert.ok(keys.has("week-12-reflection-q"));
});

test("package includes Weeks 1 to 17 with expected activity totals", function () {
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  assert.equal(pkg.activities.length, 397);
  assert.equal(pkg.version, "0.3.52");
  assert.deepEqual(
    pkg.weeks.map((week) => week.id),
    [
      "week-1",
      "week-2",
      "week-3",
      "week-4",
      "week-5",
      "week-6",
      "week-7",
      "week-8",
      "week-9",
      "week-10",
      "week-11",
      "week-12",
      "week-13",
      "week-14",
      "week-15",
      "week-16",
      "week-17"
    ]
  );
  assert.equal(pkg.activities.filter((a) => a.id.startsWith("week-15-")).length, 25);
  assert.equal(pkg.activities.filter((a) => a.id.startsWith("week-16-")).length, 25);
  assert.equal(pkg.activities.filter((a) => a.id.startsWith("week-17-")).length, 25);
  assert.equal(pkg.weeks.find((week) => week.id === "week-15")?.metadata?.status, "planned");
  assert.equal(pkg.weeks.find((week) => week.id === "week-16")?.metadata?.status, "planned");
  assert.equal(pkg.weeks.find((week) => week.id === "week-17")?.metadata?.status, "planned");
});

test("package Weeks 13 to 17 marking keys are coherent", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0, issues.join("\n"));
  const keys = new Set(rows.map((r) => r.questionId));
  assert.ok(keys.has("week-13-starter-q1"));
  assert.ok(keys.has("week-13-cost-vs-risk-q1:r1"));
  assert.ok(keys.has("week-13-reflection-q"));
  assert.ok(keys.has("week-14-starter-q1"));
  assert.ok(keys.has("week-14-legal-ethical-both-q1:le1"));
  assert.ok(keys.has("week-14-reflection-q"));
  assert.ok(keys.has("week-15-sector-or-organisation-q1"));
  assert.ok(keys.has("week-15-reflection-q"));
  assert.ok(keys.has("week-16-starter-q1"));
  assert.ok(keys.has("week-16-reflection-q"));
  assert.ok(keys.has("week-17-starter-q1"));
  assert.ok(keys.has("week-17-reflection-q"));
});

test("stale catalogue activity ids are not used by the learner package", function () {
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const ids = new Set(pkg.activities.map((a) => a.id));
  for (const stale of [
    "week-2-classify",
    "week-2-outline",
    "week-2-retrieval",
    "week-3-classify",
    "week-3-outline",
    "week-3-retrieval"
  ]) {
    assert.equal(ids.has(stale), false, `stale id still present: ${stale}`);
  }
});

test("classification items produce authoritative qid:item question keys", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const { rows } = checkCatalogueAlignment(pkg);
  const keys = new Set(rows.map((r) => r.questionId));

  assert.ok(keys.has("week-1-digital-match:d-iot"));
  assert.ok(keys.has("week-2-iot-sectors-q:s1"));
  assert.ok(keys.has("week-3-local-q:l1"));
  assert.ok(keys.has("week-3-models-q:m1"));
  assert.ok(keys.has("week-2-starter-q1"));
  assert.ok(keys.has("week-3-starter-q1"));
});

test("single-choice question ids remain unique within each activity version", async function () {
  const { checkCatalogueAlignment } = await import(
    path.join(root, "scripts/check-catalogue-alignment.mjs")
  );
  const pkg = requireEsm(
    path.join(root, "content/l2e-exploring-emerging-digital-technologies/package.json")
  );
  const { rows, issues } = checkCatalogueAlignment(pkg);
  assert.equal(issues.length, 0);
  const single = rows.filter((r) => r.blockType === "single-choice");
  assert.ok(single.some((r) => r.activityId === "week-2-starter"));
  assert.ok(single.some((r) => r.activityId === "week-3-starter"));
});
