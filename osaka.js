(function () {
  "use strict";
  // 오사카 여행 노트: 버스 · 우메다 하비스 · 교통카드 · 표 규칙.
  // 문구는 3개 언어를 여기에 두고, 링크 URL은 HTML에 그대로 보존한다 (AGENTS.md).
  const languages = {
    ko: {
      title: "오사카 버스 · 교통 노트",
      lead: "우메다 하비스(HAVIS) 오사카 중심 이동 메모입니다. 버스 시간과 카드 발급은 현장 안내판에서 다시 확인하세요.",
      busTitle: "버스",
      busOutTitle: "가는 길 · 승차",
      busOutBody: "5번 승차장에서 승차 → 우메다 하비스(HAVIS) 오사카 도착.",
      busBackTitle: "올 때 · 하차",
      busBackBody: "돌아오는 버스 정류장은 아래 지도 링크로 확인합니다.",
      mapButton: "올 때 버스 지도 열기",
      busOutBooking: "갈 때 버스 예약 · KATE",
      busBackBooking: "올 때 버스 예약 · 리무진 티켓",
      havisTitle: "하비스(HAVIS) 오사카",
      marketTitle: "슈퍼마켓",
      marketBody: "하비스 안에 슈퍼마켓이 있고, 요도바시 우메다 지하와 연결되어 있습니다.",
      sushiTitle: "식사",
      sushiBody: "스시 먹기.",
      cardTitle: "교통카드 만들기",
      suicaBody: "스이카(Suica)를 만들어 둔다. 발급은 역 창구·자동발매기 또는 휴대폰 Wallet.",
      icocaBody: "이코카(ICOCA)를 만들어 둔다. JR 서일본 역의 자동발매기에서 발급 가능.",
      rulesTitle: "표 · 카드 구분 규칙",
      rules: [
        ["기차", "승차권(별도 표)이 필요합니다."],
        ["전철", "이코카(ICOCA) · 스이카(Suica)로 탑승할 수 있습니다."],
        ["신칸센", "표를 따로 사야 합니다."]
      ]
    },
    en: {
      title: "Osaka bus & transit notes",
      lead: "Move notes centered on Umeda HAVIS Osaka. Recheck bus times and card issuing locally.",
      busTitle: "Bus",
      busOutTitle: "Outbound · boarding",
      busOutBody: "Board at bay 5 → arrives at Umeda HAVIS Osaka.",
      busBackTitle: "Return · drop-off",
      busBackBody: "Check the return bus stop with the map link below.",
      mapButton: "Open return-bus map",
      busOutBooking: "Outbound bus booking · KATE",
      busBackBooking: "Return bus booking · limousine ticket",
      havisTitle: "HAVIS Osaka",
      marketTitle: "Supermarket",
      marketBody: "A supermarket inside HAVIS, connected to Yodobashi Umeda underground.",
      sushiTitle: "Meal",
      sushiBody: "Eat sushi.",
      cardTitle: "Get a transit card",
      suicaBody: "Get a Suica. Issue at a station counter, ticket machine, or phone Wallet.",
      icocaBody: "Get an ICOCA. Issue at JR West station ticket machines.",
      rulesTitle: "Ticket vs. card rules",
      rules: [
        ["Trains", "A paper ticket (separate fare ticket) is required."],
        ["Metro & private railways", "Tap in with ICOCA or Suica."],
        ["Shinkansen", "Buy a separate ticket."]
      ]
    },
    vi: {
      title: "Ghi chú xe buýt & đi lại Osaka",
      lead: "Ghi chú di chuyển quanh Umeda HAVIS Osaka. Kiểm tra lại giờ buýt và việc phát hành thẻ tại chỗ.",
      busTitle: "Xe buýt",
      busOutTitle: "Chiều đi · lên xe",
      busOutBody: "Lên xe tại bến số 5 → đến Umeda HAVIS Osaka.",
      busBackTitle: "Chiều về · xuống xe",
      busBackBody: "Kiểm tra bến xe buýt chiều về bằng liên kết bản đồ dưới đây.",
      mapButton: "Mở bản đồ xe buýt chiều về",
      busOutBooking: "Đặt xe buýt chiều đi · KATE",
      busBackBooking: "Đặt xe buýt chiều về · vé limousine",
      havisTitle: "HAVIS Osaka",
      marketTitle: "Siêu thị",
      marketBody: "Có siêu thị trong HAVIS, nối với tầng hầm Yodobashi Umeda.",
      sushiTitle: "Bữa ăn",
      sushiBody: "Ăn sushi.",
      cardTitle: "Làm thẻ giao thông",
      suicaBody: "Làm thẻ Suica. Phát hành tại quầy ga, máy bán vé hoặc Wallet trên điện thoại.",
      icocaBody: "Làm thẻ ICOCA. Phát hành tại máy bán vé các ga JR West.",
      rulesTitle: "Quy tắc vé · thẻ",
      rules: [
        ["Tàu hỏa", "Cần vé giấy (vé riêng)."],
        ["Tàu điện · tàu tư nhân", "Có thể dùng thẻ ICOCA hoặc Suica."],
        ["Shinkansen", "Phải mua vé riêng."]
      ]
    }
  };
  const $ = (selector) => document.querySelector(selector);
  let lang = localStorage.getItem("aloha-mv-language-v1") || "ko";

  function dict() { return languages[lang] || languages.ko; }

  function render() {
    const d = dict();
    $("#osakaTitle").textContent = d.title;
    $("#osakaLead").textContent = d.lead;
    $("#osakaBusTitle").textContent = d.busTitle;
    $("#osakaBusOutTitle").textContent = d.busOutTitle;
    $("#osakaBusOutBody").textContent = d.busOutBody;
    $("#osakaBusBackTitle").textContent = d.busBackTitle;
    $("#osakaBusBackBody").textContent = d.busBackBody;
    $("#osakaMapLink").textContent = d.mapButton;
    $("#osakaBusOutLink").textContent = d.busOutBooking;
    $("#osakaBusBackLink").textContent = d.busBackBooking;
    $("#osakaHavisTitle").textContent = d.havisTitle;
    $("#osakaMarketTitle").textContent = d.marketTitle;
    $("#osakaMarketBody").textContent = d.marketBody;
    $("#osakaSushiTitle").textContent = d.sushiTitle;
    $("#osakaSushiBody").textContent = d.sushiBody;
    $("#osakaCardTitle").textContent = d.cardTitle;
    $("#osakaSuicaBody").textContent = d.suicaBody;
    $("#osakaIcocaBody").textContent = d.icocaBody;
    $("#osakaRulesTitle").textContent = d.rulesTitle;
    const list = $("#osakaRules");
    list.replaceChildren();
    d.rules.forEach((pair) => {
      const item = document.createElement("li");
      const label = document.createElement("strong");
      label.textContent = pair[0];
      item.append(label, document.createTextNode(pair[1]));
      list.append(item);
    });
    document.querySelectorAll("[data-osaka-lang]").forEach((button) => {
      button.classList.toggle("active", button.dataset.osakaLang === lang);
    });
  }

  $("#chooseOsaka").addEventListener("click", () => { location.hash = "osaka"; });
  $("#osakaHome").addEventListener("click", () => { location.hash = ""; });
  $("#osakaTravel").addEventListener("click", () => { location.hash = "travel"; });
  document.querySelectorAll("[data-osaka-lang]").forEach((button) => button.addEventListener("click", () => {
    lang = button.dataset.osakaLang;
    localStorage.setItem("aloha-mv-language-v1", lang);
    render();
  }));
  window.addEventListener("hashchange", render);
  render();
})();
