(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DailyCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VERSION = 1;
  const MAX_ITEMS = 100;
  const MAX_TEXT = 1000;
  const STATUSES = ["todo", "check", "done"];
  const URL_PATTERN = /^https:\/\/[^\s"'<>]+$/;
  const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
  const ID_PATTERN = /^[a-zA-Z0-9_-]+$/;
  const timelineFields = ["id", "slug", "date", "phase", "title", "status", "cost", "note"];
  const documentFields = ["id", "slug", "name", "owner", "country", "use", "status", "issue", "validity", "translation", "notary", "auth", "note", "sourceLabel", "sourceUrl", "checkedAt"];

  function clone(value) {
    return typeof structuredClone === "function" ? structuredClone(value) : JSON.parse(JSON.stringify(value));
  }

  function text(value, max = MAX_TEXT) {
    if (typeof value !== "string") throw new Error("invalid text");
    const cleaned = value.trim();
    if (!cleaned || cleaned.length > max) throw new Error("invalid text");
    return cleaned;
  }

  function id(value) {
    const cleaned = text(value, 100);
    if (!ID_PATTERN.test(cleaned)) throw new Error("invalid id");
    return cleaned;
  }

  function optionalSlug(value) {
    const raw = String(value || "").trim();
    return raw ? id(raw) : "";
  }

  function cleanItem(item, fields, kind) {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`invalid ${kind}`);
    const out = {};
    for (const field of fields) {
      if (field === "cost" || field === "validity") {
        const raw = item[field];
        const number = raw === undefined || raw === null || raw === "" ? 0 : Number(raw);
        if (!Number.isFinite(number) || number < 0 || number > 1_000_000_000) throw new Error(`invalid ${field}`);
        out[field] = number;
      } else if (field === "date" || field === "issue" || field === "checkedAt") {
        const value = String(item[field] || "").trim();
        if (value && !DATE_PATTERN.test(value)) throw new Error(`invalid ${field}`);
        out[field] = value;
      } else if (field === "id") {
        out.id = id(item.id);
      } else if (field === "slug") {
        out.slug = optionalSlug(item.slug);
      } else if (field === "status") {
        if (!STATUSES.includes(item.status)) throw new Error("invalid status");
        out.status = item.status;
      } else if (field === "sourceUrl") {
        const value = String(item.sourceUrl || "").trim();
        if (value && !URL_PATTERN.test(value)) throw new Error("invalid sourceUrl");
        out.sourceUrl = value;
      } else if (field === "sourceLabel") {
        const value = String(item.sourceLabel || "").trim();
        if (value.length > MAX_TEXT) throw new Error("invalid sourceLabel");
        out.sourceLabel = value;
      } else {
        out[field] = text(String(item[field] || ""));
      }
    }
    return out;
  }

  function validateState(value) {
    if (!value || typeof value !== "object" || value.version !== VERSION) throw new Error("invalid version");
    if (!Array.isArray(value.timelines) || !Array.isArray(value.documents)) throw new Error("invalid collections");
    if (value.timelines.length > MAX_ITEMS || value.documents.length > MAX_ITEMS) throw new Error("too many items");
    return {
      version: VERSION,
      timelines: value.timelines.map((item) => cleanItem(item, timelineFields, "timeline")),
      documents: value.documents.map((item) => cleanItem(item, documentFields, "document"))
    };
  }

  function summarize(state) {
    const clean = validateState(state);
    return {
      timelineTotal: clean.timelines.length,
      timelineDone: clean.timelines.filter((item) => item.status === "done").length,
      documentTotal: clean.documents.length,
      documentDone: clean.documents.filter((item) => item.status === "done").length,
      cost: clean.timelines.reduce((sum, item) => sum + item.cost, 0)
    };
  }

  function exportPayload(state, exportedAt) {
    return { exportedAt: exportedAt || new Date().toISOString(), data: validateState(state) };
  }

  // RELAY-42 반려 3: 복사본을 먼저 검증하고 반영하는 원자적 추가/수정.
  // 검증 실패 시 throw — 원본 state는 불변.
  function applyItem(state, kind, item) {
    const candidate = clone(state);
    const list = kind === "timeline" ? candidate.timelines : candidate.documents;
    const clean = cleanItem(item, kind === "timeline" ? timelineFields : documentFields, kind);
    const index = list.findIndex((x) => x.id === clean.id);
    if (index >= 0) list[index] = clean; else list.push(clean);
    return validateState(candidate);
  }

  // 복사본 기반 삭제 — 원본 state 불변.
  function removeItem(state, kind, idValue) {
    const candidate = clone(state);
    const list = kind === "timeline" ? candidate.timelines : candidate.documents;
    const index = list.findIndex((x) => x.id === idValue);
    if (index >= 0) list.splice(index, 1);
    return validateState(candidate);
  }

  // RELAY-42 반려 5: localStorage namespace v1 -> v2 마이그레이션.
  // v1 사용자 데이터를 그대로 보존하고, v2 seed 서류 중 없는 것만 이름/slug 기준으로 추가.
  // v1 원본 키는 호출자가 보존한다(삭제하지 않음).
  function migrateV1(v1State, seedState) {
    const base = validateState(v1State);
    const seed = validateState(seedState);
    const extraDocs = seed.documents.filter(
      (doc) => !base.documents.some((x) => (doc.slug && x.slug === doc.slug) || x.name === doc.name)
    );
    return validateState({ version: VERSION, timelines: base.timelines, documents: [...base.documents, ...extraDocs] });
  }

  // RELAY-42 반려 7: 안정 slug 기반 다국어 projection.
  // dict[slug] 에 제공된 필드만 덮어쓴다. slug 없는 사용자 항목은 원문 유지.
  function project(state, dict) {
    const clean = validateState(state);
    const apply = (item) => {
      const t = dict && item.slug && dict[item.slug];
      if (!t) return item;
      const out = clone(item);
      for (const key of Object.keys(t)) out[key] = t[key];
      return out;
    };
    return validateState({ version: clean.version, timelines: clean.timelines.map(apply), documents: clean.documents.map(apply) });
  }

  return { VERSION, MAX_ITEMS, STATUSES, validateState, summarize, exportPayload, applyItem, removeItem, migrateV1, project, clone };
});
