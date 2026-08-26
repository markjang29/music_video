(function () {
  "use strict";
  // RELAY-57 P/C 고유번호 — URL 파라미터 ?debug=1 일 때만 라벨을 렌더한다.
  // 번호-요소 매핑은 아래 상수가 정본이며, 한번 부여한 번호는 재배열로 바꾸지 않는다.
  // 평상 화면(디버그 미사용)에는 어떤 동작도 하지 않는다.
  var SITE = "8020";
  var PAGES = [
    { id: "P1", label: "홈", hash: "" },
    { id: "P2", label: "여행", hash: "#travel" },
    { id: "P3", label: "일상", hash: "#daily" }
  ];
  var COMPONENTS = [
    { cid: "C1", selector: ".topbar.travel-only", label: "상단 도구바" },
    { cid: "C2", selector: ".summary-panel", label: "진행 요약" },
    { cid: "C3", selector: "#dayList", label: "일정 사이드바" },
    { cid: "C4", selector: "#heroBadges", label: "오늘 히어로 배지" },
    { cid: "C5", selector: "#mvFlowList", label: "MV 러프컷 리스트" },
    { cid: "C6", selector: "#shotList", label: "촬영 체크리스트" },
    { cid: "C7", selector: "#ringPlan", label: "반지 계획" },
    { cid: "C8", selector: "#scheduleList", label: "시간표" },
    { cid: "C9", selector: "#referenceGuide", label: "레퍼런스 가이드" },
    { cid: "C10", selector: "#souvenirList", label: "기념품 동선" },
    { cid: "C11", selector: "#inspirationDialog", label: "영감 갤러리 모달" },
    { cid: "C12", selector: "#shotEditorDialog", label: "촬영 편집 모달" },
    { cid: "C13", selector: "#dailyDialog", label: "일상 항목 모달" },
    { cid: "C14", selector: "#dailyTimeline", label: "일상 일정 리스트" },
    { cid: "C15", selector: "#dailyDocuments", label: "일상 서류 리스트" },
    { cid: "C16", selector: ".daily-sources", label: "공식 출처" }
  ];

  function enabled() {
    try { return new URLSearchParams(window.location.search).get("debug") === "1"; } catch (_) { return false; }
  }
  if (!enabled()) return;

  function ensureStyle() {
    if (document.getElementById("pc-debug-style")) return;
    var style = document.createElement("style");
    style.id = "pc-debug-style";
    style.textContent = [
      ".pc-badge{position:absolute;top:2px;left:2px;z-index:9999;font:600 10px/1.3 system-ui,sans-serif;",
      "padding:1px 5px;border-radius:4px;background:rgba(0,0,0,.55);color:#ffe066;pointer-events:none;",
      "white-space:nowrap;margin:0;}",
      ".pc-page-badge{position:fixed;top:0;right:0;z-index:10000;font:700 12px/1.4 system-ui,sans-serif;",
      "padding:2px 8px;border-radius:0 0 0 6px;background:rgba(0,0,0,.65);color:#7ee787;pointer-events:none;}"
    ].join("");
    document.head.appendChild(style);
  }

  function currentPage() {
    var hash = window.location.hash || "";
    for (var i = 0; i < PAGES.length; i++) if (PAGES[i].hash === hash) return PAGES[i];
    return PAGES[0];
  }

  function ensurePageBadge() {
    var page = currentPage();
    var el = document.getElementById("pc-page-badge");
    if (!el) {
      el = document.createElement("div");
      el.id = "pc-page-badge";
      el.className = "pc-page-badge";
      document.body.appendChild(el);
    }
    el.textContent = SITE + " " + page.id + " · " + page.label;
  }

  function ensureComponentBadges() {
    COMPONENTS.forEach(function (mapping) {
      var el = document.querySelector(mapping.selector);
      if (!el) return;
      if (el.dataset.cid !== mapping.cid) el.dataset.cid = mapping.cid;
      if (el.querySelector(":scope > .pc-badge[data-cid='" + mapping.cid + "']")) return;
      if (getComputedStyle(el).position === "static") el.style.position = "relative";
      var badge = document.createElement("span");
      badge.className = "pc-badge";
      badge.dataset.cid = mapping.cid;
      badge.textContent = mapping.cid;
      el.insertBefore(badge, el.firstChild);
    });
  }

  function refresh() { ensureStyle(); ensurePageBadge(); ensureComponentBadges(); }

  refresh();
  window.addEventListener("hashchange", refresh);
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(function () { refresh(); }).observe(document.body, { childList: true, subtree: true });
  }
})();
