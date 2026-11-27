import type { L, UserType } from "@/lib/i18n";

/* ───────────── 일자리 ───────────── */

export type LinkCard = { name: L; desc: L; url: string; for?: UserType[] };

export const JOB_LINKS: LinkCard[] = [
  {
    name: { ko: "고용24", en: "Work24", zh: "雇佣24", vi: "Work24" },
    desc: {
      ko: "정부 공식 일자리 포털. 구인 검색, 직업훈련, 실업급여 신청",
      en: "Official government job portal: job search, training, unemployment benefits",
      zh: "政府官方就业门户：招聘搜索、职业培训、失业补助申请",
      vi: "Cổng việc làm chính thức: tìm việc, đào tạo nghề, trợ cấp thất nghiệp",
    },
    url: "https://www.work24.go.kr",
  },
  {
    name: { ko: "EPS 고용허가제", en: "EPS (Employment Permit System)", zh: "EPS雇佣许可制", vi: "EPS (Hệ thống cấp phép lao động)" },
    desc: {
      ko: "E-9 비자 근로자의 사업장 변경, 구직 신청, 다국어 안내",
      en: "For E-9 workers: changing workplaces, job applications, multilingual info",
      zh: "E-9签证劳动者变更工作单位、求职申请、多语种指南",
      vi: "Cho lao động E-9: đổi nơi làm việc, đăng ký tìm việc, thông tin đa ngôn ngữ",
    },
    url: "https://www.eps.go.kr",
    for: ["worker"],
  },
  {
    name: { ko: "하이코리아", en: "HiKorea", zh: "HiKorea", vi: "HiKorea" },
    desc: {
      ko: "비자별로 할 수 있는 일(취업 가능 범위) 확인, 체류자격 변경 신청",
      en: "Check which jobs your visa allows and apply for status changes",
      zh: "确认各签证允许的工作范围，申请变更滞留资格",
      vi: "Kiểm tra công việc visa cho phép và xin đổi tư cách lưu trú",
    },
    url: "https://www.hikorea.go.kr",
    for: ["student", "worker", "immigrant"],
  },
  {
    name: { ko: "외국인력상담센터 ☎ 1577-0071", en: "Foreign Workforce Counseling Center ☎ 1577-0071", zh: "外国人力咨询中心 ☎ 1577-0071", vi: "Trung tâm tư vấn lao động nước ngoài ☎ 1577-0071" },
    desc: {
      ko: "고용허가제 근로자 대상 다국어 전화 상담",
      en: "Multilingual phone counseling for EPS workers",
      zh: "面向雇佣许可制劳动者的多语种电话咨询",
      vi: "Tư vấn qua điện thoại đa ngôn ngữ cho lao động EPS",
    },
    url: "tel:1577-0071",
    for: ["worker"],
  },
  {
    name: { ko: "가족센터 취업 연계", en: "Family Center job support", zh: "家庭中心就业联系", vi: "Hỗ trợ việc làm của Trung tâm Gia đình" },
    desc: {
      ko: "결혼이민자 대상 직업훈련·취업 연계 (다누리 포털)",
      en: "Job training and placement for marriage immigrants (Danuri portal)",
      zh: "面向婚姻移民的职业培训·就业联系（多努里门户）",
      vi: "Đào tạo nghề và giới thiệu việc làm cho di dân kết hôn (cổng Danuri)",
    },
    url: "https://www.liveinkorea.kr",
    for: ["immigrant"],
  },
];

/** 카드 앞면 제목(짧게) + 팝업 설명(기존 문장) */
export type TipCard = { title: L; desc: L };

export const JOB_TIP_CARDS: TipCard[] = [
  {
    title: { ko: "내 비자로 일할 수 있는지 먼저 확인", en: "Check that your visa allows the job", zh: "先确认签证是否允许工作", vi: "Kiểm tra visa có cho phép làm việc không" },
    desc: {
      ko: "비자마다 일할 수 있는 업종과 시간이 정해져 있어요. 일을 시작하기 전에 내 비자로 가능한지 꼭 확인하세요.",
      en: "Each visa limits what work and how many hours you can do. Always check before starting a job.",
      zh: "每种签证允许的行业和工作时长都有规定。开始工作前务必确认自己的签证是否允许。",
      vi: "Mỗi loại visa giới hạn ngành nghề và số giờ làm. Luôn kiểm tra trước khi bắt đầu làm việc.",
    },
  },
  {
    title: { ko: "최저임금은 매년 바뀌어요", en: "Minimum wage changes every year", zh: "最低工资每年调整", vi: "Lương tối thiểu thay đổi hằng năm" },
    desc: {
      ko: "최저임금은 매년 바뀌어요. 수습 기간이라도 정해진 기준 이하로 줄 수 없는 경우가 많아요.",
      en: "Minimum wage changes every year, and in most cases even probation pay can't go below the legal standard.",
      zh: "最低工资每年调整。即使在试用期，大多数情况下也不能低于法定标准。",
      vi: "Lương tối thiểu thay đổi hằng năm; trong hầu hết trường hợp, kể cả thời gian thử việc cũng không được trả thấp hơn mức luật định.",
    },
  },
  {
    title: { ko: "여권·외국인등록증은 내가 보관", en: "Keep your passport and ARC yourself", zh: "护照和登录证自己保管", vi: "Tự giữ hộ chiếu và thẻ ARC" },
    desc: {
      ko: "여권이나 외국인등록증을 회사에 맡기라는 요구는 거절할 수 있어요. 신분증 압수는 불법이에요.",
      en: "You can refuse to hand over your passport or ARC to your employer — confiscating ID is illegal.",
      zh: "雇主要求保管护照或外国人登录证时可以拒绝——扣押证件是违法的。",
      vi: "Bạn có thể từ chối giao hộ chiếu hoặc thẻ ARC cho chủ — giữ giấy tờ tùy thân là bất hợp pháp.",
    },
  },
  {
    title: { ko: "동남권에 일자리가 많은 분야", en: "Main industries in the region", zh: "东南圈岗位较多的行业", vi: "Ngành có nhiều việc trong vùng" },
    desc: {
      ko: "동남권은 조선·자동차·석유화학(울산, 거제), 기계·부품(창원, 김해), 항만·물류(부산) 일자리가 많아요.",
      en: "The region is strong in shipbuilding, cars and petrochemicals (Ulsan, Geoje), machinery and parts (Changwon, Gimhae), and ports and logistics (Busan).",
      zh: "东南圈的造船·汽车·石化（蔚山、巨济）、机械·零部件（昌原、金海）、港口·物流（釜山）岗位较多。",
      vi: "Vùng này có nhiều việc trong ngành đóng tàu, ô tô, hóa dầu (Ulsan, Geoje), cơ khí & linh kiện (Changwon, Gimhae), cảng & logistics (Busan).",
    },
  },
];

export const JOB_TIPS: L[] = JOB_TIP_CARDS.map((c) => c.desc);

/* ───────────── 주거 ───────────── */

export const HOUSING_TYPES: { name: L; short: L; desc: L }[] = [
  {
    name: { ko: "월세", en: "Wolse (monthly rent)", zh: "月租", vi: "Wolse (thuê theo tháng)" },
    short: { ko: "보증금 + 매달 월세. 가장 흔해요.", en: "Deposit + monthly rent. The most common.", zh: "押金＋每月房租，最常见。", vi: "Tiền cọc + tiền thuê tháng. Phổ biến nhất." },
    desc: {
      ko: "보증금(보통 수백만 원)을 내고 매달 월세를 내요. 가장 흔한 형태예요.",
      en: "Pay a deposit (usually several million won) plus monthly rent. The most common type.",
      zh: "交押金（通常几百万韩元）并每月付房租。最常见的形式。",
      vi: "Đặt cọc (thường vài triệu won) và trả tiền thuê hằng tháng. Hình thức phổ biến nhất.",
    },
  },
  {
    name: { ko: "전세", en: "Jeonse (lump-sum deposit)", zh: "全租", vi: "Jeonse (đặt cọc lớn)" },
    short: { ko: "큰 보증금만 내고 월세는 없어요. 사기 주의!", en: "One big deposit, no monthly rent. Watch for fraud!", zh: "只交一大笔押金，没有月租。小心诈骗！", vi: "Một khoản cọc lớn, không trả tiền tháng. Cẩn thận lừa đảo!" },
    desc: {
      ko: "큰 보증금을 맡기고 월세 없이 살다가 나갈 때 돌려받아요. 전세사기 피해가 있으니 보증보험 가입 여부를 꼭 확인하세요.",
      en: "Leave a large deposit, pay no monthly rent, and get it back when you leave. Jeonse fraud happens — check deposit-guarantee insurance.",
      zh: "交一大笔押金，不付月租，搬走时退还。有全租诈骗风险，务必确认是否可加入保证保险。",
      vi: "Đặt một khoản cọc lớn, không trả tiền hằng tháng, nhận lại khi chuyển đi. Có lừa đảo jeonse — hãy kiểm tra bảo hiểm bảo lãnh tiền cọc.",
    },
  },
  {
    name: { ko: "기숙사·고시원·셰어하우스", en: "Dorms, goshiwon, share houses", zh: "宿舍·考试院·合租房", vi: "Ký túc xá, goshiwon, nhà chia sẻ" },
    short: { ko: "보증금이 적어요. 처음 몇 달 살기 좋아요.", en: "Small or no deposit. Good for your first months.", zh: "押金少，适合刚来时住。", vi: "Ít hoặc không cần cọc. Hợp cho những tháng đầu." },
    desc: {
      ko: "보증금이 적거나 없어서 처음 정착할 때 좋아요. 방이 좁고 공용 시설을 같이 써요.",
      en: "Little or no deposit — good for your first months. Rooms are small with shared facilities.",
      zh: "押金少或无押金，适合刚来时过渡。房间较小，设施共用。",
      vi: "Ít hoặc không cần cọc — phù hợp những tháng đầu. Phòng nhỏ, dùng chung tiện ích.",
    },
  },
];

export const HOUSING_CHECK_CARDS: TipCard[] = [
  {
    title: { ko: "등기부등본으로 집주인·대출 확인", en: "Check the owner and loans on the property register", zh: "用登记簿确认房东和贷款", vi: "Kiểm tra chủ nhà và khoản vay trên sổ đăng ký" },
    desc: {
      ko: "등기부등본을 떼서 집주인 이름이 계약 상대와 같은지, 근저당(대출)이 너무 많지 않은지 확인하세요. (인터넷등기소에서 누구나 발급 가능)",
      en: "Get the property register (등기부등본) and check that the owner matches the person you're signing with and that the mortgage isn't too large. Anyone can issue it on the Internet Registry Office.",
      zh: "调取房产登记簿（登记簿誊本），确认房东姓名与签约人一致，抵押贷款是否过多。（任何人都可在网上登记所申请）",
      vi: "Lấy sổ đăng ký bất động sản (등기부등본), kiểm tra tên chủ nhà có trùng với người ký hợp đồng không và khoản thế chấp có quá lớn không. Ai cũng có thể lấy trên Văn phòng đăng ký trực tuyến.",
    },
  },
  {
    title: { ko: "보증금은 집주인 본인 계좌로만", en: "Pay the deposit only to the owner's own account", zh: "押金只转到房东本人账户", vi: "Chỉ chuyển cọc vào tài khoản của chính chủ nhà" },
    desc: {
      ko: "보증금은 반드시 집주인 본인 명의 계좌로 보내고, 이체 기록을 남기세요.",
      en: "Always send the deposit to an account in the owner's own name and keep the transfer record.",
      zh: "押金务必转到房东本人名下的账户，并保留转账记录。",
      vi: "Luôn chuyển tiền cọc vào tài khoản đứng tên chính chủ nhà và giữ lại biên lai.",
    },
  },
  {
    title: { ko: "등록된 공인중개사 이용하기", en: "Use a registered real estate agent", zh: "通过已登记的持证中介", vi: "Dùng môi giới đã đăng ký" },
    desc: {
      ko: "공인중개사 사무소를 통하면 계약서 작성과 설명을 받을 수 있어요. 중개사 등록 여부를 확인하세요.",
      en: "Licensed real estate agents draft and explain the contract. Check that the agent is registered.",
      zh: "通过持证房产中介可获得合同起草和说明。请确认中介是否登记。",
      vi: "Văn phòng môi giới có giấy phép sẽ soạn và giải thích hợp đồng. Hãy kiểm tra môi giới đã đăng ký chưa.",
    },
  },
  {
    title: { ko: "관리비에 무엇이 포함되는지 묻기", en: "Ask what the maintenance fee covers", zh: "问清管理费包含什么", vi: "Hỏi phí quản lý gồm những gì" },
    desc: {
      ko: "관리비에 무엇이 포함되는지(인터넷, 수도, 가스) 계약 전에 물어보세요.",
      en: "Ask what the maintenance fee covers (internet, water, gas) before signing.",
      zh: "签约前问清楚管理费包含哪些（网络、水费、燃气费）。",
      vi: "Hỏi phí quản lý bao gồm những gì (internet, nước, gas) trước khi ký.",
    },
  },
  {
    title: { ko: "계약 후 바로 확정일자 + 주소 신고", en: "Right after signing: date stamp + address report", zh: "签约后立即：确定日期＋住址申报", vi: "Ngay sau khi ký: dấu xác nhận ngày + khai báo địa chỉ" },
    desc: {
      ko: "계약 후 바로 확정일자를 받고 전입신고(외국인은 체류지 신고)를 하세요.",
      en: "Right after signing, get a fixed-date stamp and report your address.",
      zh: "签约后立即办理确定日期并申报住址。",
      vi: "Ngay sau khi ký, lấy dấu xác nhận ngày và khai báo địa chỉ.",
    },
  },
];

export const HOUSING_CHECKS: L[] = HOUSING_CHECK_CARDS.map((c) => c.desc);

export const HOUSING_LINKS: LinkCard[] = [
  {
    name: { ko: "인터넷등기소", en: "Internet Registry Office", zh: "网上登记所", vi: "Văn phòng đăng ký trực tuyến" },
    desc: { ko: "등기부등본 발급", en: "Issue property registers", zh: "调取登记簿誊本", vi: "Cấp sổ đăng ký bất động sản" },
    url: "https://www.iros.go.kr",
  },
  {
    name: { ko: "주택도시보증공사(HUG)", en: "Korea Housing & Urban Guarantee Corp. (HUG)", zh: "住宅城市保证公社（HUG）", vi: "Tổng công ty Bảo lãnh Nhà ở (HUG)" },
    desc: { ko: "전세보증금 반환보증 가입·상담", en: "Jeonse deposit return guarantee", zh: "全租押金返还保证", vi: "Bảo lãnh hoàn trả tiền cọc jeonse" },
    url: "https://www.khug.or.kr",
  },
  {
    name: { ko: "국토교통부 실거래가", en: "MOLIT real transaction prices", zh: "国土交通部实际成交价", vi: "Giá giao dịch thực tế (MOLIT)" },
    desc: { ko: "주변 집 실제 거래 가격 확인 — 시세보다 너무 비싸거나 싼 집 주의", en: "Check actual nearby prices — beware of homes far above or below market", zh: "查看周边实际成交价——警惕远高于或低于市价的房子", vi: "Xem giá giao dịch thực tế — cẩn thận nhà quá đắt hoặc quá rẻ so với thị trường" },
    url: "https://rt.molit.go.kr",
  },
];

/* ───────────── 생활 가이드: 교통 ───────────── */

// 지역별 교통 설명은 교통수단별 카드·팝업으로 옮겼다: src/data/transport.ts

export const TRANSPORT_TIPS: L[] = [
  {
    ko: "길찾기는 카카오맵이나 네이버지도 앱이 정확해요. 구글맵은 한국에서 길찾기가 제한적이에요.",
    en: "Kakao Map or Naver Map are the most accurate for directions — Google Maps has limited directions in Korea.",
    zh: "导航建议用Kakao地图或Naver地图，谷歌地图在韩国的导航功能有限。",
    vi: "Dùng Kakao Map hoặc Naver Map để chỉ đường chính xác — Google Maps bị hạn chế ở Hàn Quốc.",
  },
  {
    ko: "K-패스에 가입하면 한 달에 일정 횟수 이상 대중교통을 탄 경우 요금 일부를 돌려받아요.",
    en: "Sign up for K-Pass to get part of your fare back once you ride public transit enough times in a month.",
    zh: "加入K-Pass后，每月乘坐公共交通达到一定次数可返还部分车费。",
    vi: "Đăng ký K-Pass để được hoàn một phần tiền vé khi đi đủ số lần trong tháng.",
  },
  {
    ko: "버스에서 내릴 때도 카드를 찍어야 환승 할인을 받을 수 있어요.",
    en: "Tap your card when getting off the bus too, or you'll lose the transfer discount.",
    zh: "下车时也要刷卡，才能享受换乘优惠。",
    vi: "Nhớ quẹt thẻ cả khi xuống xe buýt để được giảm giá khi chuyển tuyến.",
  },
];

/* ───────────── 생활 가이드: 분리배출 ───────────── */

export const TRASH: { name: L; short: L; desc: L; emoji: string }[] = [
  {
    emoji: "🗑️",
    name: { ko: "일반 쓰레기", en: "General waste", zh: "一般垃圾", vi: "Rác thường" },
    short: { ko: "우리 구 종량제 봉투에 담아 정해진 날에 버려요.", en: "Use your district's official bag. Put it out on set days.", zh: "装进本区计量垃圾袋，在规定日期扔。", vi: "Dùng túi rác có phí của quận, đem ra vào ngày quy định." },
    desc: {
      ko: "사는 구·군의 종량제 봉투(편의점·마트에서 판매)에 담아 정해진 요일·시간에 내놓아요. 다른 구 봉투는 쓸 수 없어요.",
      en: "Use the official pay-as-you-throw bags for your district (sold at convenience stores and marts) and put them out on set days. Bags from other districts aren't accepted.",
      zh: "装进所在区·郡的计量垃圾袋（便利店、超市有售），在规定的日期和时间放出。不能用其他区的垃圾袋。",
      vi: "Bỏ vào túi rác có phí của quận bạn (bán ở cửa hàng tiện lợi, siêu thị) và đem ra vào ngày giờ quy định. Không dùng túi của quận khác.",
    },
  },
  {
    emoji: "🍚",
    name: { ko: "음식물 쓰레기", en: "Food waste", zh: "厨余垃圾", vi: "Rác thực phẩm" },
    short: { ko: "물기를 빼고 음식물 전용 봉투·통에 버려요.", en: "Drain the water. Use food-waste bags or bins.", zh: "沥干水分，扔进厨余专用袋或桶。", vi: "Để ráo nước, bỏ vào túi hoặc thùng rác thực phẩm." },
    desc: {
      ko: "물기를 빼고 음식물 전용 봉투나 수거함에 버려요. 뼈, 조개껍데기, 달걀 껍데기, 티백은 일반 쓰레기예요.",
      en: "Drain it and use food-waste bags or bins. Bones, shells, eggshells and tea bags go in general waste.",
      zh: "沥干水分后放入厨余专用袋或回收箱。骨头、贝壳、蛋壳、茶包属于一般垃圾。",
      vi: "Để ráo nước rồi bỏ vào túi hoặc thùng rác thực phẩm. Xương, vỏ sò, vỏ trứng, túi trà là rác thường.",
    },
  },
  {
    emoji: "♻️",
    name: { ko: "재활용", en: "Recycling", zh: "可回收物", vi: "Tái chế" },
    short: { ko: "종류별로 나누고 깨끗이 씻어서 버려요.", en: "Sort by type and rinse before throwing out.", zh: "按种类分开，洗干净再扔。", vi: "Phân loại và rửa sạch trước khi bỏ." },
    desc: {
      ko: "플라스틱·캔·유리·종이를 나눠서 깨끗이 씻어 버려요. 투명 페트병은 라벨을 떼고 따로 모아요.",
      en: "Separate plastic, cans, glass and paper, and rinse them. Remove labels from clear PET bottles and collect them separately.",
      zh: "塑料、易拉罐、玻璃、纸张分类并洗净。透明塑料瓶撕掉标签后单独收集。",
      vi: "Phân loại nhựa, lon, thủy tinh, giấy và rửa sạch. Chai PET trong bóc nhãn và để riêng.",
    },
  },
  {
    emoji: "🛋️",
    name: { ko: "대형 폐기물", en: "Large items", zh: "大件垃圾", vi: "Đồ cồng kềnh" },
    short: { ko: "가구·가전은 신고하고 스티커를 붙여요.", en: "Report furniture or appliances and attach a sticker.", zh: "家具家电需申报并贴上贴纸。", vi: "Khai báo đồ nội thất, đồ điện và dán tem." },
    desc: {
      ko: "가구·가전은 구청 홈페이지나 주민센터에 신고하고 스티커를 붙여 내놓아요. 큰 가전은 무료 수거 서비스도 있어요.",
      en: "Report furniture and appliances to your district office or community center, pay for a sticker and attach it. Free pickup exists for large appliances.",
      zh: "家具、家电需向区政府网站或居民中心申报，贴上贴纸后放出。大型家电有免费回收服务。",
      vi: "Khai báo đồ nội thất, đồ điện tử với ủy ban quận hoặc trung tâm hành chính, dán tem rồi đem ra. Đồ điện lớn có dịch vụ thu gom miễn phí.",
    },
  },
];

/* ───────────── 생활 가이드: 한국어 ───────────── */

export const PHRASES: { ko: string; romanized: string; meaning: L }[] = [
  { ko: "이거 얼마예요?", romanized: "igeo eolmayeyo?", meaning: { ko: "가격 묻기", en: "How much is this?", zh: "这个多少钱？", vi: "Cái này bao nhiêu tiền?" } },
  { ko: "천천히 말해 주세요.", romanized: "cheoncheonhi malhae juseyo", meaning: { ko: "천천히 말해 달라는 부탁", en: "Please speak slowly.", zh: "请说慢一点。", vi: "Xin hãy nói chậm lại." } },
  { ko: "병원에 가야 해요.", romanized: "byeongwone gaya haeyo", meaning: { ko: "병원 가야 할 때", en: "I need to go to a hospital.", zh: "我得去医院。", vi: "Tôi cần đi bệnh viện." } },
  { ko: "여기가 아파요.", romanized: "yeogiga apayo", meaning: { ko: "아픈 곳 말하기", en: "It hurts here.", zh: "这里疼。", vi: "Chỗ này đau." } },
  { ko: "통역 가능한가요?", romanized: "tongyeok ganeunghangayo?", meaning: { ko: "통역 요청", en: "Is an interpreter available?", zh: "可以翻译吗？", vi: "Có phiên dịch không?" } },
  { ko: "봉투 필요해요.", romanized: "bongtu piryohaeyo", meaning: { ko: "가게에서 봉투 요청", en: "I need a bag.", zh: "我需要袋子。", vi: "Tôi cần túi." } },
  { ko: "여기서 내려요.", romanized: "yeogiseo naeryeoyo", meaning: { ko: "택시·버스에서 내릴 때", en: "I'll get off here.", zh: "我在这里下车。", vi: "Tôi xuống ở đây." } },
];

export const DIALECT: { word: string; standard: string; meaning: L }[] = [
  { word: "마이 무라", standard: "많이 먹어", meaning: { ko: "많이 먹어", en: "Eat a lot! (said warmly)", zh: "多吃点", vi: "Ăn nhiều vào!" } },
  { word: "뭐라카노?", standard: "뭐라고 하니?", meaning: { ko: "뭐라고 하는 거야?", en: "What are you saying?", zh: "你说什么？", vi: "Bạn nói gì vậy?" } },
  { word: "단디 해라", standard: "제대로 해라 / 조심해라", meaning: { ko: "제대로·조심해서 해", en: "Do it properly / be careful", zh: "好好做／小心点", vi: "Làm cẩn thận nhé" } },
  { word: "억수로", standard: "매우, 엄청", meaning: { ko: "아주 많이", en: "Very, really", zh: "非常", vi: "Rất, cực kỳ" } },
  { word: "고마 해라", standard: "그만 해라", meaning: { ko: "그만해", en: "Stop it / that's enough", zh: "别闹了／够了", vi: "Thôi đi" } },
  { word: "와?", standard: "왜?", meaning: { ko: "왜?", en: "Why? / What's up?", zh: "为什么？／怎么了？", vi: "Sao vậy?" } },
  { word: "맞나?", standard: "그래? / 정말?", meaning: { ko: "정말?", en: "Really?", zh: "真的吗？", vi: "Thật à?" } },
  { word: "아이다", standard: "아니야", meaning: { ko: "아니야", en: "No / not really", zh: "不是", vi: "Không phải" } },
];

/* ───────────── 생활 가이드: 병원·약국·응급 ───────────── */

export type MedicalCard = {
  id: "er" | "hospital" | "pharmacy";
  name: L;
  short: L;
  details: L[];
  /** 카드 앞면에 바로 보이는 전화·링크 (긴급 연락처는 팝업에 숨기지 않는다) */
  actions: { label: L; href: string }[];
};

export const MEDICAL: MedicalCard[] = [
  {
    id: "er",
    name: { ko: "응급실·구급차", en: "Emergency room & ambulance", zh: "急诊室·救护车", vi: "Phòng cấp cứu & xe cứu thương" },
    short: {
      ko: "위급하면 119에 전화하세요. 통역도 연결돼요.",
      en: "In an emergency, call 119. Interpreters are available.",
      zh: "情况危急请拨打119，可连接翻译。",
      vi: "Khi khẩn cấp, gọi 119. Có phiên dịch.",
    },
    details: [
      {
        ko: "119는 화재·응급환자 신고 번호예요. 구급차가 와서 가까운 응급실로 데려가요.",
        en: "119 is the number for fires and medical emergencies. An ambulance takes you to the nearest emergency room.",
        zh: "119是火灾和急症的报警电话。救护车会把您送到最近的急诊室。",
        vi: "119 là số báo cháy và cấp cứu. Xe cứu thương sẽ đưa bạn đến phòng cấp cứu gần nhất.",
      },
      {
        ko: "한국어가 어려우면 통역을 요청하세요.",
        en: "If Korean is hard for you, ask for an interpreter.",
        zh: "如果韩语不方便，请要求翻译。",
        vi: "Nếu khó nói tiếng Hàn, hãy yêu cầu phiên dịch.",
      },
      {
        ko: "감염병이 의심되면 질병관리청 1339에 먼저 상담하세요.",
        en: "If you think you have an infectious disease, call the KDCA at 1339 first.",
        zh: "如怀疑感染传染病，请先拨打疾病管理厅1339咨询。",
        vi: "Nếu nghi mắc bệnh truyền nhiễm, hãy gọi Cơ quan Kiểm soát Dịch bệnh 1339 trước.",
      },
    ],
    actions: [
      { label: { ko: "119 구급", en: "119 Ambulance", zh: "119 急救", vi: "119 Cấp cứu" }, href: "tel:119" },
      { label: { ko: "1339 감염병", en: "1339 Infectious disease", zh: "1339 传染病", vi: "1339 Bệnh truyền nhiễm" }, href: "tel:1339" },
    ],
  },
  {
    id: "hospital",
    name: { ko: "병원", en: "Hospitals & clinics", zh: "医院", vi: "Bệnh viện & phòng khám" },
    short: {
      ko: "가벼운 병은 동네 의원, 큰 병은 큰 병원으로 가요.",
      en: "Minor illness: a local clinic. Serious illness: a big hospital.",
      zh: "小病去社区诊所，大病去大医院。",
      vi: "Bệnh nhẹ: phòng khám gần nhà. Bệnh nặng: bệnh viện lớn.",
    },
    details: [
      {
        ko: "감기처럼 가벼운 병은 동네 의원(○○의원, ○○내과)에 먼저 가세요.",
        en: "For minor illnesses like a cold, go to a local clinic first (signs often end in 의원 or 내과).",
        zh: "感冒等小病请先去社区诊所（招牌多为“○○의원”“○○내과”）。",
        vi: "Bệnh nhẹ như cảm cúm, hãy đến phòng khám gần nhà trước (biển thường có chữ 의원 hoặc 내과).",
      },
      {
        ko: "대학병원 같은 큰 병원은 보통 동네 의원의 진료의뢰서를 가져가야 보험 혜택을 받아요.",
        en: "Big university hospitals usually need a referral letter from a clinic for insurance to apply.",
        zh: "去大学医院等大医院，通常要带诊所开的转诊单才能享受保险。",
        vi: "Bệnh viện lớn (bệnh viện đại học) thường cần giấy chuyển viện từ phòng khám để được bảo hiểm.",
      },
      {
        ko: "외국인등록증(또는 여권)을 가져가세요. 건강보험이 있으면 진료비 일부만 내요.",
        en: "Bring your ARC (or passport). With health insurance you pay only part of the cost.",
        zh: "请携带外国人登录证（或护照）。有健康保险只需支付部分费用。",
        vi: "Mang theo thẻ ARC (hoặc hộ chiếu). Có bảo hiểm y tế thì chỉ trả một phần chi phí.",
      },
      {
        ko: "건강보험 문의: 국민건강보험공단 ☎ 1577-1000 (외국어 상담 가능)",
        en: "Health insurance questions: National Health Insurance Service ☎ 1577-1000 (multilingual)",
        zh: "健康保险咨询：国民健康保险公团 ☎ 1577-1000（可外语咨询）",
        vi: "Hỏi về bảo hiểm y tế: NHIS ☎ 1577-1000 (đa ngôn ngữ)",
      },
    ],
    actions: [
      { label: { ko: "지도에서 병원 보기", en: "Hospitals on the map", zh: "在地图上看医院", vi: "Xem bệnh viện trên bản đồ" }, href: "/map#cat=hospital" },
    ],
  },
  {
    id: "pharmacy",
    name: { ko: "약국", en: "Pharmacies", zh: "药店", vi: "Nhà thuốc" },
    short: {
      ko: "병원에서 받은 처방전을 약국에 내고 약을 받아요.",
      en: "Give the prescription from the clinic to a pharmacy to get your medicine.",
      zh: "把医院开的处方交给药店取药。",
      vi: "Đưa đơn thuốc của phòng khám cho nhà thuốc để lấy thuốc.",
    },
    details: [
      {
        ko: "약국 간판에는 '약' 또는 '약국'이라고 쓰여 있어요.",
        en: "Pharmacy signs say 약 or 약국.",
        zh: "药店招牌上写着“약”或“약국”。",
        vi: "Biển nhà thuốc ghi chữ 약 hoặc 약국.",
      },
      {
        ko: "감기약·진통제 같은 간단한 약은 처방전 없이 약국에서 살 수 있어요.",
        en: "Simple medicines like cold medicine and painkillers can be bought without a prescription.",
        zh: "感冒药、止痛药等常用药无需处方即可在药店购买。",
        vi: "Thuốc đơn giản như thuốc cảm, thuốc giảm đau có thể mua không cần đơn.",
      },
      {
        ko: "편의점에서도 일부 상비약(해열제, 소화제 등)을 팔아요.",
        en: "Convenience stores also sell some basic medicines (fever reducers, digestives).",
        zh: "便利店也出售部分常备药（退烧药、消化药等）。",
        vi: "Cửa hàng tiện lợi cũng bán một số thuốc thông dụng (hạ sốt, tiêu hóa).",
      },
    ],
    actions: [],
  },
];
