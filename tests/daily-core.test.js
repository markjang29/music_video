const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../daily-core.js");
const seeds = require("../daily-seeds.js");

const state = {
  version: 1,
  timelines: [
    { id: "t1", date: "2026-09-11", phase: "apostille", title: "check", status: "done", cost: 12000, note: "official" },
    { id: "t2", date: "", phase: "topik", title: "book", status: "todo", cost: 30000, note: "verify" }
  ],
  documents: [
    { id: "d1", name: "passport copy", owner: "partner", country: "Vietnam", use: "check", status: "done", issue: "", validity: 0, translation: "check", notary: "check", auth: "check", note: "no number", sourceUrl: "https://example.go.kr/doc", checkedAt: "2026-08-23" }
  ]
};

const base = () => structuredClone(state);

test("validates and summarizes daily state", () => {
  const summary = core.summarize(state);
  assert.deepEqual(summary, { timelineTotal: 2, timelineDone: 1, documentTotal: 1, documentDone: 1, cost: 42000 });
});

test("export payload is a validated copy", () => {
  const payload = core.exportPayload(state, "2026-08-23T00:00:00.000Z");
  assert.equal(payload.exportedAt, "2026-08-23T00:00:00.000Z");
  assert.notEqual(payload.data, state);
  assert.equal(payload.data.timelines[0].title, "check");
});

test("export payload defaults exportedAt to an ISO timestamp", () => {
  const payload = core.exportPayload(state);
  assert.match(payload.exportedAt, /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/);
});

test("rejects oversized or executable-shaped identifiers", () => {
  const bad = structuredClone(state);
  bad.timelines[0].id = "<script>";
  assert.throws(() => core.validateState(bad));
  const tooMany = { version: 1, timelines: Array(101).fill(state.timelines[0]), documents: [] };
  assert.throws(() => core.validateState(tooMany), /too many/);
});

test("rejects invalid dates and negative costs", () => {
  const badDate = structuredClone(state);
  badDate.timelines[0].date = "09/11/2026";
  assert.throws(() => core.validateState(badDate), /date/);
  const badCost = structuredClone(state);
  badCost.timelines[0].cost = -1;
  assert.throws(() => core.validateState(badCost), /cost/);
});

test("rejects invalid version and non-array collections", () => {
  const badVersion = base(); badVersion.version = 2;
  assert.throws(() => core.validateState(badVersion), /invalid version/);
  const badCollections = base(); badCollections.timelines = {};
  assert.throws(() => core.validateState(badCollections), /invalid collections/);
  const badDocuments = base(); badDocuments.documents = null;
  assert.throws(() => core.validateState(badDocuments), /invalid collections/);
});

test("rejects more than 100 documents", () => {
  const tooManyDocs = { version: 1, timelines: [], documents: Array(101).fill(state.documents[0]) };
  assert.throws(() => core.validateState(tooManyDocs), /too many/);
});

test("rejects null and array items", () => {
  const nullItem = base(); nullItem.timelines[0] = null;
  assert.throws(() => core.validateState(nullItem), /invalid timeline/);
  const arrayItem = base(); arrayItem.documents[0] = ["x"];
  assert.throws(() => core.validateState(arrayItem), /invalid document/);
});

test("rejects empty text and text over 1000 characters", () => {
  const emptyTitle = base(); emptyTitle.timelines[0].title = "   ";
  assert.throws(() => core.validateState(emptyTitle), /invalid text/);
  const longNote = base(); longNote.timelines[0].note = "x".repeat(1001);
  assert.throws(() => core.validateState(longNote), /invalid text/);
});

test("rejects bad issue dates and invalid validity or cost values", () => {
  const badIssue = base(); badIssue.documents[0].issue = "2026/09/11";
  assert.throws(() => core.validateState(badIssue), /issue/);
  const nanValidity = base(); nanValidity.documents[0].validity = Number("abc");
  assert.throws(() => core.validateState(nanValidity), /validity/);
  const negativeValidity = base(); negativeValidity.documents[0].validity = -1;
  assert.throws(() => core.validateState(negativeValidity), /validity/);
  const hugeValidity = base(); hugeValidity.documents[0].validity = 1_000_000_001;
  assert.throws(() => core.validateState(hugeValidity), /validity/);
  const nanCost = base(); nanCost.timelines[0].cost = Number("abc");
  assert.throws(() => core.validateState(nanCost), /cost/);
  const hugeCost = base(); hugeCost.timelines[0].cost = 1_000_000_001;
  assert.throws(() => core.validateState(hugeCost), /cost/);
});

test("status must be one of the allowed enums", () => {
  for (const allowed of core.STATUSES) {
    const ok = base(); ok.timelines[0].status = allowed; ok.documents[0].status = allowed;
    assert.doesNotThrow(() => core.validateState(ok), `status ${allowed} should pass`);
  }
  for (const rejected of ["<not-enum>", "", "DONE", "done ", undefined, null]) {
    const badTimeline = base(); badTimeline.timelines[0].status = rejected;
    assert.throws(() => core.validateState(badTimeline), /invalid status/, JSON.stringify(rejected));
    const badDocument = base(); badDocument.documents[0].status = rejected;
    assert.throws(() => core.validateState(badDocument), /invalid status/, JSON.stringify(rejected));
  }
});

test("sourceUrl must be https or empty; checkedAt must be a date or empty", () => {
  for (const bad of ["http://example.com", "javascript:alert(1)", "example.com/page", "https://ex ample.com"]) {
    const badUrl = base(); badUrl.documents[0].sourceUrl = bad;
    assert.throws(() => core.validateState(badUrl), /invalid sourceUrl/, bad);
  }
  const emptyUrl = base(); emptyUrl.documents[0].sourceUrl = "";
  assert.doesNotThrow(() => core.validateState(emptyUrl));
  const badChecked = base(); badChecked.documents[0].checkedAt = "08/23/2026";
  assert.throws(() => core.validateState(badChecked), /checkedAt/);
});

test("slug is optional but must be id-shaped when present", () => {
  const withSlug = base(); withSlug.documents[0].slug = "marriage-form";
  const validated = core.validateState(withSlug);
  assert.equal(validated.documents[0].slug, "marriage-form");
  const emptySlug = base(); emptySlug.documents[0].slug = "";
  assert.equal(core.validateState(emptySlug).documents[0].slug, "");
  const badSlug = base(); badSlug.documents[0].slug = "혼인 서류";
  assert.throws(() => core.validateState(badSlug), /invalid id/);
});

test("applyItem adds and edits atomically without mutating the original", () => {
  const original = base();
  const added = core.applyItem(original, "timeline", { id: "t9", date: "", phase: "etc", title: "new", status: "todo", cost: 0, note: "n" });
  assert.equal(added.timelines.length, 3);
  assert.ok(added.timelines.some((x) => x.id === "t9"));
  assert.equal(original.timelines.length, 2);
  const edited = core.applyItem(original, "document", { ...original.documents[0], name: "updated" });
  assert.equal(edited.documents[0].name, "updated");
  assert.equal(original.documents[0].name, "passport copy");
});

test("applyItem failure leaves the original state byte-identical", () => {
  const original = base();
  const before = JSON.stringify(original);
  assert.throws(() => core.applyItem(original, "timeline", { id: "t9", date: "", phase: "x", title: "bad", status: "<not-enum>", cost: 0, note: "n" }), /invalid status/);
  assert.equal(JSON.stringify(original), before);
});

test("removeItem removes by id without mutating the original", () => {
  const original = base();
  const removed = core.removeItem(original, "timeline", "t1");
  assert.deepEqual(removed.timelines.map((x) => x.id), ["t2"]);
  assert.equal(original.timelines.length, 2);
  const noop = core.removeItem(original, "timeline", "missing");
  assert.deepEqual(noop.timelines.map((x) => x.id), ["t1", "t2"]);
});

test("migrateV1 preserves user documents and appends missing v2 seed documents", () => {
  const v1 = {
    version: 1,
    timelines: [{ id: "old1", date: "", phase: "v1", title: "사용자 일정", status: "todo", cost: 0, note: "직접 등록" }],
    documents: [{ id: "old2", name: "사용자 서류", owner: "두 사람", country: "한국", use: "기타", status: "todo", issue: "", validity: 0, translation: "-", notary: "-", auth: "-", note: "v1 데이터" }]
  };
  const seedState = core.validateState({ version: 1, timelines: seeds.timelinesFor("ko").map((t, i) => ({ id: `st${i}`, ...t })), documents: seeds.documentsFor("ko").map((d, i) => ({ id: `sd${i}`, ...d })) });
  const v1Snapshot = JSON.stringify(v1);
  const migrated = core.migrateV1(v1, seedState);
  assert.ok(migrated.documents.some((x) => x.id === "old2" && x.name === "사용자 서류"), "v1 user document must survive");
  assert.ok(migrated.timelines.some((x) => x.title === "사용자 일정"), "v1 user timeline must survive");
  assert.equal(migrated.documents.length, 1 + seeds.docSeedDefs.length, "seed documents not in v1 are appended");
  assert.equal(v1.version, 1);
  assert.equal(JSON.stringify(v1), v1Snapshot, "v1 input stays untouched");
});

test("migrateV1 rejects invalid v1 payloads instead of guessing", () => {
  const seedState = core.validateState({ version: 1, timelines: seeds.timelinesFor("ko").map((t, i) => ({ id: `st${i}`, ...t })), documents: seeds.documentsFor("ko").map((d, i) => ({ id: `sd${i}`, ...d })) });
  assert.throws(() => core.migrateV1({ version: 9, timelines: [], documents: [] }, seedState), /invalid version/);
});

test("project translates slug-matched seeds and leaves custom items untouched", () => {
  const withSeeds = core.validateState({ version: 1, timelines: seeds.timelinesFor("ko").map((t, i) => ({ id: `st${i}`, ...t })), documents: seeds.documentsFor("ko").map((d, i) => ({ id: `sd${i}`, ...d })) });
  const projected = core.project(withSeeds, seeds.dictFor("en"));
  const marriageForm = projected.documents.find((x) => x.slug === "marriage-form");
  assert.equal(marriageForm.name, "Marriage report form + signatures of 2 adult witnesses");
  assert.equal(marriageForm.sourceUrl, seeds.SOURCES.efamily);
  assert.equal(marriageForm.status, "todo");
  const custom = core.applyItem(withSeeds, "document", { id: "user1", name: "내 서류", owner: "나", country: "한국", use: "개인", status: "todo", issue: "", validity: 0, translation: "-", notary: "-", auth: "-", note: "사용자 입력" });
  const projectedCustom = core.project(custom, seeds.dictFor("en"));
  assert.equal(projectedCustom.documents.find((x) => x.id === "user1").name, "내 서류");
  const apostille = projected.timelines.find((x) => x.slug === "apostille");
  assert.equal(apostille.title, "Apostille");
});

test("daily seeds satisfy the source, enum and language contracts", () => {
  const slugs = new Set();
  for (const def of seeds.docSeedDefs) {
    assert.match(def.slug, /^[a-z0-9-]+$/);
    assert.ok(!slugs.has(def.slug), `duplicate slug ${def.slug}`);
    slugs.add(def.slug);
    assert.match(def.sourceUrl, /^https:\/\//, `${def.slug} needs an https source`);
    assert.match(def.checkedAt, /^\d{4}-\d{2}-\d{2}$/, `${def.slug} needs a checkedAt date`);
    assert.ok(core.STATUSES.includes(def.status));
    assert.ok(def.validity >= 0 && def.validity <= 1_000_000_000);
    for (const lang of ["ko", "en", "vi"]) {
      for (const key of ["name", "owner", "country", "use", "translation", "notary", "auth", "note", "sourceLabel"]) {
        assert.equal(typeof def[lang][key], "string", `${def.slug}.${lang}.${key} missing`);
        assert.ok(def[lang][key].length > 0, `${def.slug}.${lang}.${key} empty`);
      }
    }
  }
  assert.equal(seeds.docSeedDefs.length, 12);
  const timelineSlugs = new Set();
  for (const def of seeds.timelineSeedDefs) {
    assert.ok(!timelineSlugs.has(def.slug));
    timelineSlugs.add(def.slug);
    assert.ok(!slugs.has(def.slug), "timeline slug must not collide with document slugs");
    for (const lang of ["ko", "en", "vi"]) assert.ok(def[lang].title && def[lang].note);
  }
});

test("seed builders produce fully validating states in every language", () => {
  for (const lang of ["ko", "en", "vi"]) {
    const built = core.validateState({ version: 1, timelines: seeds.timelinesFor(lang).map((t, i) => ({ id: `t${i}`, ...t })), documents: seeds.documentsFor(lang).map((d, i) => ({ id: `d${i}`, ...d })) });
    assert.equal(built.timelines.length, 4);
    assert.equal(built.documents.length, 12);
    for (const doc of built.documents) assert.match(doc.sourceUrl, /^https:\/\//);
  }
  const koNames = seeds.documentsFor("ko").map((x) => x.name);
  const enNames = seeds.documentsFor("en").map((x) => x.name);
  assert.notDeepEqual(koNames, enNames, "language switch must change document names");
  assert.deepEqual(seeds.documentsFor("fr").map((x) => x.name), koNames, "unknown language falls back to Korean");
  assert.deepEqual(Object.keys(seeds.dictFor("fr")), Object.keys(seeds.dictFor("ko")));
});

test("project tolerates a missing dictionary and returns equivalent items", () => {
  const projected = core.project(state, null);
  assert.deepEqual(projected.timelines, core.validateState(state).timelines);
  const untouched = core.project(state, {});
  assert.deepEqual(untouched.documents, core.validateState(state).documents);
});
