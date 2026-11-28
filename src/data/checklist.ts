import type { L, UserType } from "@/lib/i18n";

export type ChecklistItem = {
  id: string;
  for: UserType[];
  title: L;
  desc: L;
  deadline?: L;
  where?: L;
  bring?: L;
  link?: string;
};

const FOREIGN: UserType[] = ["student", "worker", "immigrant"];
const EVERYONE: UserType[] = ["student", "worker", "immigrant", "domestic"];

export const CHECKLIST: ChecklistItem[] = [
  {
    id: "arc",
    for: FOREIGN,
    title: {
      ko: "외국인등록 하기",
      en: "Register as a foreign resident (ARC)",
      zh: "办理外国人登录",
      vi: "Đăng ký người nước ngoài (thẻ ARC)",
    },
    desc: {
      ko: "90일 넘게 머무르면 외국인등록을 해야 해요. 하이코리아에서 방문 예약을 먼저 하세요. 외국인등록증이 있어야 은행·휴대폰 개통이 쉬워져요.",
      en: "If you stay longer than 90 days you must register. Book a visit on HiKorea first. You'll need the ARC for banking and a phone plan.",
      zh: "在韩停留超过90天必须办理外国人登录。请先在HiKorea预约。有了外国人登录证，开银行账户和手机才方便。",
      vi: "Nếu ở quá 90 ngày, bạn phải đăng ký. Hãy đặt lịch trên HiKorea trước. Cần thẻ ARC để mở tài khoản ngân hàng và đăng ký điện thoại.",
    },
    deadline: { ko: "입국 후 90일 이내", en: "Within 90 days of entry", zh: "入境后90天内", vi: "Trong 90 ngày sau khi nhập cảnh" },
    where: {
      ko: "관할 출입국·외국인청(부산·울산·창원 등)",
      en: "Local immigration office (Busan, Ulsan, Changwon, etc.)",
      zh: "管辖出入境·外国人厅（釜山·蔚山·昌原等）",
      vi: "Văn phòng xuất nhập cảnh địa phương (Busan, Ulsan, Changwon...)",
    },
    bring: {
      ko: "여권, 사진 1장(3.5×4.5cm), 신청서, 수수료, 체류지 증명(임대차계약서 등), 비자별 추가 서류",
      en: "Passport, 1 photo (3.5×4.5cm), application form, fee, proof of address (lease etc.), visa-specific documents",
      zh: "护照、照片1张（3.5×4.5cm）、申请书、手续费、住址证明（租赁合同等）、各签证所需材料",
      vi: "Hộ chiếu, 1 ảnh (3.5×4.5cm), đơn, lệ phí, giấy tờ chứng minh chỗ ở (hợp đồng thuê...), giấy tờ theo loại visa",
    },
    link: "https://www.hikorea.go.kr",
  },
  {
    id: "residence-report",
    for: FOREIGN,
    title: {
      ko: "이사하면 체류지 변경신고",
      en: "Report your new address when you move",
      zh: "搬家后申报住址变更",
      vi: "Khai báo thay đổi nơi cư trú khi chuyển nhà",
    },
    desc: {
      ko: "외국인등록 후 주소가 바뀌면 신고해야 해요. 주민센터(행정복지센터)나 출입국사무소, 하이코리아 온라인으로 할 수 있어요. 늦으면 과태료가 나와요.",
      en: "After registering, report any change of address at a community center, immigration office or online via HiKorea. Late reports are fined.",
      zh: "登录后住址变更需申报，可在居民中心（行政福利中心）、出入境事务所或HiKorea在线办理。逾期会被罚款。",
      vi: "Sau khi đăng ký, nếu đổi địa chỉ phải khai báo tại trung tâm hành chính phường, văn phòng xuất nhập cảnh hoặc HiKorea. Khai báo muộn sẽ bị phạt.",
    },
    deadline: { ko: "이사 후 15일 이내", en: "Within 15 days of moving", zh: "搬家后15天内", vi: "Trong 15 ngày sau khi chuyển" },
    where: { ko: "행정복지센터, 출입국사무소, 하이코리아", en: "Community center, immigration office, HiKorea", zh: "行政福利中心、出入境事务所、HiKorea", vi: "Trung tâm hành chính, văn phòng xuất nhập cảnh, HiKorea" },
    bring: { ko: "외국인등록증, 임대차계약서", en: "ARC, lease contract", zh: "外国人登录证、租赁合同", vi: "Thẻ ARC, hợp đồng thuê nhà" },
    link: "https://www.hikorea.go.kr",
  },
  {
    id: "move-in-report",
    for: ["domestic"],
    title: { ko: "전입신고 하기", en: "File a move-in report", zh: "办理迁入申报", vi: "Khai báo chuyển đến" },
    desc: {
      ko: "새 주소로 이사한 뒤 전입신고를 해야 해요. 정부24에서 온라인으로 하거나 주민센터를 방문하세요. 전세·월세라면 이때 확정일자도 함께 받으세요.",
      en: "After moving, file a move-in report online (Gov24) or at the community center. If renting, get a fixed-date stamp (확정일자) at the same time.",
      zh: "搬家后需办理迁入申报，可在政府24在线或到居民中心办理。如果是租房，同时办理确定日期。",
      vi: "Sau khi chuyển nhà, khai báo trực tuyến (Gov24) hoặc tại trung tâm hành chính. Nếu thuê nhà, nhận luôn dấu xác nhận ngày (확정일자).",
    },
    deadline: { ko: "이사 후 14일 이내", en: "Within 14 days of moving", zh: "搬家后14天内", vi: "Trong 14 ngày sau khi chuyển" },
    where: { ko: "행정복지센터 또는 정부24", en: "Community center or Gov24", zh: "行政福利中心或政府24", vi: "Trung tâm hành chính hoặc Gov24" },
    bring: { ko: "신분증, 임대차계약서", en: "ID card, lease contract", zh: "身份证、租赁合同", vi: "CCCD, hợp đồng thuê nhà" },
    link: "https://www.gov.kr",
  },
  {
    id: "lease-protect",
    for: EVERYONE,
    title: {
      ko: "보증금 지키기: 확정일자·전입(체류지) 신고",
      en: "Protect your deposit: fixed-date stamp & address report",
      zh: "保护押金：确定日期·迁入（住址）申报",
      vi: "Bảo vệ tiền đặt cọc: dấu xác nhận ngày & khai báo địa chỉ",
    },
    desc: {
      ko: "계약 후 바로 확정일자를 받고 전입신고(외국인은 체류지 신고)를 하면 집주인 사정이 나빠져도 보증금을 우선 돌려받을 권리가 생겨요. 전세라면 전세보증보험 가입도 고려하세요.",
      en: "Get a fixed-date stamp and report your address right after signing. This gives you priority to recover your deposit if the landlord runs into trouble. For jeonse, consider deposit-guarantee insurance.",
      zh: "签约后立即办理确定日期并申报住址，即使房东出现问题也能优先拿回押金。全租的话建议加入全租保证保险。",
      vi: "Ngay sau khi ký, hãy lấy dấu xác nhận ngày và khai báo địa chỉ. Điều này giúp bạn được ưu tiên lấy lại tiền cọc nếu chủ nhà gặp vấn đề. Với jeonse, hãy cân nhắc bảo hiểm bảo lãnh tiền cọc.",
    },
    deadline: { ko: "계약·입주 직후", en: "Right after signing / moving in", zh: "签约·入住后立即", vi: "Ngay sau khi ký / dọn vào" },
    where: { ko: "행정복지센터, 인터넷등기소", en: "Community center, Internet Registry Office", zh: "行政福利中心、网上登记所", vi: "Trung tâm hành chính, Văn phòng đăng ký trực tuyến" },
    link: "https://www.iros.go.kr",
  },
  {
    id: "bank",
    for: EVERYONE,
    title: { ko: "은행 계좌 만들기", en: "Open a bank account", zh: "开银行账户", vi: "Mở tài khoản ngân hàng" },
    desc: {
      ko: "월급·월세를 받고 내려면 계좌가 필요해요. 외국인은 외국인등록증과 재직·재학 증명을 준비하면 좋아요. 처음엔 이체 한도가 낮게 설정될 수 있어요.",
      en: "You need an account for salary and rent. Foreigners should bring their ARC and proof of employment or enrollment. Transfer limits may be low at first.",
      zh: "领工资、交房租都需要账户。外国人请准备外国人登录证及在职或在学证明。刚开始转账限额可能较低。",
      vi: "Cần tài khoản để nhận lương, trả tiền thuê. Người nước ngoài nên mang thẻ ARC và giấy xác nhận công việc / học tập. Hạn mức chuyển khoản ban đầu có thể thấp.",
    },
    where: { ko: "가까운 은행 지점", en: "Any nearby bank branch", zh: "附近银行网点", vi: "Chi nhánh ngân hàng gần nhà" },
    bring: {
      ko: "신분증(외국인등록증/여권), 재직·재학 증명서, 국내 휴대폰 번호",
      en: "ID (ARC/passport), proof of employment or enrollment, Korean phone number",
      zh: "身份证件（外国人登录证/护照）、在职或在学证明、韩国手机号",
      vi: "Giấy tờ tùy thân (ARC/hộ chiếu), giấy xác nhận công việc / học tập, số điện thoại Hàn Quốc",
    },
  },
  {
    id: "phone",
    for: FOREIGN,
    title: { ko: "휴대폰 개통하기", en: "Get a phone plan", zh: "开通手机", vi: "Đăng ký điện thoại" },
    desc: {
      ko: "본인 명의 휴대폰은 본인 인증, 은행 앱, 배달 앱에 꼭 필요해요. 외국인등록증이 나오기 전에는 선불 유심을, 나온 뒤에는 후불 요금제나 알뜰폰을 이용할 수 있어요.",
      en: "A phone in your own name is essential for ID verification, banking and delivery apps. Use a prepaid SIM before your ARC arrives, then switch to a postpaid or budget (MVNO) plan.",
      zh: "本人名下的手机对实名认证、银行和外卖App必不可少。拿到外国人登录证前可用预付卡，之后可办后付费或廉价套餐。",
      vi: "Điện thoại đứng tên bạn rất cần cho xác minh danh tính, ứng dụng ngân hàng và giao đồ ăn. Trước khi có ARC hãy dùng SIM trả trước, sau đó chuyển sang trả sau hoặc gói giá rẻ.",
    },
    where: { ko: "통신사 대리점, 알뜰폰 온라인 매장", en: "Carrier stores, MVNO online shops", zh: "运营商营业厅、廉价运营商网店", vi: "Cửa hàng nhà mạng, cửa hàng MVNO trực tuyến" },
    bring: { ko: "여권 또는 외국인등록증", en: "Passport or ARC", zh: "护照或外国人登录证", vi: "Hộ chiếu hoặc thẻ ARC" },
  },
  {
    id: "health-insurance",
    for: EVERYONE,
    title: { ko: "건강보험 확인하기", en: "Check your health insurance", zh: "确认健康保险", vi: "Kiểm tra bảo hiểm y tế" },
    desc: {
      ko: "회사에 다니면 직장가입자로 가입돼요. 외국인이 회사에 다니지 않으면 보통 6개월 이상 머문 뒤 지역가입자로 자동 가입되고, 유학생은 입국 후 바로 가입되는 경우가 있어요. 보험료를 밀리면 비자 연장에 불이익이 생길 수 있어요.",
      en: "Employees are enrolled through work. Foreigners without an employer are usually auto-enrolled after 6 months; students may be enrolled on arrival. Unpaid premiums can affect visa extensions.",
      zh: "上班的人通过公司参保。没有工作的外国人通常居住满6个月后自动参加地区保险，留学生入境后可能立即参保。拖欠保费可能影响签证延期。",
      vi: "Người đi làm được tham gia qua công ty. Người nước ngoài không đi làm thường được tự động tham gia sau 6 tháng; du học sinh có thể được tham gia ngay khi nhập cảnh. Nợ phí bảo hiểm có thể ảnh hưởng đến gia hạn visa.",
    },
    where: { ko: "국민건강보험공단 (☎ 1577-1000, 외국어 상담 가능)", en: "National Health Insurance Service (☎ 1577-1000, multilingual)", zh: "国民健康保险公团（☎ 1577-1000，可外语咨询）", vi: "Cơ quan Bảo hiểm Y tế Quốc gia (☎ 1577-1000, hỗ trợ đa ngôn ngữ)" },
    link: "https://www.nhis.or.kr",
  },
  {
    id: "work-contract",
    for: ["worker", "domestic"],
    title: { ko: "근로계약서 받고 확인하기", en: "Get and check your employment contract", zh: "领取并确认劳动合同", vi: "Nhận và kiểm tra hợp đồng lao động" },
    desc: {
      ko: "임금, 근로시간, 휴일, 숙소비 공제 여부를 서면으로 받아 두세요. 최저임금보다 적거나 내용이 다르면 1350(고용노동부)에 상담할 수 있어요.",
      en: "Get wages, hours, days off and any dormitory deductions in writing. If pay is below minimum wage or terms differ, call 1350 (Ministry of Employment and Labor).",
      zh: "工资、工作时间、休息日、宿舍费扣除等要以书面形式确认。低于最低工资或内容不符时，可拨打1350（雇佣劳动部）咨询。",
      vi: "Hãy nhận bằng văn bản về lương, giờ làm, ngày nghỉ, khấu trừ tiền ký túc xá. Nếu thấp hơn lương tối thiểu hoặc khác thỏa thuận, gọi 1350 (Bộ Lao động).",
    },
    deadline: { ko: "일 시작 전", en: "Before you start work", zh: "开始工作前", vi: "Trước khi bắt đầu làm" },
  },
  {
    id: "part-time-permit",
    for: ["student"],
    title: { ko: "아르바이트 전 시간제취업 허가", en: "Get a part-time work permit first", zh: "打工前申请兼职许可", vi: "Xin giấy phép làm thêm trước" },
    desc: {
      ko: "유학(D-2)·어학연수(D-4) 비자는 허가 없이 아르바이트하면 불법이에요. 학교 국제처 확인을 받은 뒤 하이코리아로 신청하세요. 한국어 능력과 성적에 따라 허용 시간이 달라요.",
      en: "Working without a permit on a D-2/D-4 visa is illegal. Get confirmation from your school's international office, then apply on HiKorea. Allowed hours depend on Korean level and grades.",
      zh: "持D-2/D-4签证未经许可打工属违法。先到学校国际处确认，再通过HiKorea申请。允许时长视韩语水平和成绩而定。",
      vi: "Làm thêm khi chưa có giấy phép với visa D-2/D-4 là bất hợp pháp. Xin xác nhận của phòng quốc tế trường rồi nộp đơn qua HiKorea. Số giờ được phép tùy trình độ tiếng Hàn và kết quả học tập.",
    },
    where: { ko: "학교 국제처 → 하이코리아", en: "School international office → HiKorea", zh: "学校国际处 → HiKorea", vi: "Phòng quốc tế của trường → HiKorea" },
    link: "https://www.hikorea.go.kr",
  },
  {
    id: "school-office",
    for: ["student"],
    title: { ko: "학교 국제처·유학생 지원 등록", en: "Check in with the international office", zh: "到学校国际处报到", vi: "Đăng ký với phòng quốc tế của trường" },
    desc: {
      ko: "기숙사, 버디 프로그램, 보험, 비자 연장 안내를 받을 수 있어요. 학교마다 외국인 학생용 단체 채팅방이 있는 경우가 많아요.",
      en: "Get help with dorms, buddy programs, insurance and visa extensions. Many schools run group chats for international students.",
      zh: "可获得宿舍、伙伴项目、保险、签证延期等帮助。很多学校有留学生群聊。",
      vi: "Nhận hỗ trợ về ký túc xá, chương trình bạn đồng hành, bảo hiểm, gia hạn visa. Nhiều trường có nhóm chat cho du học sinh.",
    },
  },
  {
    id: "family-center",
    for: ["immigrant"],
    title: { ko: "가족센터(다문화가족 지원) 등록", en: "Register at a Family Center", zh: "在家庭中心（多文化家庭支援）登记", vi: "Đăng ký tại Trung tâm Gia đình" },
    desc: {
      ko: "시·군·구마다 있는 가족센터에서 한국어 교육, 통·번역, 자녀 양육, 취업 연계를 무료로 지원해요. 다누리콜센터 1577-1366은 여러 언어로 상담해요.",
      en: "Family Centers in every city and county offer free Korean classes, interpretation, parenting and job support. Danuri Call Center 1577-1366 helps in many languages.",
      zh: "各市·郡·区的家庭中心免费提供韩语教育、翻译、育儿、就业联系等支援。多努里呼叫中心1577-1366提供多语种咨询。",
      vi: "Trung tâm Gia đình ở mỗi thành phố/quận hỗ trợ miễn phí học tiếng Hàn, phiên dịch, nuôi dạy con, kết nối việc làm. Tổng đài Danuri 1577-1366 hỗ trợ nhiều ngôn ngữ.",
    },
    link: "https://www.liveinkorea.kr",
  },
  {
    id: "kiip",
    for: ["immigrant", "worker", "student"],
    title: { ko: "사회통합프로그램(KIIP) 알아보기", en: "Look into the KIIP program", zh: "了解社会统合项目（KIIP）", vi: "Tìm hiểu chương trình KIIP" },
    desc: {
      ko: "법무부가 운영하는 한국어·한국사회 교육이에요. 이수하면 비자 변경이나 영주·귀화 심사에서 혜택을 받을 수 있어요.",
      en: "Korean language and society courses run by the Ministry of Justice. Completion can help with visa changes, permanent residency and naturalization.",
      zh: "法务部运营的韩语·韩国社会教育。结业后在签证变更、永住、归化审查中可获优待。",
      vi: "Khóa học tiếng Hàn và xã hội Hàn Quốc do Bộ Tư pháp tổ chức. Hoàn thành giúp ích khi đổi visa, xin thường trú và nhập quốc tịch.",
    },
    link: "https://www.socinet.go.kr",
  },
  {
    id: "transport-card",
    for: EVERYONE,
    title: { ko: "교통카드 만들기", en: "Get a transit card", zh: "办交通卡", vi: "Làm thẻ giao thông" },
    desc: {
      ko: "편의점에서 교통카드를 사서 충전하거나, 체크카드에 교통 기능을 넣어 쓰세요. 대중교통을 자주 타면 K-패스로 요금 일부를 돌려받을 수 있어요.",
      en: "Buy and top up a transit card at a convenience store, or use a debit card with transit function. Frequent riders can get money back with K-Pass.",
      zh: "可在便利店购买并充值交通卡，或使用带交通功能的借记卡。经常乘坐公共交通的话可用K-Pass返还部分车费。",
      vi: "Mua và nạp thẻ giao thông ở cửa hàng tiện lợi, hoặc dùng thẻ ghi nợ có chức năng giao thông. Người đi thường xuyên có thể được hoàn tiền với K-Pass.",
    },
    where: { ko: "편의점, 은행", en: "Convenience stores, banks", zh: "便利店、银行", vi: "Cửa hàng tiện lợi, ngân hàng" },
  },
  {
    id: "local-pay",
    for: EVERYONE,
    title: { ko: "지역화폐 앱 설치하기", en: "Install the local currency app", zh: "安装地方货币App", vi: "Cài ứng dụng tiền địa phương" },
    desc: {
      ko: "부산 '동백전', 울산 '울산페이' 등 지역화폐를 쓰면 가맹점에서 캐시백을 받을 수 있어요. 경남은 시·군별 지역화폐를 확인하세요.",
      en: "Local currencies like Busan's 'Dongbaekjeon' and 'Ulsan Pay' give cashback at participating shops. In Gyeongnam, check your city's own local currency.",
      zh: "使用釜山“冬柏钱”、“蔚山Pay”等地方货币，可在加盟店获得返现。庆南请确认各市郡的地方货币。",
      vi: "Dùng tiền địa phương như 'Dongbaekjeon' (Busan), 'Ulsan Pay' để được hoàn tiền tại cửa hàng liên kết. Ở Gyeongnam, hãy xem tiền địa phương của từng thành phố.",
    },
  },
  {
    id: "emergency-save",
    for: EVERYONE,
    title: { ko: "긴급 연락처 저장하기", en: "Save emergency numbers", zh: "保存紧急联系电话", vi: "Lưu số điện thoại khẩn cấp" },
    desc: {
      ko: "112(경찰), 119(화재·구급), 1345(외국인 종합안내), 1330(관광통역)을 휴대폰에 저장해 두세요. 119와 112도 통역 연결이 돼요.",
      en: "Save 112 (police), 119 (fire/ambulance), 1345 (foreigner info) and 1330 (interpretation) in your phone. 119 and 112 can connect an interpreter too.",
      zh: "请在手机里保存112（警察）、119（火警·急救）、1345（外国人综合咨询）、1330（旅游翻译）。119和112也可连接翻译。",
      vi: "Lưu 112 (cảnh sát), 119 (cứu hỏa/cấp cứu), 1345 (thông tin cho người nước ngoài), 1330 (phiên dịch) vào điện thoại. 119 và 112 cũng có thể kết nối phiên dịch.",
    },
  },
  {
    id: "address-update",
    for: ["domestic"],
    title: { ko: "주소 바뀐 곳 정리하기", en: "Update your address everywhere", zh: "更新各处地址", vi: "Cập nhật địa chỉ ở mọi nơi" },
    desc: {
      ko: "전입신고를 하면 많은 기관 주소가 함께 바뀌지만, 은행·카드·보험·쇼핑몰·자동차 등록 주소는 따로 확인하세요. 우체국 주거이전 서비스로 우편물을 새 주소로 받을 수 있어요.",
      en: "A move-in report updates many agencies, but check banks, cards, insurance, shopping sites and vehicle registration separately. The post office can forward your mail.",
      zh: "迁入申报会同步更新很多机构的地址，但银行、信用卡、保险、购物网站、车辆登记地址请另行确认。可使用邮局的转寄服务。",
      vi: "Khai báo chuyển đến sẽ cập nhật nhiều cơ quan, nhưng hãy tự kiểm tra ngân hàng, thẻ, bảo hiểm, trang mua sắm, đăng ký xe. Bưu điện có dịch vụ chuyển tiếp thư.",
    },
  },
  {
    id: "youth-support",
    for: ["domestic"],
    title: { ko: "청년·정착 지원 정책 확인", en: "Check youth & settlement support", zh: "确认青年·定居支援政策", vi: "Xem chính sách hỗ trợ thanh niên & định cư" },
    desc: {
      ko: "부산·울산·경남은 청년 월세 지원, 취업 장려금, 귀농·귀촌 지원 등 정착 지원 정책을 운영해요. 각 시·도 청년 포털과 '복지로'에서 받을 수 있는 혜택을 검색해 보세요.",
      en: "Busan, Ulsan and Gyeongnam run rent support for youth, job incentives and rural settlement programs. Search your city's youth portal and Bokjiro.",
      zh: "釜山·蔚山·庆南有青年月租补贴、就业奖励、归农归村支援等政策。请在各市道青年门户网站和“福祉路”搜索。",
      vi: "Busan, Ulsan, Gyeongnam có hỗ trợ tiền thuê nhà cho thanh niên, trợ cấp việc làm, hỗ trợ về nông thôn. Hãy tìm trên cổng thanh niên của thành phố và Bokjiro.",
    },
    link: "https://www.bokjiro.go.kr",
  },
];

export type Phase = "essential" | "convenience";
export const PHASES: Phase[] = ["essential", "convenience"];

/** 한국에 와서 꼭 해야 하는 일과 편리한 생활을 위한 일로 체크리스트를 묶는다. */
export const PHASE_OF: Record<string, Phase> = {
  arc: "essential",
  "move-in-report": "essential",
  "lease-protect": "essential",
  phone: "essential",
  "work-contract": "essential",
  "school-office": "essential",
  "transport-card": "essential",
  "emergency-save": "essential",
  bank: "convenience",
  "health-insurance": "convenience",
  "part-time-permit": "convenience",
  "family-center": "convenience",
  "address-update": "convenience",
  "residence-report": "convenience",
  kiip: "convenience",
  "local-pay": "convenience",
  "youth-support": "convenience",
};
