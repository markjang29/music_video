(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.DailySeeds = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  // RELAY-42 반려 6·7: 서류별 공식 출처(sourceUrl/checkedAt)와 KO/EN/VI seed.
  // index.html 하단 공식 출처 목록과 동일한 URL만 사용한다.
  const SOURCES = {
    efamily: "https://efamily.scourt.go.kr/cs/CsBltnWrtGuide.do?bltnbordId=0000008&guideCd=0000008007&guideYn=Y",
    vnPortal: "https://dichvucong.gov.vn/p/home/dvc-chi-tiet-thu-tuc-hanh-chinh.html?id_tinh_thanh=32&ma_thu_tuc=1.004873",
    hcch: "https://www.hcch.net/en/news-archive/details/?varevent=1132",
    decree: "https://congbao.chinhphu.vn/van-ban/nghi-dinh-so-293-2026-nd-cp-470150.htm",
    mofaMarriage: "https://overseas.mofa.go.kr/vn-ko/brd/m_2195/view.do?seq=1162431",
    mofaF6: "https://overseas.mofa.go.kr/vn-ko/brd/m_2198/view.do?seq=1343476",
    hcmF6: "https://overseas.mofa.go.kr/vn-hochiminh-ko/brd/m_4017/view.do?seq=1344188",
    topik: "https://register.topik.go.kr/tmpNotice.do"
  };
  const CHECKED = "2026-08-23";

  const timelineSeedDefs = [
    {
      slug: "kr-marriage-report", date: "", status: "check", cost: 0,
      ko: { phase: "한국 혼인신고", title: "한국 혼인신고", note: "관할 가족관계등록관서에 외국인 배우자 구비서류와 한국 선신고 가능 절차 확인 · 접수기관 답변과 담당자·확인일 기록" },
      en: { phase: "Korean marriage report", title: "Korean marriage report", note: "Confirm foreign-spouse documents and Korea-first filing with the competent registry office · Record the office, answer and confirmation date" },
      vi: { phase: "Đăng ký kết hôn tại Hàn Quốc", title: "Đăng ký kết hôn tại Hàn Quốc", note: "Xác nhận hồ sơ người phối ngẫu nước ngoài và thủ tục đăng ký trước tại Hàn Quốc · Ghi cơ quan, câu trả lời và ngày xác nhận" }
    },
    {
      slug: "apostille", date: "2026-09-11", status: "check", cost: 0,
      ko: { phase: "아포스티유", title: "아포스티유", note: "베트남 아포스티유 협약 발효 후 대상 문서·발급기관·번역 요구 재확인 · 협약 발효가 모든 추가 요건을 면제하지 않음" },
      en: { phase: "Apostille", title: "Apostille", note: "After entry into force for Viet Nam, reconfirm eligible documents, issuing authority and translation needs · Entry into force does not waive every additional requirement" },
      vi: { phase: "Apostille", title: "Apostille", note: "Sau khi Công ước có hiệu lực với Việt Nam, xác nhận lại giấy tờ, cơ quan cấp và yêu cầu dịch · Hiệu lực không tự động miễn mọi yêu cầu bổ sung" }
    },
    {
      slug: "topik", date: "", status: "todo", cost: 0,
      ko: { phase: "TOPIK", title: "TOPIK", note: "공식 TOPIK 일정 확인 후 접수·시험·성적발표일 등록 · TOPIK은 F-6 의사소통 입증 수단 중 하나" },
      en: { phase: "TOPIK", title: "TOPIK", note: "Add registration, test and score dates only after checking the official TOPIK notice · TOPIK is one possible communication proof for F-6" },
      vi: { phase: "TOPIK", title: "TOPIK", note: "Chỉ thêm ngày đăng ký, thi và công bố điểm sau khi kiểm tra thông báo TOPIK chính thức · TOPIK là một cách chứng minh giao tiếp cho F-6" }
    },
    {
      slug: "f6-d4", date: "", status: "check", cost: 0,
      ko: { phase: "F-6", title: "F-6", note: "Hi Korea 또는 1345에 D-4 재학 중 국내 체류자격 변경 가능 여부 확인 · 가능 여부를 사전에 단정하지 않음" },
      en: { phase: "F-6", title: "F-6", note: "Ask Hi Korea or 1345 whether an in-country change from D-4 is available · Do not assume eligibility" },
      vi: { phase: "F-6", title: "F-6", note: "Hỏi Hi Korea hoặc 1345 về khả năng đổi tư cách lưu trú từ D-4 trong nước · Không mặc định là đủ điều kiện" }
    }
  ];

  const docSeedDefs = [
    {
      slug: "marriage-form", status: "todo", validity: 0, sourceUrl: SOURCES.efamily, checkedAt: CHECKED,
      ko: { name: "혼인신고서 + 성인 증인 2명 서명", owner: "두 사람", country: "한국", use: "한국 선혼인신고", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "전자가족관계등록시스템 · 외국인과 한국방식 혼인신고", note: "시·구·읍·면 가족관계등록 창구 또는 전자가족관계등록시스템에서 양식을 받아 작성. 당사자와 증인 2명이 서명하고 방문자는 신분증 원본 지참." },
      en: { name: "Marriage report form + signatures of 2 adult witnesses", owner: "Both", country: "Korea", use: "Korea-first marriage report", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "e-Family Registry · marriage with a foreigner", note: "Get the form at the family-registry office or e-Family Registry system. Both parties and two adult witnesses sign; visitors bring original ID." },
      vi: { name: "Tờ khai đăng ký kết hôn + chữ ký 2 người làm chứng đủ tuổi thành niên", owner: "Cả hai", country: "Hàn Quốc", use: "Đăng ký kết hôn trước tại Hàn Quốc", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Hệ thống đăng ký gia đình điện tử · kết hôn với người nước ngoài", note: "Nhận mẫu tại cơ quan hộ tịch hoặc hệ thống đăng ký gia đình điện tử. Hai bên và 2 người làm chứng ký; người nộp mang giấy tờ tùy thân bản gốc." }
    },
    {
      slug: "vn-marriage-cert", status: "todo", validity: 180, sourceUrl: SOURCES.vnPortal, checkedAt: CHECKED,
      ko: { name: "혼인상황확인서 (GIẤY XÁC NHẬN TÌNH TRẠNG HÔN NHÂN)", owner: "베트남 배우자", country: "베트남", use: "한국 선혼인신고", translation: "한국어 번역 필요", notary: "접수관서가 요구할 때", auth: "2026-09-11 이후 Apostille 적용 여부 확인", sourceLabel: "베트남 국가공공서비스포털 · 혼인상황확인서", note: "베트남 배우자 거주지 관할 xã/phường 인민위원회 또는 베트남 국가공공서비스포털에서 신청. 한국에서 특정 배우자와 혼인할 목적임이 드러나도록 발급 목적·상대방 정보를 정확히 기재." },
      en: { name: "Certificate of marital status (GIẤY XÁC NHẬN TÌNH TRẠNG HÔN NHÂN)", owner: "Vietnamese spouse", country: "Viet Nam", use: "Korea-first marriage report", translation: "Korean translation required", notary: "If the receiving office asks", auth: "Check Apostille applicability after 2026-09-11", sourceLabel: "Viet Nam National Public Service Portal · marital-status certificate", note: "Apply at the ward/commune People's Committee of the Vietnamese spouse's residence or the national public-service portal. State the purpose (marriage with a specific person in Korea) and partner details precisely." },
      vi: { name: "Giấy xác nhận tình trạng hôn nhân", owner: "Vợ/chồng người Việt", country: "Việt Nam", use: "Đăng ký kết hôn trước tại Hàn Quốc", translation: "Cần bản dịch tiếng Hàn", notary: "Theo yêu cầu nơi tiếp nhận", auth: "Kiểm tra khả năng áp dụng Apostille sau 2026-09-11", sourceLabel: "Cổng Dịch vụ công Quốc gia · giấy xác nhận tình trạng hôn nhân", note: "Nộp tại Ủy ban nhân dân xã/phường nơi cư trú hoặc cổng dịch vụ công quốc gia. Ghi rõ mục đích kết hôn với người cụ thể tại Hàn Quốc và thông tin người phối ngẫu." }
    },
    {
      slug: "translation-kr", status: "todo", validity: 0, sourceUrl: SOURCES.efamily, checkedAt: CHECKED,
      ko: { name: "혼인상황확인서 한국어 번역문", owner: "두 사람", country: "한국", use: "한국 선혼인신고", translation: "직접 작성 가능", notary: "관할 등록관 확인", auth: "원문 인증과 별개", sourceLabel: "전자가족관계등록시스템 · 외국인과 한국방식 혼인신고", note: "원문 전체를 빠짐없이 번역하고 번역자 성명·서명·연락처를 적어 원문과 함께 제출. 공증 요구 여부는 실제 접수할 가족관계등록관서에 사전 확인." },
      en: { name: "Korean translation of the marital-status certificate", owner: "Both", country: "Korea", use: "Korea-first marriage report", translation: "Self-translation allowed", notary: "Confirm with the registry office", auth: "Separate from the original's authentication", sourceLabel: "e-Family Registry · marriage with a foreigner", note: "Translate the full original, add translator's name, signature and contact, and submit it with the original. Confirm notarization requirements with the office that will actually receive it." },
      vi: { name: "Bản dịch tiếng Hàn giấy xác nhận tình trạng hôn nhân", owner: "Cả hai", country: "Hàn Quốc", use: "Đăng ký kết hôn trước tại Hàn Quốc", translation: "Tự dịch được", notary: "Xác nhận với cơ quan hộ tịch", auth: "Riêng với chứng thực bản gốc", sourceLabel: "Hệ thống đăng ký gia đình điện tử · kết hôn với người nước ngoài", note: "Dịch toàn bộ bản gốc, ghi họ tên·chữ ký·liên hệ người dịch và nộp kèm bản gốc. Xác nhận trước yêu cầu công chứng với cơ quan tiếp nhận thực tế." }
    },
    {
      slug: "vn-passport-copy", status: "todo", validity: 0, sourceUrl: SOURCES.efamily, checkedAt: CHECKED,
      ko: { name: "베트남 배우자 여권 또는 외국인등록증 사본", owner: "베트남 배우자", country: "한국", use: "한국 선혼인신고", translation: "여권 영문면은 보통 불필요", notary: "불필요", auth: "불필요", sourceLabel: "전자가족관계등록시스템 · 외국인과 한국방식 혼인신고", note: "유효한 원본을 지참하고 인적사항면 사본 준비. 외국인의 국적과 신원을 증명하는 서류." },
      en: { name: "Vietnamese spouse's passport or alien-registration card copy", owner: "Vietnamese spouse", country: "Korea", use: "Korea-first marriage report", translation: "Passport English page usually not needed", notary: "Not required", auth: "Not required", sourceLabel: "e-Family Registry · marriage with a foreigner", note: "Bring a valid original and a copy of the ID page. Proves the foreigner's nationality and identity." },
      vi: { name: "Bản sao hộ chiếu hoặc thẻ đăng ký người nước ngoài của vợ/chồng người Việt", owner: "Vợ/chồng người Việt", country: "Hàn Quốc", use: "Đăng ký kết hôn trước tại Hàn Quốc", translation: "Trang tiếng Anh hộ chiếu thường không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Hệ thống đăng ký gia đình điện tử · kết hôn với người nước ngoài", note: "Mang bản gốc còn hiệu lực và bản sao trang thông tin. Chứng minh quốc tịch và nhân thân của người nước ngoài." }
    },
    {
      slug: "kr-spouse-id", status: "todo", validity: 0, sourceUrl: SOURCES.efamily, checkedAt: CHECKED,
      ko: { name: "한국인 배우자 신분증", owner: "한국인 배우자", country: "한국", use: "한국 선혼인신고", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "전자가족관계등록시스템 · 외국인과 한국방식 혼인신고", note: "주민등록증·운전면허증·여권 중 유효한 원본을 신고 창구에 지참." },
      en: { name: "Korean spouse's ID", owner: "Korean spouse", country: "Korea", use: "Korea-first marriage report", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "e-Family Registry · marriage with a foreigner", note: "Bring a valid original: resident-registration card, driver's licence or passport." },
      vi: { name: "Giấy tờ tùy thân của vợ/chồng người Hàn", owner: "Vợ/chồng người Hàn", country: "Hàn Quốc", use: "Đăng ký kết hôn trước tại Hàn Quốc", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Hệ thống đăng ký gia đình điện tử · kết hôn với người nước ngoài", note: "Mang bản gốc còn hiệu lực: CCCD, bằng lái xe hoặc hộ chiếu." }
    },
    {
      slug: "marriage-cert-detail", status: "todo", validity: 90, sourceUrl: SOURCES.efamily, checkedAt: CHECKED,
      ko: { name: "혼인관계증명서(상세)", owner: "한국인 배우자", country: "한국", use: "F-6", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "전자가족관계등록시스템 · 외국인과 한국방식 혼인신고", note: "한국 혼인신고가 수리된 뒤 전자가족관계등록시스템 또는 주민센터에서 상세·주민번호 공개 범위를 제출처 기준으로 발급." },
      en: { name: "Detailed marriage relation certificate", owner: "Korean spouse", country: "Korea", use: "F-6", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "e-Family Registry · marriage with a foreigner", note: "After the Korean marriage report is accepted, issue it via e-Family Registry or a community center with the detail/ID-number disclosure scope the receiving office needs." },
      vi: { name: "Giấy xác nhận quan hệ hôn nhân (chi tiết)", owner: "Vợ/chồng người Hàn", country: "Hàn Quốc", use: "F-6", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Hệ thống đăng ký gia đình điện tử · kết hôn với người nước ngoài", note: "Sau khi đăng ký kết hôn tại Hàn được chấp nhận, cấp qua hệ thống đăng ký gia đình điện tử hoặc trung tâm dân chính với phạm vi chi tiết theo nơi nộp." }
    },
    {
      slug: "f6-application", status: "todo", validity: 0, sourceUrl: SOURCES.mofaF6, checkedAt: CHECKED,
      ko: { name: "통합신청서 또는 사증발급신청서", owner: "베트남 배우자", country: "한국/베트남", use: "F-6", translation: "신청처 양식 사용", notary: "불필요", auth: "불필요", sourceLabel: "주베트남 대한민국 대사관 · F-6", note: "국내 체류자격 변경이면 Hi Korea 통합신청서, 해외 F-6 사증이면 재외공관 사증발급신청서 사용. 현재 D-4의 국내 변경 접수 가능 여부는 1345에 먼저 확인." },
      en: { name: "Integrated application or visa issuance application", owner: "Vietnamese spouse", country: "Korea/Viet Nam", use: "F-6", translation: "Use the receiving office's form", notary: "Not required", auth: "Not required", sourceLabel: "Embassy of ROK in Viet Nam · F-6", note: "In-country status change: Hi Korea integrated form. Overseas F-6 visa: embassy visa application form. Confirm with 1345 first whether a D-4 in-country change is accepted." },
      vi: { name: "Đơn tích hợp hoặc đơn cấp thị thực", owner: "Vợ/chồng người Việt", country: "Hàn Quốc/Việt Nam", use: "F-6", translation: "Dùng mẫu của nơi tiếp nhận", notary: "Không cần", auth: "Không cần", sourceLabel: "Đại sứ quán Hàn Quốc tại Việt Nam · F-6", note: "Đổi tư cách trong nước: đơn tích hợp Hi Korea. Thị thực F-6 ở nước ngoài: đơn cấp thị thực của cơ quan ngoại giao. Xác nhận trước với 1345 về khả năng đổi từ D-4." }
    },
    {
      slug: "f6-invite", status: "todo", validity: 0, sourceUrl: SOURCES.mofaF6, checkedAt: CHECKED,
      ko: { name: "외국인 배우자 초청장·신원보증서·결혼배경진술서", owner: "한국인 배우자", country: "한국", use: "F-6", translation: "공식 양식", notary: "불필요", auth: "불필요", sourceLabel: "주베트남 대한민국 대사관 · F-6", note: "Hi Korea 또는 신청 재외공관의 최신 F-6 서식을 내려받아 사실대로 작성. 신청처·면제사유에 따라 제출 범위가 달라질 수 있음." },
      en: { name: "Invitation, guarantee and marriage-background statement", owner: "Korean spouse", country: "Korea", use: "F-6", translation: "Official form", notary: "Not required", auth: "Not required", sourceLabel: "Embassy of ROK in Viet Nam · F-6", note: "Download the latest F-6 forms from Hi Korea or the embassy and fill them truthfully. Required items vary by office and exemption grounds." },
      vi: { name: "Thư mời, cam kết bảo lãnh và tuyên bố hoàn cảnh kết hôn", owner: "Vợ/chồng người Hàn", country: "Hàn Quốc", use: "F-6", translation: "Mẫu chính thức", notary: "Không cần", auth: "Không cần", sourceLabel: "Đại sứ quán Hàn Quốc tại Việt Nam · F-6", note: "Tải mẫu F-6 mới nhất từ Hi Korea hoặc cơ quan ngoại giao và kê khai đúng sự thật. Phạm vi nộp có thể khác nhau theo nơi nộp và lý do miễn." }
    },
    {
      slug: "f6-income", status: "todo", validity: 90, sourceUrl: SOURCES.hcmF6, checkedAt: CHECKED,
      ko: { name: "소득 입증 묶음", owner: "한국인 배우자", country: "한국", use: "F-6", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "주호치민 총영사관 · 2026 F-6 소득요건", note: "홈택스 소득금액증명, 근로소득 원천징수영수증·재직증명서·급여내역 또는 사업자 자료 준비. 2026년 2인 가구 기준은 연 25,195,752원이며 가족수·면제·재산환산 여부 확인." },
      en: { name: "Income proof bundle", owner: "Korean spouse", country: "Korea", use: "F-6", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "Consulate General in Ho Chi Minh City · 2026 F-6 income requirement", note: "Prepare a Home Tax income certificate, withholding receipts, employment certificate, payroll records or business documents. The 2026 two-person household baseline is KRW 25,195,752/year; check family size, exemptions and asset conversion." },
      vi: { name: "Bộ chứng minh thu nhập", owner: "Vợ/chồng người Hàn", country: "Hàn Quốc", use: "F-6", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Tổng lãnh sự quán tại TP.HCM · điều kiện thu nhập F-6 2026", note: "Chuẩn bị chứng từ thu nhập Home Tax, quyết toán thuế, giấy xác nhận việc làm, bảng lương hoặc hồ sơ kinh doanh. Mốc hộ 2 người năm 2026 là 25.195.752 KRW/năm; kiểm tra số thành viên, miễn trừ và quy đổi tài sản." }
    },
    {
      slug: "f6-housing", status: "todo", validity: 0, sourceUrl: SOURCES.mofaF6, checkedAt: CHECKED,
      ko: { name: "주거 입증 묶음", owner: "한국인 배우자", country: "한국", use: "F-6", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "주베트남 대한민국 대사관 · F-6", note: "자가는 등기사항증명서, 임차는 임대차계약서와 등기사항증명서 준비. 가족 명의 주택이면 가족관계와 실제 거주를 보여주는 추가 자료를 신청처 기준으로 준비." },
      en: { name: "Housing proof bundle", owner: "Korean spouse", country: "Korea", use: "F-6", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "Embassy of ROK in Viet Nam · F-6", note: "Owned home: registry extract. Rented: lease contract plus registry extract. Family-owned home: add documents showing the family relationship and actual residence per the office's standard." },
      vi: { name: "Bộ chứng minh chỗ ở", owner: "Vợ/chồng người Hàn", country: "Hàn Quốc", use: "F-6", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Đại sứ quán Hàn Quốc tại Việt Nam · F-6", note: "Nhà sở hữu: giấy chứng nhận đăng ký. Thuê: hợp đồng thuê kèm đăng ký. Nhà đứng tên gia đình: bổ sung hồ sơ thể hiện quan hệ gia đình và cư trú thực tế theo chuẩn nơi nộp." }
    },
    {
      slug: "topik-proof", status: "todo", validity: 0, sourceUrl: SOURCES.topik, checkedAt: CHECKED,
      ko: { name: "TOPIK 1급 이상 또는 대체 의사소통 입증", owner: "베트남 배우자", country: "한국", use: "F-6", translation: "불필요", notary: "불필요", auth: "불필요", sourceLabel: "TOPIK 공식 공지", note: "TOPIK 공식 사이트에서 성적증명서 발급. TOPIK 외에도 지정 교육기관·세종학당 이수, 한국에서 1년 이상 계속 체류 등 인정 가능 자료가 있으므로 본인에게 유리한 자료를 준비." },
      en: { name: "TOPIK level 1+ or alternative communication proof", owner: "Vietnamese spouse", country: "Korea", use: "F-6", translation: "Not required", notary: "Not required", auth: "Not required", sourceLabel: "Official TOPIK notice", note: "Issue the score certificate from the official TOPIK site. Alternatives exist — designated course/Sejong Institute completion, 1+ year continuous stay in Korea — so prepare whichever favors you." },
      vi: { name: "TOPIK cấp 1 trở lên hoặc chứng minh giao tiếp thay thế", owner: "Vợ/chồng người Việt", country: "Hàn Quốc", use: "F-6", translation: "Không cần", notary: "Không cần", auth: "Không cần", sourceLabel: "Thông báo TOPIK chính thức", note: "Cấp bảng điểm tại trang TOPIK chính thức. Có phương án thay thế — hoàn thành khóa học chỉ định/Sejong, cư trú liên tục 1 năm trở lên tại Hàn — hãy chuẩn bị hồ sơ có lợi cho mình." }
    },
    {
      slug: "f6-medical", status: "check", validity: 90, sourceUrl: SOURCES.mofaF6, checkedAt: CHECKED,
      ko: { name: "건강진단·범죄경력·결핵 관련 자료", owner: "두 사람", country: "한국/베트남", use: "F-6 조건부", translation: "베트남어 자료는 한국어 번역", notary: "신청처 기준", auth: "발급국 문서 기준", sourceLabel: "주베트남 대한민국 대사관 · F-6", note: "국적·신청 공관·임신/자녀 등 면제사유에 따라 달라지는 조건부 서류. 주베트남 공관의 최신 F-6 체크리스트와 지정병원 목록에서 해당 여부를 확인." },
      en: { name: "Health check, criminal record and TB documents", owner: "Both", country: "Korea/Viet Nam", use: "F-6 conditional", translation: "Vietnamese documents need Korean translation", notary: "Per the receiving office", auth: "Per the issuing country's documents", sourceLabel: "Embassy of ROK in Viet Nam · F-6", note: "Conditional documents that vary by nationality, embassy and pregnancy/children exemptions. Check the embassy's latest F-6 checklist and designated-hospital list." },
      vi: { name: "Hồ sơ khám sức khỏe, lý lịch tư pháp và lao", owner: "Cả hai", country: "Hàn Quốc/Việt Nam", use: "F-6 có điều kiện", translation: "Hồ sơ tiếng Việt cần bản dịch tiếng Hàn", notary: "Theo nơi tiếp nhận", auth: "Theo giấy tờ nước cấp", sourceLabel: "Đại sứ quán Hàn Quốc tại Việt Nam · F-6", note: "Giấy tờ có điều kiện, tùy quốc tịch, cơ quan nộp và miễn trừ thai sản/con nhỏ. Kiểm tra danh mục F-6 mới nhất và danh sách bệnh viện chỉ định của đại sứ quán." }
    }
  ];

  function pick(lang) {
    return lang === "en" || lang === "vi" ? lang : "ko";
  }

  function timelinesFor(lang) {
    const l = pick(lang);
    return timelineSeedDefs.map((def) => ({ slug: def.slug, date: def.date, phase: def[l].phase, title: def[l].title, status: def.status, cost: def.cost, note: def[l].note }));
  }

  function documentsFor(lang) {
    const l = pick(lang);
    return docSeedDefs.map((def) => ({
      slug: def.slug, name: def[l].name, owner: def[l].owner, country: def[l].country, use: def[l].use,
      status: def.status, issue: "", validity: def.validity, translation: def[l].translation, notary: def[l].notary,
      auth: def[l].auth, note: def[l].note, sourceLabel: def[l].sourceLabel, sourceUrl: def.sourceUrl, checkedAt: def.checkedAt
    }));
  }

  function dictFor(lang) {
    const l = pick(lang);
    const dict = {};
    timelineSeedDefs.forEach((def) => { dict[def.slug] = { phase: def[l].phase, title: def[l].title, note: def[l].note }; });
    docSeedDefs.forEach((def) => {
      dict[def.slug] = { name: def[l].name, owner: def[l].owner, country: def[l].country, use: def[l].use, translation: def[l].translation, notary: def[l].notary, auth: def[l].auth, note: def[l].note, sourceLabel: def[l].sourceLabel };
    });
    return dict;
  }

  return { CHECKED, SOURCES, timelineSeedDefs, docSeedDefs, timelinesFor, documentsFor, dictFor };
});
