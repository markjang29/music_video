(function () {
  "use strict";
  // 11월 오사카 일정(#osaka11): 후쿠오카 앱 양식(사이드바 날짜 목록 + day 히어로 + 타임라인)을 따른다.
  // 문구는 3개 언어를 여기에 두고, 지도·예약 링크 URL은 HTML에 그대로 보존한다 (AGENTS.md).
  const languages = {
    ko: {
      title: "11월 오사카",
      lead: "11/28(토) ~ 12/1(화) · 3박4일 · 우메다 중심. 왼쪽에서 날짜를 고르면 그날 일정만 간결히 떠요.",
      homeButton: "책장",
      transitButton: "교통 노트",
      navFromTransit: "11월 일정",
      nowLabel: "현재 여행",
      pastLabel: "이전 이력",
      quickLabel: "바로가기",
      sideFukuoka: "후쿠오카 · MV 촬영",
      sideTransit: "🚌 교통 노트",
      sideDaily: "💍 일상 · 혼인 준비",
      badgeTomorrow: "D-1 내일",
      badgeToday: "오늘",
      heroBadges: ["2명", "3박 4일", "우메다 중심"],
      sidebarDays: [
        { date: "11/28", name: "도착 · 첫 저녁" },
        { date: "11/29", name: "오사카 시내" },
        { date: "11/30", name: "호텔 이동" },
        { date: "12/01", name: "귀국" }
      ],
      days: [
        {
          eyebrow: "DAY 1 · 11/28 토",
          title: "도착과 첫 저녁",
          note: "착륙 15:35 → 버스로 우메다 → 체크인 → 20:30 스시 예약",
          items: [
            { time: "13:45", title: "✈️ 진에어 LJ0329 이륙", body: "인천(ICN) → 간사이(KIX) 15:35 착륙 · 스케줄 변경 반영됨 · 2명" },
            { time: "15:35~", title: "🚌 공항 → 우메다 버스", body: "출국장 F 앞 5번 승차장 승차 → 우메다 하비스(HAVIS) 하차 · 편도 1,800엔 · 10~15분 간격 · 소요 약 1시간 · 자세한 흐름은 아래 루트 가이드", cta: "버스 예약 · KATE" },
            { time: "17:00~", title: "🏨 뉴 한큐 오사카 액센스 체크인", body: "15:00부터 체크인 · 우메다 도보권 · 24시간 프런트 · 무료 짐 보관 · 11/28–29 1박" },
            { time: "20:30", title: "🍣 저녁 · 스시센즈 본점 (오사카역 앞)", body: "15피스 세트 · 2명 예약 완료 · 예약 이메일로 시간 재확인" },
            { time: "밤", title: "🦪 2차 · 키요리토 (굴 구이)", body: "스시센즈에서 도보 이동 · 우메다 시바타쪽", cta: "지도 열기" }
          ]
        },
        {
          eyebrow: "DAY 2 · 11/29 일",
          title: "오사카 시내 하루",
          note: "아침 식사 → 유니클로 → 함박 점심(우버) → 돈키호테 → 콘래드 체크인",
          items: [
            { time: "아침", title: "🍳 아침 · 신파치 식당 (한큐 우메다점)", body: "시바타 1-5-14 · 숙소에서 도보", cta: "지도 열기" },
            { time: "오전", title: "🛍 유니클로 LINKS UMEDA", body: "오후카초 1 · 겨울 옷 준비", cta: "지도 열기" },
            { time: "점심", title: "🥩 함박스테이크 (우버)", body: "그릴캐피탈 토요테이 · 한큐 우메다 본점 · 밥 · 스테이크 · 에비 · 맥주", cta: "지도 열기" },
            { time: "오후", title: "🛒 돈키호테 우메다 본점", body: "코마츠바라초 4-16 · 과자 · 생활용품 · 기념품", cta: "지도 열기" },
            { time: "저녁", title: "🏪 편의점", body: "오이시균유(우유) · 생크림 롤케잌" },
            { time: "15:00~", title: "🏨 콘래드 오사카 체크인", body: "뉴한큐 체크아웃(12:00 전) 후 이동 · 짐은 뉴한큐 프런트에 맡겨두고 다녀오기(무료 짐 보관) · 11/29–30 1박" }
          ]
        },
        {
          eyebrow: "DAY 3 · 11/30 월",
          title: "호텔 이동 · 자유 일정",
          note: "콘래드 체크아웃 → 더블트리(오사카성 옆) 체크인",
          items: [
            { time: "12:00 전", title: "🏨 콘래드 오사카 체크아웃", body: "짐은 프런트에 맡기고 자유롭게 시내에서 시간 보내기" },
            { time: "15:00~", title: "🏨 더블트리 오사카성 체크인", body: "11/30–12/1 1박 · 오사카성 바로 옆 · 텐만바시(귀국 버스 승차장)와 가까워 마지막 날 이동이 편해요" }
          ]
        },
        {
          eyebrow: "DAY 4 · 12/1 화",
          title: "귀국",
          note: "아침 일찍 체크아웃 → 10:30 버스 → 간사이공항",
          items: [
            { time: "아침", title: "🧳 더블트리 체크아웃", body: "버스가 10:30 출발이라 아침 일찍 짐 챙기기" },
            { time: "10:30", title: "🚌 귀국 버스", body: "텐만바시역 → 간사이공항 제1터미널 · 01호차 · 2명 · 티켓 구입 완료 · 짐을 맡기면 받는 짐표를 공항에서 제출해 짐 찾기", cta: "승차장 지도", cta2: "티켓 확인" },
            { time: "오후", title: "✈️ 간사이공항 → 인천", body: "출국 심사 · 면세 후 귀국" }
          ]
        }
      ],
      helpTitle: "💡 우메다역에서 안 헤매는 법",
      tips: [
        "이동 전에 목적지의 '출구 번호'를 먼저 확인하세요 — 우메다는 출구까지 정해야 길이 보여요.",
        "요도바시 · 하비스는 지하로 연결돼요 — 짐이 많거나 비가 와도 지하로 이동하세요.",
        "한큐 · JR · 지하철은 게이트가 모두 달라요 — 환승은 밖으로 나가지 말고 지하 도보로.",
        "길을 잃으면 요도바시나 그랜드 프론트를 랜드마크로 잡고 위치를 다시 확인하세요."
      ],
      helpLink: "우메다 지하상가 상세 안내 보기",
      routeTitle: "🧭 도착 루트 따라가기 · 간사이공항 → 뉴한큐 액센스",
      routeSteps: [
        "입국 심사와 수하물 찾기 후, 1층 출국장 F 앞 5번 승차장으로 — 우메다행은 모두 여기서 탑니다.",
        "승차장 앞 매표소 C에서 티켓 구입(키오스크 한국어 지원 · 편도 1,800엔). KATE 온라인 예약분이 있으면 그 티켓으로 바로 탑승. 둘이라면 한 명은 줄을 서고 한 명은 티켓을 사세요 — 우메다행이 가장 붐비는 노선이에요.",
        "티켓은 당일 시간 무관 오픈티켓이라 한 대 놓쳐도 다음 버스로 탈 수 있어요(10~15분 간격).",
        "짐을 싣고 짐표를 꼭 받으세요 — 내릴 때 제출해야 짐을 찾을 수 있어요. 맡길 때 목적지를 물어보니 '뉴한큐(New Hankyu)'라고 말하면 호텔 쪽 정류장으로 실어 줍니다.",
        "약 50~60분 승차 후 우메다 하차 — 예약 정류장은 하비스 오사카(옛 Herbis)며, 노선에 따라 뉴한큐 호텔에도 정차합니다.",
        "뉴한큐 액센스 = 시바타 1-8-1 · 오사카역 도보 530m. 하차 지점에서 도보 5~10분이면 체크인(15:00부터). 위치가 헷갈리면 아래 호텔 지도를 열고 따라가세요."
      ],
      routeBlogLabel: "출처 · 간사이공항→우메다 버스 후기 (네이버)",
      routeHotelMapLabel: "호텔 지도 열기",
      ticketsTitle: "🎫 예약 · 티켓 원본 (9장)",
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
      title: "Osaka · November",
      lead: "11/28 (Sat) – 12/1 (Tue) · 3 nights centered on Umeda. Pick a date on the left to see just that day.",
      homeButton: "Bookshelf",
      transitButton: "Transit notes",
      navFromTransit: "Nov itinerary",
      nowLabel: "Current trip",
      pastLabel: "Past trips",
      quickLabel: "Shortcuts",
      sideFukuoka: "Fukuoka · MV shoot",
      sideTransit: "🚌 Transit notes",
      sideDaily: "💍 Daily · marriage prep",
      badgeTomorrow: "D-1 tomorrow",
      badgeToday: "Today",
      heroBadges: ["2 guests", "3 nights", "Umeda base"],
      sidebarDays: [
        { date: "11/28", name: "Arrival · first dinner" },
        { date: "11/29", name: "Osaka city day" },
        { date: "11/30", name: "Hotel move" },
        { date: "12/01", name: "Departure" }
      ],
      days: [
        {
          eyebrow: "DAY 1 · 11/28 Sat",
          title: "Arrival & first dinner",
          note: "Land 15:35 → bus to Umeda → check-in → 8:30 PM sushi",
          items: [
            { time: "13:45", title: "✈️ Jin Air LJ0329 departs", body: "ICN → KIX, lands 15:35 · schedule change applied · 2 guests" },
            { time: "15:35~", title: "🚌 Airport → Umeda bus", body: "Board at bay 5 (exit hall F) → alight at Umeda HAVIS · ¥1,800 one-way · every 10–15 min · about 1 hour · see the route guide below", cta: "Bus booking · KATE" },
            { time: "17:00~", title: "🏨 Hotel New Hankyu Annex check-in", body: "From 15:00 · walkable to Umeda · 24h front desk · free luggage storage · 11/28–29" },
            { time: "20:30", title: "🍣 Dinner · Sushi Sens main branch (by Osaka Sta.)", body: "15-piece set · reserved for 2 · recheck the time in the email" },
            { time: "Night", title: "🦪 Round 2 · Kiyorito (oyster grill)", body: "Walk from Sushi Sens · Umeda Shibata side", cta: "Open map" }
          ]
        },
        {
          eyebrow: "DAY 2 · 11/29 Sun",
          title: "Osaka city day",
          note: "Breakfast → UNIQLO → hambagu lunch (Uber) → Don Quijote → Conrad check-in",
          items: [
            { time: "Morning", title: "🍳 Breakfast · Shinpachi Shokudo (Hankyu Umeda)", body: "Shibata 1-5-14 · walk from the hotel", cta: "Open map" },
            { time: "AM", title: "🛍 UNIQLO LINKS UMEDA", body: "Ofukacho 1 · warm clothes", cta: "Open map" },
            { time: "Lunch", title: "🥩 Hamburger steak (Uber)", body: "Grill Capital Toyotei · Hankyu Umeda main store · rice, steak, ebi, beer", cta: "Open map" },
            { time: "PM", title: "🛒 Don Quijote Umeda main store", body: "Komatsubaracho 4-16 · snacks, goods, souvenirs", cta: "Open map" },
            { time: "Evening", title: "🏪 Convenience store", body: "Oishi cultured milk · fresh-cream roll cake" },
            { time: "15:00~", title: "🏨 Conrad Osaka check-in", body: "After New Hankyu checkout (by 12:00) · leave bags at the New Hankyu front desk (free storage) · 11/29–30" }
          ]
        },
        {
          eyebrow: "DAY 3 · 11/30 Mon",
          title: "Hotel move · free day",
          note: "Conrad checkout → DoubleTree (by Osaka Castle) check-in",
          items: [
            { time: "by 12:00", title: "🏨 Conrad Osaka checkout", body: "Leave bags at the front desk and enjoy the city" },
            { time: "15:00~", title: "🏨 DoubleTree Osaka Castle check-in", body: "11/30–12/1 · right by Osaka Castle · close to Temmabashi (return-bus stop), easy on the last morning" }
          ]
        },
        {
          eyebrow: "DAY 4 · 12/1 Tue",
          title: "Departure",
          note: "Early checkout → 10:30 bus → Kansai Airport",
          items: [
            { time: "Morning", title: "🧳 DoubleTree checkout", body: "The bus leaves 10:30, so pack up early" },
            { time: "10:30", title: "🚌 Return bus", body: "Temmabashi Sta. → Kansai Airport T1 · car 01 · 2 guests · e-ticket purchased · hand in the luggage tag to collect bags at the airport", cta: "Stop map", cta2: "Check ticket" },
            { time: "PM", title: "✈️ Kansai Airport → Incheon", body: "Departures and duty-free, then home" }
          ]
        }
      ],
      helpTitle: "💡 Don't get lost in Umeda Station",
      tips: [
        "Check your destination's exit number first — in Umeda, the exit decides the route.",
        "Yodobashi and HAVIS connect underground — move below ground with luggage or rain.",
        "Hankyu, JR and the subway have separate gates — transfer via underground walkways, not outside.",
        "If lost, use Yodobashi or Grand Front as landmarks to reorient."
      ],
      helpLink: "Open the Umeda underground-mall guide",
      routeTitle: "🧭 Arrival route walkthrough · KIX → New Hankyu Annex",
      routeSteps: [
        "After immigration and baggage claim, head to bay 5 in front of exit hall F on the 1st floor — every Umeda bus boards there.",
        "Buy tickets at counter C by the bay (kiosks support Korean · ¥1,800 one-way). With a KATE online booking, board with that ticket. Split up — one queues, one buys — Umeda is the busiest route.",
        "Tickets are open tickets valid for any departure that day, so a missed bus just means the next one (every 10–15 min).",
        "Take a luggage tag when loading bags — you must hand it over to collect them on arrival. Staff ask your destination: say 'New Hankyu' and they load for the hotel stop.",
        "Ride about 50–60 minutes to Umeda — your stop is HAVIS Osaka (formerly Herbis); some runs also stop at New Hankyu Hotel.",
        "New Hankyu Annex = 1-8-1 Shibata · 530 m from Osaka Station. A 5–10 minute walk from the drop-off; check-in from 15:00. If unsure, open the hotel map below and follow it."
      ],
      routeBlogLabel: "Source · KIX→Umeda bus review (Naver)",
      routeHotelMapLabel: "Open hotel map",
      ticketsTitle: "🎫 Booking & ticket originals (9)",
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
      title: "Osaka · tháng 11",
      lead: "28/11 (T7) – 1/12 (T3) · 3 đêm quanh Umeda. Chọn ngày bên trái để xem lịch trình ngày đó.",
      homeButton: "Kệ sách",
      transitButton: "Ghi chú đi lại",
      navFromTransit: "Lịch tháng 11",
      nowLabel: "Chuyến hiện tại",
      pastLabel: "Chuyến trước",
      quickLabel: "Lối tắt",
      sideFukuoka: "Fukuoka · quay MV",
      sideTransit: "🚌 Ghi chú đi lại",
      sideDaily: "💍 Đời sống · chuẩn bị kết hôn",
      badgeTomorrow: "D-1 ngày mai",
      badgeToday: "Hôm nay",
      heroBadges: ["2 người", "3 đêm", "Umeda là trung tâm"],
      sidebarDays: [
        { date: "28/11", name: "Đến · bữa tối đầu" },
        { date: "29/11", name: "Trong thành phố" },
        { date: "30/11", name: "Đổi khách sạn" },
        { date: "01/12", name: "Về nước" }
      ],
      days: [
        {
          eyebrow: "NGÀY 1 · 28/11 T7",
          title: "Đến nơi & bữa tối đầu",
          note: "Hạ cánh 15:35 → buýt về Umeda → nhận phòng → sushi 20:30",
          items: [
            { time: "13:45", title: "✈️ Jin Air LJ0329 cất cánh", body: "ICN → KIX, hạ cánh 15:35 · đã áp dụng thay đổi lịch · 2 người" },
            { time: "15:35~", title: "🚌 Buýt sân bay → Umeda", body: "Lên xe tại bến 5 (sảnh F) → xuống tại Umeda HAVIS · 1.800 yên một chiều · 10–15 phút/chuyến · khoảng 1 giờ · xem hướng dẫn lộ trình bên dưới", cta: "Đặt buýt · KATE" },
            { time: "17:00~", title: "🏨 Nhận phòng Hotel New Hankyu Annex", body: "Từ 15:00 · đi bộ tới Umeda · lễ tân 24h · giữ hành lý miễn phí · 28–29/11" },
            { time: "20:30", title: "🍣 Tối · Sushi Sens bản chính (gần ga Osaka)", body: "Set 15 miếng · đặt chỗ 2 người · xem lại giờ trong email" },
            { time: "Tối", title: "🦪 Chặng 2 · Kiyorito (hàu nướng)", body: "Đi bộ từ Sushi Sens · phía Shibata, Umeda", cta: "Mở bản đồ" }
          ]
        },
        {
          eyebrow: "NGÀY 2 · 29/11 CN",
          title: "Một ngày ở Osaka",
          note: "Sáng → UNIQLO → trưa hamburger (Uber) → Don Quijote → nhận phòng Conrad",
          items: [
            { time: "Sáng", title: "🍳 Bữa sáng · Shinpachi Shokudo (Hankyu Umeda)", body: "Shibata 1-5-14 · đi bộ từ khách sạn", cta: "Mở bản đồ" },
            { time: "Sáng", title: "🛍 UNIQLO LINKS UMEDA", body: "Ofukacho 1 · quần áo ấm", cta: "Mở bản đồ" },
            { time: "Trưa", title: "🥩 Hamburger steak (Uber)", body: "Grill Capital Toyotei · Hankyu Umeda bản chính · cơm, steak, tôm ebi, bia", cta: "Mở bản đồ" },
            { time: "Chiều", title: "🛒 Don Quijote Umeda bản chính", body: "Komatsubaracho 4-16 · bánh kẹo, đồ dùng, quà", cta: "Mở bản đồ" },
            { time: "Tối", title: "🏪 Cửa hàng tiện lợi", body: "Sữa lên men Oishi · bánh cuộn kem tươi" },
            { time: "15:00~", title: "🏨 Nhận phòng Conrad Osaka", body: "Sau khi trả phòng New Hankyu (trước 12:00) · gửi hành lý ở lễ tân New Hankyu (miễn phí) · 29–30/11" }
          ]
        },
        {
          eyebrow: "NGÀY 3 · 30/11 T2",
          title: "Đổi khách sạn · tự do",
          note: "Trả phòng Conrad → nhận phòng DoubleTree (cạnh Osaka Castle)",
          items: [
            { time: "trước 12:00", title: "🏨 Trả phòng Conrad Osaka", body: "Gửi hành lý ở lễ tân rồi đi chơi tự do" },
            { time: "15:00~", title: "🏨 Nhận phòng DoubleTree Osaka Castle", body: "30/11–1/12 · sát Osaka Castle · gần ga Temmabashi (bến buýt về) nên sáng cuối nhẹ nhàng" }
          ]
        },
        {
          eyebrow: "NGÀY 4 · 1/12 T3",
          title: "Về nước",
          note: "Trả phòng sớm → buýt 10:30 → sân bay Kansai",
          items: [
            { time: "Sáng", title: "🧳 Trả phòng DoubleTree", body: "Buýt chạy 10:30 nên dậy sớm dọn hành lý" },
            { time: "10:30", title: "🚌 Buýt về nước", body: "Ga Temmabashi → sân bay Kansai T1 · toa 01 · 2 người · đã mua vé · nộp thẻ hành lý ở sân bay để nhận vali", cta: "Bản đồ bến xe", cta2: "Kiểm tra vé" },
            { time: "Chiều", title: "✈️ Sân bay Kansai → Incheon", body: "Thủ tục xuất cảnh, miễn thuế rồi về" }
          ]
        }
      ],
      helpTitle: "💡 Không bị lạc trong ga Umeda",
      tips: [
        "Xem trước số lối ra của điểm đến — ở Umeda, lối ra quyết định đường đi.",
        "Yodobashi và HAVIS nối nhau tầng hầm — có hành lý hay trời mưa cứ đi ngầm.",
        "Hankyu, JR và tàu điện có cổng khác nhau — chuyển tuyến bằng đường ngầm, đừng ra ngoài.",
        "Nếu lạc, lấy Yodobashi hoặc Grand Front làm mốc định vị lại."
      ],
      helpLink: "Xem hướng dẫn chợ ngầm Umeda",
      routeTitle: "🧭 Lộ trình đến khách sạn · KIX → New Hankyu Annex",
      routeSteps: [
        "Sau khi nhập cảnh và lấy hành lý, đến bến 5 ngay sảnh F tầng 1 — mọi chuyến đi Umeda đều lên ở đây.",
        "Mua vé tại quầy C cạnh bến (máy bán vé có tiếng Hàn · 1.800 yên một chiều). Nếu đã đặt KATE thì dùng vé đó lên luôn. Đi hai người thì một người xếp hàng, một mua vé — tuyến Umeda đông nhất.",
        "Vé là vé mở trong ngày, lỡ chuyến này thì lên chuyến sau (10–15 phút/chuyến).",
        "Nhận thẻ hành lý khi gửi vali — xuống xe phải nộp lại mới lấy được đồ. Nhân viên sẽ hỏi điểm đến: nói 'New Hankyu' để hành lý xếp cho trạm gần khách sạn.",
        "Đi khoảng 50–60 phút rồi xuống ở Umeda — trạm là HAVIS Osaka (trước là Herbis); một số chuyến cũng dừng ở khách sạn New Hankyu.",
        "New Hankyu Annex = 1-8-1 Shibata · cách ga Osaka 530 m. Từ điểm xuống xe đi bộ 5–10 phút là đến, nhận phòng từ 15:00. Không chắc đường thì mở bản đồ khách sạn bên dưới đi theo."
      ],
      routeBlogLabel: "Nguồn · kinh nghiệm buýt KIX→Umeda (Naver)",
      routeHotelMapLabel: "Mở bản đồ khách sạn",
      ticketsTitle: "🎫 Bản gốc đặt chỗ · vé (9)",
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
  const DAY_ORDER = ["d1", "d2", "d3", "d4"];
  let lang = localStorage.getItem("aloha-mv-language-v1") || "ko";
  let selectedDay = DAY_ORDER.includes(sessionStorage.getItem("osaka11-day")) ? sessionStorage.getItem("osaka11-day") : "d1";

  function dict() { return languages[lang] || languages.ko; }

  function setText(key, value) {
    const el = document.querySelector(`[data-f="${key}"]`);
    if (el) el.textContent = value ?? "";
  }

  // 여행 시작(11/28) 기준 오늘이 며칠째인지 → 사이드바 배지 (전날이면 D-1, 당일이면 오늘)
  function dayBadge(index) {
    const start = new Date(2026, 10, 28);
    const today = new Date();
    start.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    const diff = Math.round((today - start) / 86400000);
    if (diff === index) return dict().badgeToday;
    if (diff === -1 && index === 0) return dict().badgeTomorrow;
    return "";
  }

  function selectDay(id) {
    selectedDay = id;
    sessionStorage.setItem("osaka11-day", id);
    render();
  }

  function render() {
    const d = dict();
    const dayIndex = DAY_ORDER.indexOf(selectedDay);
    $("#osaka11Title").textContent = d.title;
    $("#osaka11Lead").textContent = d.lead;
    $("#osaka11Home").textContent = d.homeButton;
    $("#osaka11Transit").textContent = d.transitButton;
    $("#osakaPlanLink").textContent = d.navFromTransit;

    $("#tsNowLabel").textContent = d.nowLabel;
    $("#tsPastLabel").textContent = d.pastLabel;
    $("#tsQuickLabel").textContent = d.quickLabel;
    $("#tsFukuokaName").textContent = d.sideFukuoka;
    $("#tsTransitName").textContent = d.sideTransit;
    $("#tsDailyName").textContent = d.sideDaily;
    d.sidebarDays.forEach((day, index) => {
      const id = DAY_ORDER[index];
      $(`#tsd${index + 1}Date`).textContent = day.date;
      $(`#tsd${index + 1}Name`).textContent = day.name;
      $(`#tsd${index + 1}Badge`).textContent = dayBadge(index);
    });

    const hero = d.days[dayIndex];
    $("#ohEyebrow").textContent = hero.eyebrow;
    $("#ohTitle").textContent = hero.title;
    $("#ohNote").textContent = hero.note;
    const badges = $("#ohBadges");
    badges.replaceChildren();
    d.heroBadges.forEach((badge) => {
      const span = document.createElement("span");
      span.className = "badge";
      span.textContent = badge;
      badges.append(span);
    });

    document.querySelectorAll(".trip-day-button").forEach((button) => {
      button.classList.toggle("active", button.dataset.osaka11Day === selectedDay);
    });
    document.querySelectorAll("[data-osaka11-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.osaka11Panel !== selectedDay;
    });

    d.days.forEach((day, di) => {
      day.items.forEach((item, ii) => {
        const key = `d${di + 1}i${ii}`;
        setText(`${key}time`, item.time);
        setText(`${key}title`, item.title);
        setText(`${key}body`, item.body);
        setText(`${key}cta`, item.cta);
        setText(`${key}cta2`, item.cta2);
      });
    });

    d.tips.forEach((tip, index) => setText(`tip${index}`, tip));
    $("#osaka11HelpTitle").textContent = d.helpTitle;
    $("#osaka11HelpLink").textContent = d.helpLink;
    $("#routeTitle").textContent = d.routeTitle;
    d.routeSteps.forEach((step, index) => setText(`rs${index}`, step));
    $("#routeBlogLink").textContent = d.routeBlogLabel;
    $("#routeHotelMap").textContent = d.routeHotelMapLabel;
    $("#osaka11TicketsTitle").textContent = d.ticketsTitle;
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
  $("#osaka11Transit").addEventListener("click", () => { location.hash = "osaka"; });
  $("#osakaPlanLink").addEventListener("click", () => { location.hash = "osaka11"; });
  $("#tsFukuoka").addEventListener("click", () => { location.hash = "travel"; });
  $("#tsTransit").addEventListener("click", () => { location.hash = "osaka"; });
  $("#tsDaily").addEventListener("click", () => { location.hash = "daily"; });
  document.querySelectorAll(".trip-day-button").forEach((button) => {
    button.addEventListener("click", () => selectDay(button.dataset.osaka11Day));
  });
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
