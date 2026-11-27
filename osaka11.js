(function () {
  "use strict";
  // 11월 오사카 일정 페이지(#osaka11): 문구는 3개 언어를 여기에 두고,
  // 지도·안내 링크 URL은 HTML에 그대로 보존한다 (AGENTS.md).
  // 홈 화면 책장(booklet) 접기/펼치기도 여기서 담당한다.
  const languages = {
    ko: {
      title: "11월 오사카 일정",
      lead: "11월 일본 여행 · 우메다 중심 일정 메모. 각 장소의 지도 링크로 바로 확인할 수 있어요.",
      homeButton: "홈",
      transitButton: "교통 노트",
      navFromTransit: "11월 일정",
      umedaTitle: "우메다역 메모",
      umedaCardTitle: "우메다역은 어려워요",
      umedaCardBody: "역이 크고 출구가 많아 길을 잃기 쉬워요. 이동 전에 지하상가 안내 문서를 미리 확인하세요.",
      umedaGuideLink: "우메다 지하상가 안내 열기",
      planListTitle: "일정",
      mapButton: "지도 열기",
      plans: [
        { title: "아침 · 식사", body: "아침 식사 장소. 하루를 가볍게 시작해요." },
        { title: "유니클로", body: "우메다 쇼핑 · 11월 겨울 옷 준비." },
        { title: "점심 · 함박스테이크 (우버)", body: "함박스테이크 정식 — 밥 · 스테이크 · 에비 · 맥주. 우버(UBER)로 주문." },
        { title: "스시센즈 · 15피스", body: "15피스 스시 세트." },
        { title: "돈키호테", body: "과자 · 생활용품 · 기념품 쇼핑." }
      ],
      p6Title: "편의점 · 살 것",
      p6Items: ["오이시균유 (우유)", "롤케잌 · 생크림"],
      photosTitle: "여행 사진",
      photoSlot: "사진을 넣을 자리"
    },
    en: {
      title: "Osaka · November itinerary",
      lead: "November Japan trip notes centered on Umeda. Each place opens straight from its map link.",
      homeButton: "Home",
      transitButton: "Transit notes",
      navFromTransit: "Nov itinerary",
      umedaTitle: "Umeda Station note",
      umedaCardTitle: "Umeda Station is confusing",
      umedaCardBody: "The station is huge with many exits and easy to get lost. Check the underground-mall guide before moving.",
      umedaGuideLink: "Open the Umeda underground mall guide",
      planListTitle: "Itinerary",
      mapButton: "Open map",
      plans: [
        { title: "Breakfast", body: "Breakfast spot. A light start to the day." },
        { title: "UNIQLO", body: "Shopping in Umeda · warm clothes for November." },
        { title: "Lunch · hamburger steak (Uber)", body: "Hambagu set — rice, steak, ebi shrimp, beer. Order with Uber." },
        { title: "Sushi Senses · 15 pieces", body: "15-piece sushi set." },
        { title: "Don Quijote", body: "Snacks, daily goods, souvenirs." }
      ],
      p6Title: "Convenience store · buy list",
      p6Items: ["Oishi cultured milk (milk)", "Fresh-cream roll cake"],
      photosTitle: "Trip photos",
      photoSlot: "Photo slot"
    },
    vi: {
      title: "Lịch Osaka · tháng 11",
      lead: "Ghi chú chuyến Nhật tháng 11 quanh Umeda. Mỗi địa điểm mở ngay từ liên kết bản đồ.",
      homeButton: "Trang chủ",
      transitButton: "Ghi chú đi lại",
      navFromTransit: "Lịch tháng 11",
      umedaTitle: "Lưu ý ga Umeda",
      umedaCardTitle: "Ga Umeda dễ bị lạc",
      umedaCardBody: "Ga rất lớn, nhiều lối ra nên dễ lạc đường. Xem trước hướng dẫn trung tâm thương mại ngầm trước khi di chuyển.",
      umedaGuideLink: "Mở hướng dẫn chợ ngầm Umeda",
      planListTitle: "Lịch trình",
      mapButton: "Mở bản đồ",
      plans: [
        { title: "Bữa sáng", body: "Điểm ăn sáng. Bắt đầu ngày nhẹ nhàng." },
        { title: "UNIQLO", body: "Mua sắm ở Umeda · quần áo ấm cho tháng 11." },
        { title: "Trưa · hamburger steak (Uber)", body: "Set cơm, steak, tôm ebi, bia. Đặt qua Uber." },
        { title: "Sushi Senses · 15 miếng", body: "Set sushi 15 miếng." },
        { title: "Don Quijote", body: "Bánh kẹo, đồ dùng, quà lưu niệm." }
      ],
      p6Title: "Cửa hàng tiện lợi · danh sách mua",
      p6Items: ["Sữa lên men Oishi (sữa)", "Bánh cuộn kem tươi"],
      photosTitle: "Ảnh chuyến đi",
      photoSlot: "Chỗ đặt ảnh"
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
    document.querySelectorAll(".photo-slot-text").forEach((slot) => { slot.textContent = d.photoSlot; });
    document.querySelectorAll("[data-osaka11-lang]").forEach((button) => {
      button.classList.toggle("active", button.dataset.osaka11Lang === lang);
    });
  }

  $("#chooseOsaka11").addEventListener("click", () => { location.hash = "osaka11"; });
  $("#osaka11Home").addEventListener("click", () => { location.hash = ""; });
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
