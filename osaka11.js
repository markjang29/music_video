(function () {
  "use strict";
  // 11월 오사카 일정 페이지(#osaka11): 문구는 3개 언어를 여기에 두고,
  // 지도·안내 링크 URL은 HTML에 그대로 보존한다 (AGENTS.md).
  // 홈 화면 책장(booklet) 접기/펼치기도 여기서 담당한다.
  const languages = {
    ko: {
      title: "11월 오사카 일정",
      lead: "11월 일본 여행 · 우메다 중심 일정 메모. 각 장소의 지도 링크로 바로 확인할 수 있어요.",
      homeButton: "책장",
      transitButton: "교통 노트",
      navFromTransit: "11월 일정",
      nowLabel: "현재 여행",
      pastLabel: "이전 이력",
      quickLabel: "바로가기",
      sideOsaka: "📍 11월 오사카 · 11/28–12/1",
      sideFukuoka: "후쿠오카 · MV 촬영",
      sideTransit: "🚌 교통 노트",
      sideDaily: "💍 일상 · 혼인 준비",
      overviewTitle: "예약 · 티켓",
      ovFlightTitle: "✈️ 항공 · 진에어",
      ovFlightBody: "11/28(토) LJ0329 인천(ICN) → 간사이(KIX) · 2명 · 발권 완료. 스케줄 변경 안내: 이륙 13:45 · 착륙 15:35.",
      ovHotelTitle: "🏨 숙소 · 3박",
      ovHotel1: "11/28–29 뉴 한큐 오사카 액센스 (우메다)",
      ovHotel2: "11/29–30 콘래드 오사카",
      ovHotel3: "11/30–12/1 더블트리 바이 힐튼 오사카 성",
      ovBusTitle: "🚌 귀국 버스",
      ovBusBody: "12/1(화) 10:30 텐만바시역 → 간사이공항 제1터미널 · 01호차 · 2명 · 티켓 구입 완료.",
      ovSushiTitle: "🍣 스시센즈 본점 (오사카역 앞)",
      ovSushiBody: "11/28(토) 저녁 8:30 · 2명 예약 완료.",
      umedaTitle: "우메다역 메모",
      umedaCardTitle: "우메다역은 어려워요",
      umedaCardBody: "역이 크고 출구가 많아 길을 잃기 쉬워요. 이동 전에 지하상가 안내 문서를 미리 확인하세요.",
      umedaGuideLink: "우메다 지하상가 안내 열기",
      planListTitle: "일정",
      mapButton: "지도 열기",
      plans: [
        { title: "아침 · 식사", body: "신파치 식당 · 한큐 우메다점 (시바타 1-5-14). 아침 식사로 하루를 가볍게 시작해요." },
        { title: "유니클로", body: "유니클로 LINKS UMEDA (오후카초 1) · 11월 겨울 옷 준비." },
        { title: "점심 · 함박스테이크 (우버)", body: "함박스테이크 정식 — 밥 · 스테이크 · 에비 · 맥주. 그릴캐피탈 토요테이 (한큐 우메다 본점)까지 우버로." },
        { title: "스시센즈 · 15피스", body: "15피스 스시 세트 · 11/28(토) 저녁 8:30 예약. 식사 후 지도의 장소(키요리토 · 굴 구이)로 2차." },
        { title: "돈키호테", body: "돈키호테 우메다 본점 (코마츠바라초 4-16) · 과자 · 생활용품 · 기념품 쇼핑." }
      ],
      p6Title: "편의점 · 살 것",
      p6Items: ["오이시균유 (우유)", "롤케잌 · 생크림"],
      photosTitle: "여행 사진",
      photoCaptions: [
        "항공 · 내 여행 발권 내역",
        "항공 · 진에어 스케줄 변경 안내",
        "호텔 · 뉴 한큐 액센스 예약 확인",
        "호텔 · 뉴 한큐 액센스 상세",
        "호텔 · 콘래드 오사카 11/29–30",
        "호텔 · 더블트리 오사카 성 11/30–12/1",
        "스시센즈 · 예약 이메일",
        "귀국 버스 티켓 · 12/1 10:30 텐만바시역",
        "귀국 버스 승차장 지도"
      ]
    },
    en: {
      title: "Osaka · November itinerary",
      lead: "November Japan trip notes centered on Umeda. Each place opens straight from its map link.",
      homeButton: "Bookshelf",
      transitButton: "Transit notes",
      navFromTransit: "Nov itinerary",
      nowLabel: "Current trip",
      pastLabel: "Past trips",
      quickLabel: "Shortcuts",
      sideOsaka: "📍 Osaka Nov · 11/28–12/1",
      sideFukuoka: "Fukuoka · MV shoot",
      sideTransit: "🚌 Transit notes",
      sideDaily: "💍 Daily · marriage prep",
      overviewTitle: "Bookings · tickets",
      ovFlightTitle: "✈️ Flight · Jin Air",
      ovFlightBody: "11/28 (Sat) LJ0329 ICN → KIX · 2 guests · ticketed. Schedule change: depart 13:45 · arrive 15:35.",
      ovHotelTitle: "🏨 Hotels · 3 nights",
      ovHotel1: "11/28–29 Hotel New Hankyu Osaka Annex (Umeda)",
      ovHotel2: "11/29–30 Conrad Osaka",
      ovHotel3: "11/30–12/1 DoubleTree by Hilton Osaka Castle",
      ovBusTitle: "🚌 Return bus",
      ovBusBody: "12/1 (Tue) 10:30 Temmabashi Sta. → Kansai Airport T1 · car 01 · 2 guests · e-ticket purchased.",
      ovSushiTitle: "🍣 Sushi Sens main branch (by Osaka Sta.)",
      ovSushiBody: "11/28 (Sat) 8:30 PM · reserved for 2.",
      umedaTitle: "Umeda Station note",
      umedaCardTitle: "Umeda Station is confusing",
      umedaCardBody: "The station is huge with many exits and easy to get lost. Check the underground-mall guide before moving.",
      umedaGuideLink: "Open the Umeda underground mall guide",
      planListTitle: "Itinerary",
      mapButton: "Open map",
      plans: [
        { title: "Breakfast", body: "Shinpachi Shokudo · Hankyu Umeda (Shibata 1-5-14). A light start to the day." },
        { title: "UNIQLO", body: "UNIQLO LINKS UMEDA (Ofukacho 1) · warm clothes for November." },
        { title: "Lunch · hamburger steak (Uber)", body: "Hambagu set — rice, steak, ebi shrimp, beer. Uber to Grill Capital Toyotei (Hankyu Umeda main store)." },
        { title: "Sushi Senses · 15 pieces", body: "15-piece sushi set · reserved 11/28 (Sat) 8:30 PM. Round 2 after sushi at the mapped spot (Kiyorito oyster grill)." },
        { title: "Don Quijote", body: "Don Quijote Umeda main store (Komatsubaracho 4-16) · snacks, daily goods, souvenirs." }
      ],
      p6Title: "Convenience store · buy list",
      p6Items: ["Oishi cultured milk (milk)", "Fresh-cream roll cake"],
      photosTitle: "Trip photos",
      photoCaptions: [
        "Flight · my-trip ticketing",
        "Flight · Jin Air schedule-change notice",
        "Hotel · New Hankyu Annex confirmation",
        "Hotel · New Hankyu Annex details",
        "Hotel · Conrad Osaka 11/29–30",
        "Hotel · DoubleTree Osaka Castle 11/30–12/1",
        "Sushi Sens · reservation email",
        "Return bus e-ticket · 12/1 10:30 Temmabashi",
        "Return bus stop map"
      ]
    },
    vi: {
      title: "Lịch Osaka · tháng 11",
      lead: "Ghi chú chuyến Nhật tháng 11 quanh Umeda. Mỗi địa điểm mở ngay từ liên kết bản đồ.",
      homeButton: "Kệ sách",
      transitButton: "Ghi chú đi lại",
      navFromTransit: "Lịch tháng 11",
      nowLabel: "Chuyến hiện tại",
      pastLabel: "Chuyến trước",
      quickLabel: "Lối tắt",
      sideOsaka: "📍 Osaka T11 · 28/11–1/12",
      sideFukuoka: "Fukuoka · quay MV",
      sideTransit: "🚌 Ghi chú đi lại",
      sideDaily: "💍 Đời sống · chuẩn bị kết hôn",
      overviewTitle: "Đặt chỗ · vé",
      ovFlightTitle: "✈️ Chuyến bay · Jin Air",
      ovFlightBody: "28/11 (T7) LJ0329 ICN → KIX · 2 khách · đã xuất vé. Thay đổi lịch: cất cánh 13:45 · hạ cánh 15:35.",
      ovHotelTitle: "🏨 Khách sạn · 3 đêm",
      ovHotel1: "28–29/11 Hotel New Hankyu Osaka Annex (Umeda)",
      ovHotel2: "29–30/11 Conrad Osaka",
      ovHotel3: "30/11–1/12 DoubleTree by Hilton Osaka Castle",
      ovBusTitle: "🚌 Xe buýt về nước",
      ovBusBody: "1/12 (T3) 10:30 ga Temmabashi → sân bay Kansai T1 · toa 01 · 2 khách · đã mua vé.",
      ovSushiTitle: "🍣 Sushi Sens chi nhánh chính (gần ga Osaka)",
      ovSushiBody: "28/11 (T7) 20:30 · đã đặt chỗ cho 2 người.",
      umedaTitle: "Lưu ý ga Umeda",
      umedaCardTitle: "Ga Umeda dễ bị lạc",
      umedaCardBody: "Ga rất lớn, nhiều lối ra nên dễ lạc đường. Xem trước hướng dẫn trung tâm thương mại ngầm trước khi di chuyển.",
      umedaGuideLink: "Mở hướng dẫn chợ ngầm Umeda",
      planListTitle: "Lịch trình",
      mapButton: "Mở bản đồ",
      plans: [
        { title: "Bữa sáng", body: "Shinpachi Shokudo · Hankyu Umeda (Shibata 1-5-14). Bắt đầu ngày nhẹ nhàng." },
        { title: "UNIQLO", body: "UNIQLO LINKS UMEDA (Ofukacho 1) · quần áo ấm cho tháng 11." },
        { title: "Trưa · hamburger steak (Uber)", body: "Set cơm, steak, tôm ebi, bia. Uber đến Grill Capital Toyotei (Hankyu Umeda bản chính)." },
        { title: "Sushi Senses · 15 miếng", body: "Set sushi 15 miếng · đặt 28/11 (T7) 20:30. Sau sushi sang địa điểm trên bản đồ (Kiyorito — hàu nướng) chặng 2." },
        { title: "Don Quijote", body: "Don Quijote Umeda bản chính (Komatsubaracho 4-16) · bánh kẹo, đồ dùng, quà lưu niệm." }
      ],
      p6Title: "Cửa hàng tiện lợi · danh sách mua",
      p6Items: ["Sữa lên men Oishi (sữa)", "Bánh cuộn kem tươi"],
      photosTitle: "Ảnh chuyến đi",
      photoCaptions: [
        "Vé máy bay · thông tin xuất vé",
        "Vé máy bay · thông báo đổi lịch Jin Air",
        "Khách sạn · xác nhận New Hankyu Annex",
        "Khách sạn · chi tiết New Hankyu Annex",
        "Khách sạn · Conrad Osaka 29–30/11",
        "Khách sạn · DoubleTree Osaka Castle 30/11–1/12",
        "Sushi Sens · email đặt chỗ",
        "Vé xe buýt về · 1/12 10:30 ga Temmabashi",
        "Bản đồ điểm lên xe buýt về"
      ]
    }
  };
  const $ = (selector) => document.querySelector(selector);
  let lang = localStorage.getItem("aloha-mv-language-v1") || "ko";

  function dict() { return languages[lang] || languages.ko; }

  function render() {
    const d = dict();
    $("#osaka11Title").textContent = d.title;
    $("#osaka11Lead").textContent = d.lead;
    $("#osaka11Home").textContent = d.homeButton;
    $("#osaka11Transit").textContent = d.transitButton;
    $("#osakaPlanLink").textContent = d.navFromTransit;
    $("#tsNowLabel").textContent = d.nowLabel;
    $("#tsPastLabel").textContent = d.pastLabel;
    $("#tsQuickLabel").textContent = d.quickLabel;
    $("#tsOsakaName").textContent = d.sideOsaka;
    $("#tsFukuokaName").textContent = d.sideFukuoka;
    $("#tsTransitName").textContent = d.sideTransit;
    $("#tsDailyName").textContent = d.sideDaily;
    $("#osaka11OverviewTitle").textContent = d.overviewTitle;
    $("#ovFlightTitle").textContent = d.ovFlightTitle;
    $("#ovFlightBody").textContent = d.ovFlightBody;
    $("#ovHotelTitle").textContent = d.ovHotelTitle;
    $("#ovHotel1").textContent = d.ovHotel1;
    $("#ovHotel2").textContent = d.ovHotel2;
    $("#ovHotel3").textContent = d.ovHotel3;
    $("#ovBusTitle").textContent = d.ovBusTitle;
    $("#ovBusBody").textContent = d.ovBusBody;
    $("#ovSushiTitle").textContent = d.ovSushiTitle;
    $("#ovSushiBody").textContent = d.ovSushiBody;
    $("#umedaTitle").textContent = d.umedaTitle;
    $("#umedaCardTitle").textContent = d.umedaCardTitle;
    $("#umedaCardBody").textContent = d.umedaCardBody;
    $("#umedaGuideLink").textContent = d.umedaGuideLink;
    $("#planListTitle").textContent = d.planListTitle;
    d.plans.forEach((plan, index) => {
      $(`#p${index + 1}Title`).textContent = plan.title;
      $(`#p${index + 1}Body`).textContent = plan.body;
      $(`#p${index + 1}Map`).textContent = d.mapButton;
    });
    $("#p6Title").textContent = d.p6Title;
    $("#p6Item1").textContent = d.p6Items[0];
    $("#p6Item2").textContent = d.p6Items[1];
    $("#osaka11PhotosTitle").textContent = d.photosTitle;
    d.photoCaptions.forEach((caption, index) => {
      const el = $(`#photoCap${index + 1}`);
      if (el) el.textContent = caption;
    });
    document.querySelectorAll("[data-osaka11-lang]").forEach((button) => {
      button.classList.toggle("active", button.dataset.osaka11Lang === lang);
    });
  }

  $("#chooseOsaka11").addEventListener("click", () => { location.hash = "osaka11"; });
  $("#osaka11Home").addEventListener("click", () => { location.hash = "shelf"; });
  $("#tsOsaka").addEventListener("click", () => { location.hash = "osaka11"; });
  $("#tsFukuoka").addEventListener("click", () => { location.hash = "travel"; });
  $("#tsTransit").addEventListener("click", () => { location.hash = "osaka"; });
  $("#tsDaily").addEventListener("click", () => { location.hash = "daily"; });
  $("#osaka11Transit").addEventListener("click", () => { location.hash = "osaka"; });
  $("#osakaPlanLink").addEventListener("click", () => { location.hash = "osaka11"; });
  document.querySelectorAll("[data-osaka11-lang]").forEach((button) => button.addEventListener("click", () => {
    lang = button.dataset.osaka11Lang;
    localStorage.setItem("aloha-mv-language-v1", lang);
    render();
  }));
  // 홈 책장: 책 등(spine)을 누르면 책자를 접거나 펼친다. 접힌 채 보관 가능.
  document.querySelectorAll(".booklet-spine").forEach((spine) => spine.addEventListener("click", () => {
    const booklet = spine.closest(".booklet");
    const open = booklet.classList.toggle("open");
    spine.setAttribute("aria-expanded", String(open));
  }));
  window.addEventListener("hashchange", render);
  render();
})();
