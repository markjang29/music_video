(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DailyCore = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const VERSION = 1;
  const MAX_ITEMS = 100;
  const MAX_TEXT = 1000;
  const timelineFields = ["id", "date", "phase", "title", "status", "cost", "note"];
  const documentFields = ["id", "name", "owner", "country", "use", "status", "issue", "validity", "translation", "notary", "auth", "note"];

  function text(value, max = MAX_TEXT) {
    if (typeof value !== "string") throw new Error("invalid text");
    const cleaned = value.trim();
    if (!cleaned || cleaned.length > max) throw new Error("invalid text");
    return cleaned;
  }

  function id(value) {
    const cleaned = text(value, 100);
    if (!/^[a-zA-Z0-9_-]+$/.test(cleaned)) throw new Error("invalid id");
    return cleaned;
  }

  function cleanItem(item, fields, kind) {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`invalid ${kind}`);
    const out = {};
    for (const field of fields) {
      if (field === "cost" || field === "validity") {
        const number = Number(item[field] || 0);
        if (!Number.isFinite(number) || number < 0 || number > 1_000_000_000) throw new Error(`invalid ${field}`);
        out[field] = number;
      } else if (field === "date" || field === "issue") {
        const value = String(item[field] || "").trim();
        if (value && !/^\d{4}-\d{2}-\d{2}$/.test(value)) throw new Error(`invalid ${field}`);
        out[field] = value;
      } else if (field === "id") {
        out.id = id(item.id);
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

  return { VERSION, MAX_ITEMS, validateState, summarize, exportPayload };
});
