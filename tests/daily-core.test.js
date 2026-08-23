const test = require("node:test");
const assert = require("node:assert/strict");
const core = require("../daily-core.js");

const state = {
  version: 1,
  timelines: [
    { id: "t1", date: "2026-09-11", phase: "apostille", title: "check", status: "done", cost: 12000, note: "official" },
    { id: "t2", date: "", phase: "topik", title: "book", status: "todo", cost: 30000, note: "verify" }
  ],
  documents: [
    { id: "d1", name: "passport copy", owner: "partner", country: "Vietnam", use: "check", status: "done", issue: "", validity: 0, translation: "check", notary: "check", auth: "check", note: "no number" }
  ]
};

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
