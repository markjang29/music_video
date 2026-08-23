(function () {
  "use strict";
  const KEY = "aloha-daily-marriage-v1";
  const languages = {
    ko: { daily: "일상", travel: "여행", title: "혼인 · TOPIK · F-6 관리", lead: "한국–베트남 커플의 준비 기록입니다. 제출 전 관할기관의 최신 안내를 다시 확인하세요.", timeline: "전체 일정", documents: "서류 데이터베이스", addTimeline: "일정 추가", addDocument: "서류 추가", export: "JSON 백업", privacy: "여권번호·주민등록번호·외국인등록번호·문서 스캔은 입력하지 마세요. 데이터는 이 브라우저에만 저장됩니다.", sources: "공식 출처 · 기준일 2026-08-23", done: "완료", todo: "준비", check: "확인 필요", edit: "수정", remove: "삭제", cancel: "취소", save: "저장", cost: "예상 비용", empty: "등록된 항목이 없습니다.", guide:["한국 혼인신고 먼저 · 확인 중심 로드맵","1. 한국 혼인신고","외국인 배우자 서류와 한국 선신고 절차를 관할 가족관계등록관서에 확인합니다.","2. Apostille · 2026-09-11","대상 문서, 번역, 발급기관과 제출처 추가 요구를 다시 확인합니다.","3. TOPIK","TOPIK은 의사소통 입증 수단 중 하나이며 공식 일정만 등록합니다.","4. F-6 / D-4","국내 변경 가능 여부를 Hi Korea 또는 1345에 확인합니다."] },
    en: { daily: "Daily life", travel: "Travel", title: "Marriage · TOPIK · F-6 manager", lead: "A preparation log for a Korean–Vietnamese couple. Recheck current requirements with the competent authority before submission.", timeline: "Timeline", documents: "Document database", addTimeline: "Add schedule", addDocument: "Add document", export: "Export JSON", privacy: "Do not enter passport, resident-registration or alien-registration numbers, or document scans. Data stays in this browser.", sources: "Official sources · checked 2026-08-23", done: "Done", todo: "To do", check: "Verify", edit: "Edit", remove: "Delete", cancel: "Cancel", save: "Save", cost: "Estimated cost", empty: "No items yet.", guide:["Korea-first marriage plan · verification roadmap","1. Korean marriage report","Confirm foreign-spouse documents and Korea-first filing with the competent registry office.","2. Apostille · 2026-09-11","Recheck eligible documents, translation, issuing authority and receiving-office requirements.","3. TOPIK","TOPIK is one communication proof option; add official dates only.","4. F-6 / D-4","Ask Hi Korea or 1345 whether an in-country change is available."] },
    vi: { daily: "Đời sống", travel: "Du lịch", title: "Quản lý kết hôn · TOPIK · F-6", lead: "Nhật ký chuẩn bị cho cặp đôi Hàn–Việt. Hãy kiểm tra lại yêu cầu mới nhất với cơ quan có thẩm quyền trước khi nộp.", timeline: "Lịch trình", documents: "Cơ sở dữ liệu giấy tờ", addTimeline: "Thêm lịch", addDocument: "Thêm giấy tờ", export: "Sao lưu JSON", privacy: "Không nhập số hộ chiếu, số đăng ký cư trú, số đăng ký người nước ngoài hoặc bản quét giấy tờ. Dữ liệu chỉ lưu trong trình duyệt này.", sources: "Nguồn chính thức · kiểm tra 2026-08-23", done: "Hoàn tất", todo: "Chuẩn bị", check: "Cần xác minh", edit: "Sửa", remove: "Xóa", cancel: "Hủy", save: "Lưu", cost: "Chi phí dự kiến", empty: "Chưa có mục nào.", guide:["Đăng ký tại Hàn Quốc trước · lộ trình xác minh","1. Đăng ký kết hôn tại Hàn Quốc","Xác nhận hồ sơ và thủ tục đăng ký trước tại Hàn Quốc với cơ quan hộ tịch.","2. Apostille · 2026-09-11","Kiểm tra lại giấy tờ, bản dịch, cơ quan cấp và yêu cầu nơi nhận.","3. TOPIK","TOPIK là một cách chứng minh giao tiếp; chỉ thêm lịch chính thức.","4. F-6 / D-4","Hỏi Hi Korea hoặc 1345 về khả năng đổi tư cách trong nước."] }
  };
  const seeds = {
    ko: [
      ["", "한국 혼인신고", "관할 가족관계등록관서에 외국인 배우자 구비서류와 한국 선신고 가능 절차 확인", "check", 0, "접수기관 답변과 담당자·확인일 기록"],
      ["2026-09-11", "아포스티유", "베트남 아포스티유 협약 발효 후 대상 문서·발급기관·번역 요구 재확인", "check", 0, "협약 발효가 모든 추가 요건을 면제하지 않음"],
      ["", "TOPIK", "공식 TOPIK 일정 확인 후 접수·시험·성적발표일 등록", "todo", 0, "TOPIK은 F-6 의사소통 입증 수단 중 하나"],
      ["", "F-6", "Hi Korea 또는 1345에 D-4 재학 중 국내 체류자격 변경 가능 여부 확인", "check", 0, "가능 여부를 사전에 단정하지 않음"]
    ],
    en: [
      ["", "Korean marriage report", "Confirm foreign-spouse documents and Korea-first filing with the competent family registry office", "check", 0, "Record the office, answer and confirmation date"],
      ["2026-09-11", "Apostille", "After entry into force for Viet Nam, reconfirm eligible documents, issuing authority and translation needs", "check", 0, "Entry into force does not waive every additional requirement"],
      ["", "TOPIK", "Add registration, test and score dates only after checking the official TOPIK notice", "todo", 0, "TOPIK is one possible communication proof for F-6"],
      ["", "F-6", "Ask Hi Korea or 1345 whether an in-country change from D-4 is available", "check", 0, "Do not assume eligibility"]
    ],
    vi: [
      ["", "Đăng ký kết hôn tại Hàn Quốc", "Xác nhận hồ sơ của người phối ngẫu nước ngoài và thủ tục đăng ký trước tại Hàn Quốc với cơ quan hộ tịch", "check", 0, "Ghi cơ quan, câu trả lời và ngày xác nhận"],
      ["2026-09-11", "Apostille", "Sau khi Công ước có hiệu lực với Việt Nam, xác nhận lại giấy tờ, cơ quan cấp và yêu cầu dịch", "check", 0, "Hiệu lực không tự động miễn mọi yêu cầu bổ sung"],
      ["", "TOPIK", "Chỉ thêm ngày đăng ký, thi và công bố điểm sau khi kiểm tra thông báo TOPIK chính thức", "todo", 0, "TOPIK là một cách chứng minh giao tiếp cho F-6"],
      ["", "F-6", "Hỏi Hi Korea hoặc 1345 về khả năng đổi tư cách lưu trú từ D-4 trong nước", "check", 0, "Không mặc định là đủ điều kiện"]
    ]
  };
  const docSeeds = [
    ["혼인성립요건 관련 서류", "외국인 배우자", "베트남", "한국 혼인신고", "check"],
    ["TOPIK 성적 또는 대체 의사소통 입증", "외국인 배우자", "한국", "F-6", "todo"],
    ["혼인관계증명서(상세)", "한국인 배우자", "한국", "F-6", "todo"],
    ["소득·주거 입증", "한국인 배우자", "한국", "F-6", "todo"]
  ];
  const $ = (selector) => document.querySelector(selector);
  const makeId = () => (crypto.randomUUID ? crypto.randomUUID() : `id-${Date.now()}-${Math.random()}`).replace(/[^a-zA-Z0-9_-]/g, "");
  let lang = localStorage.getItem("aloha-mv-language-v1") || "ko";
  let state = load();

  function initialState() {
    return DailyCore.validateState({
      version: 1,
      timelines: seeds[lang].map(([date, phase, title, status, cost, note]) => ({ id: makeId(), date, phase, title, status, cost, note })),
      documents: docSeeds.map(([name, owner, country, use, status]) => ({ id: makeId(), name, owner, country, use, status, issue: "", validity: 90, translation: "check", notary: "check", auth: "check", note: "제출기관 최신 기준 확인" }))
    });
  }
  function load() {
    try { const raw = localStorage.getItem(KEY); return raw ? DailyCore.validateState(JSON.parse(raw)) : initialState(); }
    catch (_) { return initialState(); }
  }
  function persist() { state = DailyCore.validateState(state); localStorage.setItem(KEY, JSON.stringify(state)); }
  function node(tag, text, className) { const el = document.createElement(tag); if (text !== undefined) el.textContent = text; if (className) el.className = className; return el; }
  function statusLabel(value) { return (languages[lang] || languages.ko)[value] || value; }
  function setMode(mode) { location.hash = mode; }
  function renderMode() {
    const mode = location.hash === "#daily" ? "daily" : location.hash === "#travel" ? "travel" : "home";
    document.body.dataset.area = mode;
    $("#areaHome").hidden = mode !== "home";
    document.querySelectorAll(".travel-only").forEach((el) => { el.hidden = mode !== "travel"; });
    $("#dailyArea").hidden = mode !== "daily";
    if (mode === "daily") render();
  }
  function render() {
    lang = localStorage.getItem("aloha-mv-language-v1") || lang;
    const t = languages[lang] || languages.ko;
    $("#dailyTitle").textContent = t.title; $("#dailyLead").textContent = t.lead; $("#dailyPrivacy").textContent = t.privacy; $("#dailySourcesTitle").textContent = t.sources;
    $("#dailyTimelineTitle").textContent = t.timeline; $("#dailyDocumentsTitle").textContent = t.documents;
    ["#dailyGuideTitle","#dailyG1Title","#dailyG1Body","#dailyG2Title","#dailyG2Body","#dailyG3Title","#dailyG3Body","#dailyG4Title","#dailyG4Body"].forEach((selector,index)=>{$(selector).textContent=t.guide[index];});
    $("#dailyAddTimeline").textContent = t.addTimeline; $("#dailyAddDocument").textContent = t.addDocument; $("#dailyExport").textContent = t.export; $("#dailyTravel").textContent = t.travel;
    const summary = DailyCore.summarize(state);
    $("#dailySummary").textContent = `${t.timeline} ${summary.timelineDone}/${summary.timelineTotal} · ${t.documents} ${summary.documentDone}/${summary.documentTotal} · ${t.cost} ₩${summary.cost.toLocaleString()}`;
    renderCollection("#dailyTimeline", state.timelines, "timeline", t);
    renderCollection("#dailyDocuments", state.documents, "document", t);
  }
  function renderCollection(selector, items, kind, t) {
    const box = $(selector); box.replaceChildren();
    if (!items.length) box.append(node("p", t.empty, "daily-empty"));
    items.forEach((item) => {
      const card = node("article", undefined, "daily-item");
      const head = node("div", undefined, "daily-item-head");
      head.append(node("strong", kind === "timeline" ? item.title : item.name), node("span", statusLabel(item.status), `daily-status ${item.status}`));
      const meta = kind === "timeline" ? [item.date, item.phase, item.cost ? `₩${item.cost.toLocaleString()}` : ""].filter(Boolean).join(" · ") : [item.owner, item.country, item.use].join(" · ");
      card.append(head, node("small", meta), node("p", kind === "timeline" ? item.note : item.note));
      const actions = node("div", undefined, "daily-actions");
      const edit = node("button", t.edit, "text-button"); edit.type = "button"; edit.addEventListener("click", () => openForm(kind, item));
      const remove = node("button", t.remove, "text-button danger"); remove.type = "button"; remove.addEventListener("click", () => { if (confirm(t.remove + "?")) { const list = kind === "timeline" ? state.timelines : state.documents; list.splice(list.findIndex((x) => x.id === item.id), 1); persist(); render(); } });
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
    event.preventDefault(); const form = event.currentTarget, data = Object.fromEntries(new FormData(form)); const kind = form.dataset.kind; const list = kind === "timeline" ? state.timelines : state.documents;
    const item = { ...data, id: form.dataset.id || makeId() }; if (kind === "timeline") item.cost = Number(item.cost || 0); else item.validity = Number(item.validity || 0);
    const index = list.findIndex((x) => x.id === item.id); if (index >= 0) list[index] = item; else list.push(item);
    try { persist(); $("#dailyDialog").close(); render(); } catch (error) { alert("Invalid input"); }
  }
  function exportJson() { const blob = new Blob([JSON.stringify(DailyCore.exportPayload(state), null, 2)], { type: "application/json" }); const url = URL.createObjectURL(blob); const a = document.createElement("a"); a.href = url; a.download = "marriage-topik-f6-backup.json"; a.click(); URL.revokeObjectURL(url); }

  $("#chooseTravel").addEventListener("click", () => setMode("travel")); $("#chooseDaily").addEventListener("click", () => setMode("daily")); $("#travelHome").addEventListener("click", () => { location.hash = ""; }); $("#dailyHome").addEventListener("click", () => { location.hash = ""; }); $("#dailyTravel").addEventListener("click", () => setMode("travel"));
  $("#dailyAddTimeline").addEventListener("click", () => openForm("timeline")); $("#dailyAddDocument").addEventListener("click", () => openForm("document")); $("#dailyExport").addEventListener("click", exportJson); $("#dailyForm").addEventListener("submit", saveForm); $("#dailyCancel").addEventListener("click", () => $("#dailyDialog").close());
  document.querySelectorAll("[data-daily-lang]").forEach((button) => button.addEventListener("click", () => { lang = button.dataset.dailyLang; localStorage.setItem("aloha-mv-language-v1", lang); render(); })); window.addEventListener("hashchange", renderMode); renderMode();
})();
