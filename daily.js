(function () {
  "use strict";
  // RELAY-42: KEY v2. v1 데이터는 load()에서 자동 마이그레이션(원본 키는 보존).
  const KEY = "aloha-daily-marriage-v2";
  const V1KEY = "aloha-daily-marriage-v1";
  const languages = {
    ko: { daily: "일상", travel: "여행", title: "혼인 · TOPIK · F-6 관리", lead: "한국–베트남 커플의 준비 기록입니다. 제출 전 관할기관의 최신 안내를 다시 확인하세요.", timeline: "전체 일정", documents: "서류 데이터베이스", addTimeline: "일정 추가", addDocument: "서류 추가", export: "JSON 백업", privacy: "여권번호·주민등록번호·외국인등록번호·문서 스캔은 입력하지 마세요. 데이터는 이 브라우저에만 저장됩니다.", sources: "공식 출처 · 기준일 2026-08-23", done: "완료", todo: "준비", check: "확인 필요", edit: "수정", remove: "삭제", cancel: "취소", save: "저장", cost: "예상 비용", empty: "등록된 항목이 없습니다.", source: "출처", facts: { translation: "번역", notary: "공증", auth: "인증", freshness: "최신본 기준" }, noExpiry: "별도 만료 없음", days: "일", guide:["한국 혼인신고 먼저 · 확인 중심 로드맵","1. 한국 혼인신고","외국인 배우자 서류와 한국 선신고 절차를 관할 가족관계등록관서에 확인합니다.","2. Apostille · 2026-09-11","대상 문서, 번역, 발급기관과 제출처 추가 요구를 다시 확인합니다.","3. TOPIK","TOPIK은 의사소통 입증 수단 중 하나이며 공식 일정만 등록합니다.","4. F-6 / D-4","국내 변경 가능 여부를 Hi Korea 또는 1345에 확인합니다."] },
    en: { daily: "Daily life", travel: "Travel", title: "Marriage · TOPIK · F-6 manager", lead: "A preparation log for a Korean–Vietnamese couple. Recheck current requirements with the competent authority before submission.", timeline: "Timeline", documents: "Document database", addTimeline: "Add schedule", addDocument: "Add document", export: "Export JSON", privacy: "Do not enter passport, resident-registration or alien-registration numbers, or document scans. Data stays in this browser.", sources: "Official sources · checked 2026-08-23", done: "Done", todo: "To do", check: "Verify", edit: "Edit", remove: "Delete", cancel: "Cancel", save: "Save", cost: "Estimated cost", empty: "No items yet.", source: "Source", facts: { translation: "Translation", notary: "Notary", auth: "Authentication", freshness: "Fresh-copy guide" }, noExpiry: "No separate expiry", days: "days", guide:["Korea-first marriage plan · verification roadmap","1. Korean marriage report","Confirm foreign-spouse documents and Korea-first filing with the competent registry office.","2. Apostille · 2026-09-11","Recheck eligible documents, translation, issuing authority and receiving-office requirements.","3. TOPIK","TOPIK is one communication proof option; add official dates only.","4. F-6 / D-4","Ask Hi Korea or 1345 whether an in-country change is available."] },
    vi: { daily: "Đời sống", travel: "Du lịch", title: "Quản lý kết hôn · TOPIK · F-6", lead: "Nhật ký chuẩn bị cho cặp đôi Hàn–Việt. Hãy kiểm tra lại yêu cầu mới nhất với cơ quan có thẩm quyền trước khi nộp.", timeline: "Lịch trình", documents: "Cơ sở dữ liệu giấy tờ", addTimeline: "Thêm lịch", addDocument: "Thêm giấy tờ", export: "Sao lưu JSON", privacy: "Không nhập số hộ chiếu, số đăng ký cư trú, số đăng ký người nước ngoài hoặc bản quét giấy tờ. Dữ liệu chỉ lưu trong trình duyệt này.", sources: "Nguồn chính thức · kiểm tra 2026-08-23", done: "Hoàn tất", todo: "Chuẩn bị", check: "Cần xác minh", edit: "Sửa", remove: "Xóa", cancel: "Hủy", save: "Lưu", cost: "Chi phí dự kiến", empty: "Chưa có mục nào.", source: "Nguồn", facts: { translation: "Dịch", notary: "Công chứng", auth: "Chứng thực", freshness: "Hạn bản mới" }, noExpiry: "Không có hạn riêng", days: "ngày", guide:["Đăng ký tại Hàn Quốc trước · lộ trình xác minh","1. Đăng ký kết hôn tại Hàn Quốc","Xác nhận hồ sơ và thủ tục đăng ký trước tại Hàn Quốc với cơ quan hộ tịch.","2. Apostille · 2026-09-11","Kiểm tra lại giấy tờ, bản dịch, cơ quan cấp và yêu cầu nơi nhận.","3. TOPIK","TOPIK là một cách chứng minh giao tiếp; chỉ thêm lịch chính thức.","4. F-6 / D-4","Hỏi Hi Korea hoặc 1345 về khả năng đổi tư cách trong nước."] }
  };
  const $ = (selector) => document.querySelector(selector);
  const makeId = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random()}`).replace(/[^a-zA-Z0-9_-]/g, "");
  let lang = localStorage.getItem("aloha-mv-language-v1") || "ko";
  let state = load();

  function initialState() {
    return DailyCore.validateState({
      version: 1,
      timelines: DailySeeds.timelinesFor(lang).map((seed) => ({ id: makeId(), ...seed })),
      documents: DailySeeds.documentsFor(lang).map((seed) => ({ id: makeId(), ...seed }))
    });
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) return DailyCore.validateState(JSON.parse(raw));
      const v1 = localStorage.getItem(V1KEY);
      if (v1) {
        // RELAY-42 반려 5: v1 데이터 보존 마이그레이션. v1 키는 남겨 원본 복구 경로를 유지한다.
        const migrated = DailyCore.migrateV1(JSON.parse(v1), initialState());
        localStorage.setItem(KEY, JSON.stringify(migrated));
        return migrated;
      }
      return initialState();
    } catch (_) { return initialState(); }
  }
  function persist(candidate) {
    const validated = DailyCore.validateState(candidate || state);
    state = validated;
    localStorage.setItem(KEY, JSON.stringify(validated));
  }
  function node(tag, text, className) { const el = document.createElement(tag); if (text !== undefined) el.textContent = text; if (className) el.className = className; return el; }
  function statusLabel(value) { return (languages[lang] || languages.ko)[value] || value; }
  function setMode(mode) { location.hash = mode; }
  function renderMode() {
    // 사이트 기본 진입은 현재 여행(#osaka11). 홈 책장은 #shelf에서.
    const mode = location.hash === "#daily" ? "daily" : location.hash === "#travel" ? "travel" : location.hash === "#osaka" ? "osaka" : location.hash === "#shelf" ? "home" : "osaka11";
    document.body.dataset.area = mode;
    $("#areaHome").hidden = mode !== "home";
    document.querySelectorAll(".travel-only").forEach((el) => { el.hidden = mode !== "travel"; });
    $("#dailyArea").hidden = mode !== "daily";
    $("#osakaArea").hidden = mode !== "osaka";
    $("#osaka11Area").hidden = mode !== "osaka11";
    if (mode === "daily") render();
  }
  function render() {
    lang = localStorage.getItem("aloha-mv-language-v1") || lang;
    const t = languages[lang] || languages.ko;
    $("#dailyTitle").textContent = t.title; $("#dailyLead").textContent = t.lead; $("#dailyPrivacy").textContent = t.privacy; $("#dailySourcesTitle").textContent = t.sources;
    $("#dailyTimelineTitle").textContent = t.timeline; $("#dailyDocumentsTitle").textContent = t.documents;
    ["#dailyGuideTitle","#dailyG1Title","#dailyG1Body","#dailyG2Title","#dailyG2Body","#dailyG3Title","#dailyG3Body","#dailyG4Title","#dailyG4Body"].forEach((selector,index)=>{$(selector).textContent=t.guide[index];});
    $("#dailyAddTimeline").textContent = t.addTimeline; $("#dailyAddDocument").textContent = t.addDocument; $("#dailyExport").textContent = t.export; $("#dailyTravel").textContent = t.travel;
    // RELAY-42 반려 7: 안정 slug 기반 다국어 projection — seed 항목은 현재 언어로, 사용자 항목은 원문 그대로.
    const view = DailyCore.project(state, DailySeeds.dictFor(lang));
    const summary = DailyCore.summarize(view);
    $("#dailySummary").textContent = `${t.timeline} ${summary.timelineDone}/${summary.timelineTotal} · ${t.documents} ${summary.documentDone}/${summary.documentTotal} · ${t.cost} ₩${summary.cost.toLocaleString()}`;
    renderCollection("#dailyTimeline", view.timelines, "timeline", t);
    renderCollection("#dailyDocuments", view.documents, "document", t);
  }
  function renderCollection(selector, items, kind, t) {
    const box = $(selector); box.replaceChildren();
    if (!items.length) box.append(node("p", t.empty, "daily-empty"));
    items.forEach((item) => {
      const card = node("article", undefined, "daily-item");
      const head = node("div", undefined, "daily-item-head");
      head.append(node("strong", kind === "timeline" ? item.title : item.name), node("span", statusLabel(item.status), `daily-status ${item.status}`));
      const meta = kind === "timeline" ? [item.date, item.phase, item.cost ? `₩${item.cost.toLocaleString()}` : ""].filter(Boolean).join(" · ") : [item.owner, item.country, item.use].join(" · ");
      card.append(head, node("small", meta));
      if (kind === "document") {
        const facts = node("dl", undefined, "daily-doc-facts");
        [[t.facts.translation,item.translation],[t.facts.notary,item.notary],[t.facts.auth,item.auth],[t.facts.freshness,item.validity ? `${item.validity}${t.days}` : t.noExpiry]].forEach(([label,value]) => { facts.append(node("dt",label), node("dd",value)); });
        card.append(facts);
      }
      card.append(node("p", item.note));
      // RELAY-42 반려 6: 서류 카드에 공식 출처(라벨 + URL + 기준일) 노출.
      if (kind === "document" && item.sourceUrl) {
        const source = document.createElement("a");
        source.href = item.sourceUrl; source.target = "_blank"; source.rel = "noopener"; source.className = "daily-source-link";
        source.textContent = `${t.source} · ${item.sourceLabel || ""}${item.checkedAt ? ` · ${item.checkedAt}` : ""}`;
        card.append(source);
      }
      const actions = node("div", undefined, "daily-actions");
      const edit = node("button", t.edit, "text-button"); edit.type = "button"; edit.addEventListener("click", () => openForm(kind, item));
      const remove = node("button", t.remove, "text-button danger"); remove.type = "button"; remove.addEventListener("click", () => { if (confirm(t.remove + "?")) { persist(DailyCore.removeItem(state, kind, item.id)); render(); } });
      actions.append(edit, remove); card.append(actions); box.append(card);
    });
  }
  function field(form, name, label, value, type = "text") { const wrap = node("label", undefined, "daily-field"); wrap.append(node("span", label)); const input = document.createElement("input"); input.name = name; input.type = type; input.value = value ?? ""; input.maxLength = 1000; wrap.append(input); form.append(wrap); }
  function openForm(kind, item) {
    const dialog = $("#dailyDialog"), form = $("#dailyForm"), fields = $("#dailyFormFields"); fields.replaceChildren(); form.dataset.kind = kind; form.dataset.id = item?.id || "";
    if (kind === "timeline") { field(fields,"date","Date",item?.date,"date"); field(fields,"phase","Phase",item?.phase); field(fields,"title","Title",item?.title); field(fields,"status","Status (todo/check/done)",item?.status||"todo"); field(fields,"cost","Cost",item?.cost||0,"number"); field(fields,"note","Note",item?.note); }
    else { field(fields,"name","Document",item?.name); field(fields,"owner","Owner",item?.owner); field(fields,"country","Country",item?.country); field(fields,"use","Use",item?.use); field(fields,"status","Status (todo/check/done)",item?.status||"todo"); field(fields,"issue","Issue date",item?.issue,"date"); field(fields,"validity","Fresh-copy guide (days)",item?.validity||0,"number"); field(fields,"translation","Translation",item?.translation||"check"); field(fields,"notary","Notary",item?.notary||"check"); field(fields,"auth","Authentication",item?.auth||"check"); field(fields,"note","Note",item?.note); }
    dialog.showModal();
  }
  function saveForm(event) {
    event.preventDefault();
    const form = event.currentTarget, data = Object.fromEntries(new FormData(form));
    const kind = form.dataset.kind;
    const existing = [...state.timelines, ...state.documents].find((x) => x.id === form.dataset.id);
    // 기존 항목 편집이면 기반 필드를 계승하고, 사용자가 고친 항목은 커스텀 항목으로 전환(slug 제거)해
    // 다국어 projection이 사용자 입력을 덮어쓰지 않게 한다.
    const item = { ...(existing || {}), ...data, id: form.dataset.id || makeId() };
    delete item.slug;
    if (kind === "timeline") item.cost = Number(item.cost || 0); else item.validity = Number(item.validity || 0);
    try {
      // RELAY-42 반려 3: 복사본 검증 후 반영 — 실패 시 기존 state/localStorage 불변.
      persist(DailyCore.applyItem(state, kind, item));
      $("#dailyDialog").close(); render();
    } catch (error) { alert("Invalid input"); }
  }
  function exportJson() { const blob = new Blob([JSON.stringify(DailyCore.exportPayload(state), null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "marriage-topik-f6-backup.json"; a.click(); URL.revokeObjectURL(url); }

  $("#chooseTravel").addEventListener("click", () => setMode("travel")); $("#chooseDaily").addEventListener("click", () => setMode("daily")); $("#travelHome").addEventListener("click", () => { location.hash = ""; }); $("#dailyHome").addEventListener("click", () => { location.hash = ""; }); $("#dailyTravel").addEventListener("click", () => setMode("travel"));
  $("#dailyAddTimeline").addEventListener("click", () => openForm("timeline")); $("#dailyAddDocument").addEventListener("click", () => openForm("document")); $("#dailyExport").addEventListener("click", exportJson); $("#dailyForm").addEventListener("submit", saveForm); $("#dailyCancel").addEventListener("click", () => $("#dailyDialog").close());
  document.querySelectorAll("[data-daily-lang]").forEach((button) => button.addEventListener("click", () => { lang = button.dataset.dailyLang; localStorage.setItem("aloha-mv-language-v1", lang); render(); })); window.addEventListener("hashchange", renderMode); renderMode();
})();
