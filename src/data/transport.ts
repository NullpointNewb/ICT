import type { L, PlaceRegion } from "@/lib/i18n";

/**
 * 생활 가이드 > 교통 데이터.
 *
 * 원칙
 * - 요금·시간·노선은 공식 기관 자료만 넣는다. 확인하지 못한 값은 비워 두면(undefined)
 *   화면에 '공식 사이트에서 확인하세요'가 나온다. 임의로 채우지 않는다.
 * - 사진은 실제 그 교통수단을 찍은 것만, 출처·라이선스와 함께 넣는다. 없으면 아이콘이 나온다.
 * - 노선도 이미지는 이용 조건이 확인된 것만 넣고, 나머지는 공식 노선도 페이지 링크(mapUrl)로 대신한다.
 * - 두 지역에 걸친 교통수단(동해선, 부산김해경전철)은 한 번만 정의하고 TRANSPORT_BY_REGION에서 함께 쓴다.
 */

/** 공식 자료를 확인한 날 */
export const TRANSPORT_CHECKED_AT = "2026-11-27";

export type TransportKind = "metro" | "lrt" | "commuter" | "bus" | "intercity" | "ktx" | "rail" | "bike" | "pass";

export type Credit = { author: string; license: string; url: string };

export type TransportMode = {
  id: string;
  kind: TransportKind;
  name: L;
  /** 카드 앞면 한 줄 설명 */
  short: L;
  /** 노선 배지 안의 글자 (예: "1"). 없으면 아이콘 */
  lineLabel?: string;
  /** 노선 대표색 (도시철도) 또는 교통수단 구분색 */
  color: string;
  photo?: { src: string; alt: L; credit: Credit };
  /** 이용 조건이 확인된 노선도 이미지 */
  map?: { src: string; width: number; height: number; alt: L; credit: Credit };
  /** 공식 노선도 페이지 */
  mapUrl?: string;
  area: L;
  stations?: L;
  howTo: L[];
  card: L;
  /** 확인된 공식 요금. 없으면 '공식 사이트 확인' */
  fare?: L;
  /** 확인된 공식 운영 시간. 없으면 '공식 사이트 확인' */
  hours?: L;
  tips?: L[];
  links: { label: L; url: string; live?: boolean }[];
};

/* ───────────── 공통 문장 (여러 교통수단에서 함께 쓰는 것) ───────────── */

const TAP_IN_OUT_RAIL: L[] = [
  {
    ko: "개찰구에 교통카드를 찍고 들어가요.",
    en: "Tap your transit card at the gate to go in.",
    zh: "在闸机刷交通卡进站。",
    vi: "Chạm thẻ giao thông ở cổng để vào.",
  },
  {
    ko: "타는 방향(종착역 이름)을 확인하고 타요.",
    en: "Check the direction (the last station's name) before you board.",
    zh: "确认方向（终点站名称）后上车。",
    vi: "Kiểm tra hướng đi (tên ga cuối) rồi lên tàu.",
  },
  {
    ko: "내린 역의 개찰구에서 다시 카드를 찍고 나가요.",
    en: "Tap your card again at the gate when you leave.",
    zh: "出站时在闸机再刷一次卡。",
    vi: "Chạm thẻ lần nữa ở cổng khi ra.",
  },
];

const TAP_IN_OUT_BUS: L[] = [
  {
    ko: "앞문으로 타면서 단말기에 교통카드를 찍어요.",
    en: "Get on at the front door and tap your transit card.",
    zh: "从前门上车并刷交通卡。",
    vi: "Lên cửa trước và chạm thẻ giao thông.",
  },
  {
    ko: "내리기 전에 하차 벨을 눌러요.",
    en: "Press the stop bell before your stop.",
    zh: "到站前按下车铃。",
    vi: "Bấm chuông trước khi tới trạm.",
  },
  {
    ko: "뒷문으로 내리면서 카드를 한 번 더 찍어요.",
    en: "Tap your card again at the back door when you get off.",
    zh: "从后门下车时再刷一次卡。",
    vi: "Chạm thẻ lần nữa ở cửa sau khi xuống.",
  },
];

const TAP_OUT_TIP: L = {
  ko: "내릴 때 카드를 찍지 않으면 환승 할인을 받을 수 없어요.",
  en: "If you don't tap when getting off, you lose the transfer discount.",
  zh: "下车不刷卡就无法享受换乘优惠。",
  vi: "Không chạm thẻ khi xuống sẽ mất giảm giá chuyển tuyến.",
};

const TRAIN_TICKET_HOW_TO: L[] = [
  {
    ko: "'코레일+' 앱이나 코레일 홈페이지에서 미리 예매해요.",
    en: "Book ahead in the 'Korail+' app or on the Korail website.",
    zh: "提前在“코레일+（Korail+）”App或Korail官网订票。",
    vi: "Đặt vé trước trên ứng dụng 'Korail+' hoặc trang web Korail.",
  },
  {
    ko: "승차권에 적힌 열차 번호·호차·좌석을 확인해요.",
    en: "Check the train number, car and seat on your ticket.",
    zh: "确认车票上的车次、车厢和座位。",
    vi: "Kiểm tra số tàu, số toa và ghế trên vé.",
  },
  {
    ko: "출발 전에 승강장에 도착해서 지정된 좌석에 앉아요.",
    en: "Get to the platform before departure and sit in your seat.",
    zh: "发车前到达站台，坐到指定座位。",
    vi: "Có mặt ở sân ga trước giờ tàu chạy và ngồi đúng ghế.",
  },
];

const TRAIN_TICKET_CARD: L = {
  ko: "교통카드를 찍고 타는 열차가 아니에요. 승차권을 미리 사야 해요.",
  en: "You can't just tap a transit card — buy a ticket first.",
  zh: "不能直接刷交通卡乘车，需要先买票。",
  vi: "Không thể chỉ chạm thẻ giao thông — phải mua vé trước.",
};

const KORAIL_TIPS: L[] = [
  {
    ko: "2026년 9월부터 KTX와 SRT가 통합되어, 통합 열차는 '코레일+' 앱에서 예매해요.",
    en: "Since September 2026, KTX and SRT are merged. Book merged trains in the 'Korail+' app.",
    zh: "自2026年9月起KTX与SRT合并，合并后的列车请在“코레일+”App预订。",
    vi: "Từ tháng 9/2026, KTX và SRT đã hợp nhất. Đặt vé tàu hợp nhất trên ứng dụng 'Korail+'.",
  },
  {
    ko: "외국인 전용 '코레일 패스'(2~5일 자유 이용)가 있어요. 여권과 신용카드가 필요해요.",
    en: "Foreign visitors can buy a 'Korail Pass' (2–5 days of unlimited rides). You need a passport and a credit card.",
    zh: "外国人专用“Korail Pass”（2~5天不限次乘坐），需要护照和信用卡。",
    vi: "Có 'Korail Pass' dành cho người nước ngoài (đi không giới hạn 2–5 ngày). Cần hộ chiếu và thẻ tín dụng.",
  },
];

const KORAIL_LINKS: TransportMode["links"] = [
  { label: { ko: "코레일 공식 사이트", en: "Korail official site", zh: "Korail官网", vi: "Trang chính thức Korail" }, url: "https://www.korail.com" },
  {
    label: { ko: "코레일 패스 (외국인용)", en: "Korail Pass (for foreigners)", zh: "Korail Pass（外国人用）", vi: "Korail Pass (cho người nước ngoài)" },
    url: "https://www.korail.com/global/eng/passengerGuide/ticketTypes/korailpass",
  },
];

const INTERCITY_HOW_TO: L[] = [
  {
    ko: "예매 사이트에서 미리 사거나 터미널 매표소·무인발권기에서 사요.",
    en: "Buy online in advance, or at the terminal ticket counter or machine.",
    zh: "提前在订票网站购买，或在客运站售票处、自助售票机购买。",
    vi: "Mua trước trên mạng, hoặc tại quầy/máy bán vé ở bến xe.",
  },
  {
    ko: "인터넷으로 예매했다면 결제한 카드를 가져가요.",
    en: "If you booked online, bring the card you paid with.",
    zh: "网上预订的话，请带上付款用的卡。",
    vi: "Nếu đặt trên mạng, hãy mang theo thẻ đã dùng để thanh toán.",
  },
  {
    ko: "승차권에 적힌 승차홈(타는 곳)과 좌석 번호를 확인해요.",
    en: "Check the boarding gate and seat number on your ticket.",
    zh: "确认车票上的乘车口和座位号。",
    vi: "Kiểm tra cổng lên xe và số ghế trên vé.",
  },
];

const INTERCITY_CARD: L = {
  ko: "승차권을 사서 타요. 요금은 노선마다 달라요.",
  en: "Buy a ticket to ride. Fares depend on the route.",
  zh: "买票乘车，票价因线路而异。",
  vi: "Mua vé để đi. Giá vé tùy tuyến.",
};

const INTERCITY_LINKS: TransportMode["links"] = [
  {
    label: { ko: "시외버스 예매 (티머니)", en: "Intercity bus booking (Tmoney)", zh: "长途汽车订票（Tmoney）", vi: "Đặt vé xe liên tỉnh (Tmoney)" },
    url: "https://txbus.t-money.co.kr",
  },
  {
    label: { ko: "시외버스 예매 (영어)", en: "Intercity bus booking (English)", zh: "长途汽车订票（英文）", vi: "Đặt vé xe liên tỉnh (tiếng Anh)" },
    url: "https://intercitybuse.tmoney.co.kr",
  },
  { label: { ko: "고속버스 예매 (코버스)", en: "Express bus booking (Kobus)", zh: "高速巴士订票（Kobus）", vi: "Đặt vé xe tốc hành (Kobus)" }, url: "https://www.kobus.co.kr" },
];

/* ───────────── 교통수단별 색 (도시철도 외) ───────────── */

const C = {
  bus: "#0e8fa8", // brand-500
  intercity: "#0a5d6e", // brand-700
  rail: "#334155",
  bike: "#15803d",
  pass: "#d9532f", // coral-600
};

/* ───────────── 부산 도시철도 1~4호선 (공통 부분은 한 곳에서) ───────────── */

/**
 * 노선색: 부산교통공사가 색상 코드를 공개하지 않아 널리 쓰이는 값을 쓴다
 * (1호선 주황, 2호선 초록, 3호선 갈색, 4호선 파랑). 카드에는 번호를 항상 함께 표시한다.
 */
const HUMETRO_MAP = "https://www.humetro.busan.kr/homepage/default/page/subLocation.do?menu_no=1001010102";

function busanMetro(n: 1 | 2 | 3 | 4, color: string, short: L, stations: L, hours: L): TransportMode {
  const num = { ko: `${n}호선`, en: `Line ${n}`, zh: `${n}号线`, vi: `Tuyến ${n}` };
  return {
    id: `busan-line${n}`,
    kind: "metro",
    lineLabel: String(n),
    color,
    name: {
      ko: `부산 도시철도 ${num.ko}`,
      en: `Busan Metro ${num.en}`,
      zh: `釜山城市铁道${num.zh}`,
      vi: `Tàu điện Busan ${num.vi}`,
    },
    short,
    mapUrl: HUMETRO_MAP,
    area: {
      ko: "부산 시내 (부산교통공사 운영)",
      en: "Central Busan (run by Busan Transportation Corporation)",
      zh: "釜山市区（釜山交通公社运营）",
      vi: "Nội thành Busan (Tổng công ty Giao thông Busan vận hành)",
    },
    stations,
    howTo: TAP_IN_OUT_RAIL,
    card: {
      ko: "교통카드를 찍고 타요. 카드가 없으면 역 발매기에서 1회용 QR 승차권(어른 1,700원부터)을 사요.",
      en: "Tap a transit card. No card? Buy a single-use QR ticket at the station machine (adult from ₩1,700).",
      zh: "刷交通卡乘车。没有卡可在车站售票机买一次性二维码车票（成人1,700韩元起）。",
      vi: "Chạm thẻ giao thông. Không có thẻ thì mua vé QR dùng một lần ở máy bán vé (người lớn từ 1.700₩).",
    },
    fare: {
      ko: "1구간 1,600원 · 10km 넘으면 1,800원 (어른, 교통카드)",
      en: "₩1,600 · over 10 km ₩1,800 (adult, transit card)",
      zh: "1区间1,600韩元 · 超过10公里1,800韩元（成人，交通卡）",
      vi: "1.600₩ · trên 10 km 1.800₩ (người lớn, thẻ giao thông)",
    },
    hours,
    tips: [
      {
        ko: "내린 뒤 30분 안에 갈아타면 최대 2번까지 환승 할인돼요 (교통카드만).",
        en: "Transfer within 30 minutes of getting off for a discount — up to 2 times (transit card only).",
        zh: "下车后30分钟内换乘可享优惠，最多2次（仅限交通卡）。",
        vi: "Chuyển tuyến trong 30 phút sau khi xuống được giảm giá, tối đa 2 lần (chỉ thẻ giao thông).",
      },
      {
        ko: "'부산도시철도' 앱에서 1일권(6,000원)·3일권(13,000원)을 살 수 있어요. 외국인은 이메일로 비회원 이용이 돼요. 버스·동해선·경전철에는 쓸 수 없어요.",
        en: "The 'Busan Urban Railway' app sells 1-day (₩6,000) and 3-day (₩13,000) passes. Foreigners can use it without membership via email. Not valid on buses, the Donghae Line or BGL.",
        zh: "“부산도시철도”App可购买1日券（6,000韩元）、3日券（13,000韩元）。外国人可用电子邮箱以非会员身份使用。不能用于公交、东海线、轻轨。",
        vi: "Ứng dụng 'Busan Urban Railway' bán vé 1 ngày (6.000₩) và 3 ngày (13.000₩). Người nước ngoài dùng không cần thành viên qua email. Không dùng cho xe buýt, tuyến Donghae, BGL.",
      },
      {
        ko: "교통카드 남은 돈 환불은 역이 아니라 편의점에서 해요.",
        en: "Get leftover card balance refunded at a convenience store, not at the station.",
        zh: "交通卡余额退款在便利店办理，不在车站。",
        vi: "Hoàn tiền dư trong thẻ ở cửa hàng tiện lợi, không phải ở ga.",
      },
    ],
    links: [
      {
        label: { ko: "부산교통공사 (영어)", en: "Busan Transportation Corp. (English)", zh: "釜山交通公社（英文）", vi: "Tổng công ty Giao thông Busan (tiếng Anh)" },
        url: "https://www.humetro.busan.kr/english/main.do",
      },
      {
        label: { ko: "역별 시간표·다음 열차", en: "Station timetables & next trains", zh: "各站时刻表·下一班车", vi: "Lịch tàu theo ga & chuyến kế tiếp" },
        url: "https://www.humetro.busan.kr/homepage/default/stationtime/page/list.do?menu_no=1001010301",
        live: true,
      },
    ],
  };
}

/* ───────────── 교통수단 ───────────── */

const MODES: Record<string, TransportMode> = {
  /* ── 부산 ── */
  "busan-line1": busanMetro(
    1,
    "#F06A00",
    {
      ko: "다대포해수욕장 ~ 노포. 서면에서 2호선으로 갈아타요.",
      en: "Dadaepo Beach – Nopo. Change to Line 2 at Seomyeon.",
      zh: "多大浦海水浴场 ~ 老圃。在西面换乘2号线。",
      vi: "Dadaepo Beach – Nopo. Đổi sang tuyến 2 ở Seomyeon.",
    },
    {
      ko: "환승역: 서면(2호선) · 연산(3호선) · 동래(4호선) · 교대",
      en: "Transfers: Seomyeon (Line 2) · Yeonsan (Line 3) · Dongnae (Line 4) · Gyodae",
      zh: "换乘站：西面（2号线）· 莲山（3号线）· 东莱（4号线）· 教大",
      vi: "Ga chuyển tuyến: Seomyeon (tuyến 2) · Yeonsan (tuyến 3) · Dongnae (tuyến 4) · Gyodae",
    },
    {
      ko: "다대포해수욕장 출발 05:04~23:11 · 노포 출발 05:08~23:16",
      en: "From Dadaepo Beach 05:04–23:11 · From Nopo 05:08–23:16",
      zh: "多大浦海水浴场发车 05:04~23:11 · 老圃发车 05:08~23:16",
      vi: "Từ Dadaepo Beach 05:04–23:11 · Từ Nopo 05:08–23:16",
    },
  ),
  "busan-line2": busanMetro(
    2,
    "#81BF48",
    {
      ko: "장산 ~ 양산. 부산 동쪽과 서쪽을 길게 이어요.",
      en: "Jangsan – Yangsan. Crosses Busan from east to west.",
      zh: "长山 ~ 梁山。横贯釜山东西。",
      vi: "Jangsan – Yangsan. Nối dài từ đông sang tây Busan.",
    },
    {
      ko: "환승역: 벡스코 · 수영(3호선) · 서면(1호선) · 사상(김해경전철) · 덕천(3호선)",
      en: "Transfers: BEXCO · Suyeong (Line 3) · Seomyeon (Line 1) · Sasang (BGL) · Deokcheon (Line 3)",
      zh: "换乘站：BEXCO · 水营（3号线）· 西面（1号线）· 沙上（金海轻轨）· 德川（3号线）",
      vi: "Ga chuyển tuyến: BEXCO · Suyeong (tuyến 3) · Seomyeon (tuyến 1) · Sasang (BGL) · Deokcheon (tuyến 3)",
    },
    {
      ko: "장산 출발 05:18~23:11 · 양산 출발 05:12~23:07",
      en: "From Jangsan 05:18–23:11 · From Yangsan 05:12–23:07",
      zh: "长山发车 05:18~23:11 · 梁山发车 05:12~23:07",
      vi: "Từ Jangsan 05:18–23:11 · Từ Yangsan 05:12–23:07",
    },
  ),
  "busan-line3": busanMetro(
    3,
    "#BB8C00",
    {
      ko: "수영 ~ 대저. 대저에서 김해경전철로 갈아타요.",
      en: "Suyeong – Daejeo. Change to the Gimhae light rail at Daejeo.",
      zh: "水营 ~ 大渚。在大渚换乘金海轻轨。",
      vi: "Suyeong – Daejeo. Đổi sang tàu điện nhẹ Gimhae ở Daejeo.",
    },
    {
      ko: "환승역: 수영(2호선) · 연산(1호선) · 거제 · 미남(4호선) · 덕천(2호선) · 대저(김해경전철)",
      en: "Transfers: Suyeong (Line 2) · Yeonsan (Line 1) · Geoje · Minam (Line 4) · Deokcheon (Line 2) · Daejeo (BGL)",
      zh: "换乘站：水营（2号线）· 莲山（1号线）· 巨堤 · 美南（4号线）· 德川（2号线）· 大渚（金海轻轨）",
      vi: "Ga chuyển tuyến: Suyeong (tuyến 2) · Yeonsan (tuyến 1) · Geoje · Minam (tuyến 4) · Deokcheon (tuyến 2) · Daejeo (BGL)",
    },
    {
      ko: "수영 출발 05:20~23:59 · 대저 출발 05:16~23:40",
      en: "From Suyeong 05:20–23:59 · From Daejeo 05:16–23:40",
      zh: "水营发车 05:20~23:59 · 大渚发车 05:16~23:40",
      vi: "Từ Suyeong 05:20–23:59 · Từ Daejeo 05:16–23:40",
    },
  ),
  "busan-line4": busanMetro(
    4,
    "#217DCB",
    {
      ko: "미남 ~ 안평. 부산 북동쪽을 다녀요.",
      en: "Minam – Anpyeong. Serves north-east Busan.",
      zh: "美南 ~ 安平。运行于釜山东北部。",
      vi: "Minam – Anpyeong. Chạy ở phía đông bắc Busan.",
    },
    {
      ko: "환승역: 미남(3호선) · 동래(1호선)",
      en: "Transfers: Minam (Line 3) · Dongnae (Line 1)",
      zh: "换乘站：美南（3号线）· 东莱（1号线）",
      vi: "Ga chuyển tuyến: Minam (tuyến 3) · Dongnae (tuyến 1)",
    },
    {
      ko: "안평 출발 05:05~23:43 · 미남 출발 05:40~00:20",
      en: "From Anpyeong 05:05–23:43 · From Minam 05:40–00:20",
      zh: "安平发车 05:05~23:43 · 美南发车 05:40~00:20",
      vi: "Từ Anpyeong 05:05–23:43 · Từ Minam 05:40–00:20",
    },
  ),

  bgl: {
    id: "bgl",
    kind: "lrt",
    color: "#8652A1",
    name: { ko: "부산김해경전철", en: "Busan–Gimhae Light Rail (BGL)", zh: "釜山金海轻轨", vi: "Tàu điện nhẹ Busan–Gimhae (BGL)" },
    short: {
      ko: "부산 사상과 김해 시내를 이어요.",
      en: "Connects Sasang in Busan with downtown Gimhae.",
      zh: "连接釜山沙上与金海市区。",
      vi: "Nối Sasang (Busan) với trung tâm Gimhae.",
    },
    mapUrl: "https://www.bglrt.com/00014/00161/00162.web",
    area: {
      ko: "부산 사상 ~ 김해 가야대 (21개 역)",
      en: "Sasang (Busan) – Gaya University (Gimhae), 21 stations",
      zh: "釜山沙上 ~ 金海伽倻大学（21个站）",
      vi: "Sasang (Busan) – Đại học Gaya (Gimhae), 21 ga",
    },
    stations: {
      ko: "사상(2호선 환승) · 공항 · 대저(3호선 환승) · 김해대학 · 김해시청 · 봉황(김해여객터미널) · 가야대",
      en: "Sasang (Line 2) · Gonghang (Airport) · Daejeo (Line 3) · Gimhae Nat'l Univ. · Gimhae City Hall · Bonghwang (Gimhae Passenger Terminal) · Gaya Univ.",
      zh: "沙上（换乘2号线）· 机场 · 大渚（换乘3号线）· 金海大学 · 金海市厅 · 凤凰（金海客运站）· 伽倻大学",
      vi: "Sasang (tuyến 2) · Gonghang (Sân bay) · Daejeo (tuyến 3) · ĐH Gimhae · Tòa thị chính Gimhae · Bonghwang (bến xe Gimhae) · ĐH Gaya",
    },
    howTo: TAP_IN_OUT_RAIL,
    card: {
      ko: "티머니·캐시비·마이비 등 교통카드나 국내 후불 교통카드로 타요. 부산·김해·양산 버스·지하철과 무료 환승돼요.",
      en: "Use a transit card (T-money, Cashbee, Mybi…) or a Korean credit card with transit. Free transfers with Busan, Gimhae and Yangsan buses and metro.",
      zh: "使用T-money、Cashbee、Mybi等交通卡或韩国后付交通卡。与釜山·金海·梁山公交地铁免费换乘。",
      vi: "Dùng thẻ giao thông (T-money, Cashbee, Mybi…) hoặc thẻ tín dụng Hàn có chức năng giao thông. Chuyển miễn phí với xe buýt, tàu điện Busan, Gimhae, Yangsan.",
    },
    fare: {
      ko: "1구간 1,600원 · 2구간 1,800원 (어른, 교통카드)",
      en: "Zone 1 ₩1,600 · Zone 2 ₩1,800 (adult, transit card)",
      zh: "1区间1,600韩元 · 2区间1,800韩元（成人，交通卡）",
      vi: "Vùng 1: 1.600₩ · Vùng 2: 1.800₩ (người lớn, thẻ)",
    },
    hours: {
      ko: "약 05:00 ~ 23:40 (사상·가야대 출발, 2020년 시간표)",
      en: "About 05:00 – 23:40 (from Sasang / Gaya Univ., 2020 timetable)",
      zh: "约05:00 ~ 23:40（沙上·伽倻大学发车，2020年时刻表）",
      vi: "Khoảng 05:00 – 23:40 (từ Sasang / ĐH Gaya, lịch năm 2020)",
    },
    tips: [
      {
        ko: "만 65세 이상도 경전철은 어른 요금을 내요 (도시철도와 달라요).",
        en: "Seniors 65+ pay the adult fare on BGL (unlike the Busan Metro).",
        zh: "65岁以上老人乘轻轨也要付成人票价（与城市铁道不同）。",
        vi: "Người từ 65 tuổi vẫn trả giá người lớn trên BGL (khác tàu điện Busan).",
      },
      {
        ko: "2구간: 김해 바깥 구간과 부산 구간(대저~사상)을 오갈 때 적용돼요.",
        en: "Zone 2 applies when you ride between the outer Gimhae section and the Busan section (Daejeo–Sasang).",
        zh: "2区间：往返金海外围区段与釜山区段（大渚~沙上）时适用。",
        vi: "Vùng 2 áp dụng khi đi giữa đoạn ngoài Gimhae và đoạn Busan (Daejeo–Sasang).",
      },
      {
        ko: "공식 시간표가 2020년 기준이라, 타기 전에 시간표를 다시 확인하세요.",
        en: "The official timetable dates from 2020 — check it again before you ride.",
        zh: "官方时刻表为2020年版本，乘车前请再次确认。",
        vi: "Lịch chạy chính thức là bản năm 2020 — hãy kiểm tra lại trước khi đi.",
      },
    ],
    links: [
      { label: { ko: "부산김해경전철 공식 사이트", en: "BGL official site", zh: "釜山金海轻轨官网", vi: "Trang chính thức BGL" }, url: "https://www.bglrt.com" },
      { label: { ko: "시간표", en: "Timetable", zh: "时刻表", vi: "Lịch chạy" }, url: "https://www.bglrt.com/00149.web" },
      { label: { ko: "요금 안내", en: "Fares", zh: "票价", vi: "Giá vé" }, url: "https://www.bglrt.com/00014/00161/00163.web" },
      { label: { ko: "고객센터 055-310-9800", en: "Call center 055-310-9800", zh: "客服 055-310-9800", vi: "Tổng đài 055-310-9800" }, url: "tel:055-310-9800" },
    ],
  },

  donghae: {
    id: "donghae",
    kind: "commuter",
    // 코레일이 색상 코드를 공개하지 않아 널리 쓰이는 파란색을 쓴다.
    color: "#0054A6",
    name: { ko: "동해선 광역전철", en: "Donghae Line (Busan–Ulsan)", zh: "东海线广域电铁", vi: "Tuyến Donghae (Busan–Ulsan)" },
    short: {
      ko: "부산 부전역에서 울산 태화강역까지 가는 전철이에요.",
      en: "Commuter train from Bujeon (Busan) to Taehwagang (Ulsan).",
      zh: "从釜山釜田站开往蔚山太和江站的电车。",
      vi: "Tàu đi từ ga Bujeon (Busan) đến ga Taehwagang (Ulsan).",
    },
    area: {
      ko: "부산 부전 ~ 울산 태화강 (63.8km, 23개 역, 끝에서 끝까지 약 76분)",
      en: "Bujeon (Busan) – Taehwagang (Ulsan): 63.8 km, 23 stations, about 76 minutes end to end",
      zh: "釜山釜田 ~ 蔚山太和江（63.8公里，23个站，全程约76分钟）",
      vi: "Bujeon (Busan) – Taehwagang (Ulsan): 63,8 km, 23 ga, khoảng 76 phút",
    },
    stations: {
      ko: "부산 구간: 부전 ~ 월내 · 울산 구간: 서생 · 남창 · 망양 · 덕하 · 개운포 · 태화강",
      en: "Busan section: Bujeon – Wollae · Ulsan section: Seosaeng · Namchang · Mangyang · Deokha · Gaeunpo · Taehwagang",
      zh: "釜山区段：釜田 ~ 月内 · 蔚山区段：西生 · 南仓 · 望洋 · 德下 · 开云浦 · 太和江",
      vi: "Đoạn Busan: Bujeon – Wollae · Đoạn Ulsan: Seosaeng · Namchang · Mangyang · Deokha · Gaeunpo · Taehwagang",
    },
    howTo: TAP_IN_OUT_RAIL,
    card: {
      ko: "교통카드로 타면 부산 버스·지하철과 환승 할인이 돼요. 김해·양산 교통과는 환승이 안 돼요.",
      en: "With a transit card you get transfer discounts with Busan buses and metro — but not with Gimhae or Yangsan transit.",
      zh: "用交通卡可与釜山公交地铁享受换乘优惠，与金海·梁山交通不能换乘。",
      vi: "Dùng thẻ giao thông được giảm khi chuyển sang xe buýt, tàu điện Busan — không áp dụng với Gimhae, Yangsan.",
    },
    fare: {
      ko: "기본 1,600원 (10km까지, 교통카드) · 10km마다 +200원 · 부산↔울산을 넘으면 +200원",
      en: "₩1,600 for the first 10 km (card) · +₩200 per extra 10 km · +₩200 across the Busan–Ulsan boundary",
      zh: "基本1,600韩元（10公里内，交通卡）· 每增加10公里+200 · 跨釜山↔蔚山+200",
      vi: "1.600₩ cho 10 km đầu (thẻ) · +200₩ mỗi 10 km · +200₩ khi qua ranh giới Busan–Ulsan",
    },
    tips: [
      {
        ko: "출퇴근 시간에는 약 15분, 그 밖에는 25~30분마다 와요 (개통 당시 기준).",
        en: "Trains come about every 15 minutes at rush hour, every 25–30 minutes otherwise (as at opening).",
        zh: "高峰时段约15分钟一班，其他时段25~30分钟一班（开通时标准）。",
        vi: "Giờ cao điểm khoảng 15 phút/chuyến, giờ khác 25–30 phút (theo lúc khai trương).",
      },
      {
        ko: "승차권은 들어간 뒤 3시간 동안 쓸 수 있어요.",
        en: "A ticket is valid for 3 hours after you enter.",
        zh: "车票进站后3小时内有效。",
        vi: "Vé có hiệu lực 3 giờ sau khi vào ga.",
      },
      {
        ko: "울산 태화강역에서는 KTX-이음(강릉~부산)도 탈 수 있어요.",
        en: "At Taehwagang Station you can also take KTX-Eum (Gangneung–Busan).",
        zh: "在蔚山太和江站也可乘坐KTX-이음（江陵~釜山）。",
        vi: "Ở ga Taehwagang cũng có thể đi KTX-Eum (Gangneung–Busan).",
      },
    ],
    links: [
      { label: { ko: "코레일 공식 사이트", en: "Korail official site", zh: "Korail官网", vi: "Trang chính thức Korail" }, url: "https://www.korail.com" },
      {
        label: { ko: "부산 환승 요금 안내", en: "Busan transfer fares", zh: "釜山换乘票价", vi: "Giá vé chuyển tuyến Busan" },
        url: "https://www.humetro.busan.kr/homepage/default/page/subLocation.do?menu_no=100101050301",
      },
    ],
  },

  "busan-bus": {
    id: "busan-bus",
    kind: "bus",
    color: C.bus,
    name: { ko: "부산 시내버스", en: "Busan city bus", zh: "釜山市内公交", vi: "Xe buýt nội thành Busan" },
    short: {
      ko: "지하철이 안 가는 곳까지 부산 곳곳을 다녀요.",
      en: "Goes all over Busan, including places the metro doesn't reach.",
      zh: "通往釜山各处，包括地铁不到的地方。",
      vi: "Đi khắp Busan, cả những nơi tàu điện không tới.",
    },
    mapUrl: "https://bus.busan.go.kr",
    area: { ko: "부산 전역", en: "All of Busan", zh: "釜山全境", vi: "Toàn Busan" },
    howTo: TAP_IN_OUT_BUS,
    card: {
      ko: "교통카드로 내면 내린 뒤 30분 안에 최대 2번 환승 할인돼요. 현금은 일반버스 1,700원이고 환승 할인이 없어요.",
      en: "With a transit card, transfer within 30 minutes for a discount (up to 2 times). Cash is ₩1,700 on regular buses, with no transfer discount.",
      zh: "用交通卡下车后30分钟内换乘可享优惠（最多2次）。普通公交现金1,700韩元，无换乘优惠。",
      vi: "Dùng thẻ giao thông, chuyển tuyến trong 30 phút được giảm (tối đa 2 lần). Tiền mặt xe thường 1.700₩, không giảm khi chuyển.",
    },
    fare: {
      ko: "일반 1,550원 · 좌석 2,100원 · 심야 2,000원 · 마을 1,480원 (어른, 교통카드)",
      en: "Regular ₩1,550 · Seat ₩2,100 · Late-night ₩2,000 · Village ₩1,480 (adult, card)",
      zh: "普通1,550 · 座席2,100 · 深夜2,000 · 社区1,480韩元（成人，交通卡）",
      vi: "Thường 1.550₩ · Ghế ngồi 2.100₩ · Đêm 2.000₩ · Xe làng 1.480₩ (người lớn, thẻ)",
    },
    tips: [
      TAP_OUT_TIP,
      {
        ko: "알리페이·위챗페이 등으로 버스 안 제로페이 QR을 찍어 낼 수 있어요 (1명 1,700원, 환승 할인 없음).",
        en: "You can pay with Alipay, WeChat Pay and similar apps by scanning the ZeroPay QR on the bus (₩1,700 per person, no transfer discount).",
        zh: "可用支付宝、微信支付等扫描车内ZeroPay二维码付款（每人1,700韩元，无换乘优惠）。",
        vi: "Có thể trả bằng Alipay, WeChat Pay… bằng cách quét mã QR ZeroPay trên xe (1.700₩/người, không giảm khi chuyển).",
      },
      {
        ko: "같은 번호 버스로 다시 타면 환승 할인이 안 돼요.",
        en: "No transfer discount when you re-board the same bus route.",
        zh: "再次乘坐同一线路的公交不享受换乘优惠。",
        vi: "Không giảm giá khi lên lại xe cùng số tuyến.",
      },
    ],
    links: [
      { label: { ko: "부산 실시간 버스 정보 (BIMS)", en: "Busan live bus info (BIMS)", zh: "釜山实时公交信息（BIMS）", vi: "Xe buýt Busan trực tiếp (BIMS)" }, url: "https://bus.busan.go.kr", live: true },
      { label: { ko: "환승 안내", en: "Transfer rules", zh: "换乘说明", vi: "Quy định chuyển tuyến" }, url: "https://bus.busan.go.kr/busanBIMS/bus_info/busInfo_transfer.asp" },
      { label: { ko: "부산시 대중교통 요금", en: "Busan transit fares", zh: "釜山公共交通票价", vi: "Giá vé giao thông Busan" }, url: "https://www.busan.go.kr/depart/ecnmahpublicfee01" },
    ],
  },

  dongbaek: {
    id: "dongbaek",
    kind: "pass",
    color: C.pass,
    name: { ko: "동백패스", en: "Dongbaek Pass", zh: "冬柏通票", vi: "Dongbaek Pass" },
    short: {
      ko: "한 달 교통비가 45,000원을 넘으면 넘은 만큼 돌려줘요.",
      en: "Spend over ₩45,000 a month on transit and get the extra back.",
      zh: "每月交通费超过45,000韩元，超出部分返还。",
      vi: "Chi hơn 45.000₩ tiền đi lại mỗi tháng sẽ được hoàn phần vượt.",
    },
    area: {
      ko: "부산 시내버스·마을버스·도시철도·부산김해경전철·동해선 (2000번대 좌석버스 제외)",
      en: "Busan city and village buses, metro, BGL and the Donghae Line (not 2000-series seat buses)",
      zh: "釜山市内公交·社区公交·城市铁道·釜山金海轻轨·东海线（2000路段座席巴士除外）",
      vi: "Xe buýt nội thành & xe làng Busan, tàu điện, BGL, tuyến Donghae (trừ xe ghế ngồi số 2000)",
    },
    howTo: [
      {
        ko: "동백전 선불 교통카드를 만들어요 (외국인등록증이 있는 만 18세 이상).",
        en: "Get a Dongbaekjeon prepaid transit card (registered foreigners aged 18+).",
        zh: "办理冬柏钱预付交通卡（持外国人登录证、年满18岁）。",
        vi: "Làm thẻ giao thông trả trước Dongbaekjeon (người có thẻ ARC, từ 18 tuổi).",
      },
      {
        ko: "동백전 앱이나 부산은행 지점에서 동백패스에 가입해요.",
        en: "Sign up for Dongbaek Pass in the Dongbaekjeon app or at a Busan Bank branch.",
        zh: "在冬柏钱App或釜山银行网点加入冬柏通票。",
        vi: "Đăng ký Dongbaek Pass trên ứng dụng Dongbaekjeon hoặc tại chi nhánh Busan Bank.",
      },
      {
        ko: "편의점이나 지하철역에서 카드를 충전해서 타요.",
        en: "Top up the card at convenience stores or metro stations and ride.",
        zh: "在便利店或地铁站充值后乘车。",
        vi: "Nạp tiền ở cửa hàng tiện lợi hoặc ga tàu rồi đi.",
      },
      {
        ko: "다음 달 10일쯤 동백전(부산 지역화폐)으로 돌려받아요.",
        en: "Around the 10th of the next month, the refund arrives as Dongbaekjeon (Busan local currency).",
        zh: "次月10日左右以冬柏钱（釜山地方货币）返还。",
        vi: "Khoảng ngày 10 tháng sau, tiền hoàn về dưới dạng Dongbaekjeon (tiền địa phương Busan).",
      },
    ],
    card: {
      ko: "외국인은 '동백전 선불 교통카드'로 가입할 수 있어요.",
      en: "Foreign residents can join with the Dongbaekjeon prepaid transit card.",
      zh: "外国人可用“冬柏钱预付交通卡”加入。",
      vi: "Người nước ngoài có thể tham gia bằng thẻ trả trước Dongbaekjeon.",
    },
    fare: {
      ko: "월 45,000원 넘게 쓰면 넘은 금액을 돌려받아요 (최대 45,000원)",
      en: "Spending above ₩45,000 a month is refunded (up to ₩45,000)",
      zh: "每月超过45,000韩元的部分返还（最多45,000韩元）",
      vi: "Phần chi vượt 45.000₩/tháng được hoàn (tối đa 45.000₩)",
    },
    tips: [
      {
        ko: "외국인등록증이 없는 단기 관광객은 가입할 수 없어요.",
        en: "Short-term tourists without an ARC can't join.",
        zh: "没有外国人登录证的短期游客不能加入。",
        vi: "Khách du lịch ngắn hạn không có thẻ ARC không thể tham gia.",
      },
      {
        ko: "휴대폰이 본인 명의가 아니면 부산은행 지점에 가서 가입해요.",
        en: "If your phone isn't in your own name, sign up at a Busan Bank branch.",
        zh: "手机不是本人名义的，请到釜山银行网点办理。",
        vi: "Nếu điện thoại không đứng tên bạn, hãy đăng ký tại chi nhánh Busan Bank.",
      },
      {
        ko: "삼성페이 같은 모바일 결제와, 한 카드로 여러 명이 낸 요금은 계산에 안 들어가요.",
        en: "Mobile payments (e.g. Samsung Pay) and fares paid for several people on one card don't count.",
        zh: "三星支付等移动支付，以及一张卡为多人付的车费不计入。",
        vi: "Thanh toán di động (như Samsung Pay) và tiền vé trả cho nhiều người bằng một thẻ không được tính.",
      },
      {
        ko: "K-패스와 함께 쓸 때의 혜택은 공식 사이트에서 확인하세요.",
        en: "Check the official sites for how it combines with K-Pass.",
        zh: "与K-Pass同时使用时的优惠请在官网确认。",
        vi: "Xem trang chính thức để biết cách dùng chung với K-Pass.",
      },
    ],
    links: [
      { label: { ko: "동백패스 (외국인용 선불카드)", en: "Dongbaek Pass (prepaid card for foreigners)", zh: "冬柏通票（外国人预付卡）", vi: "Dongbaek Pass (thẻ trả trước cho người nước ngoài)" }, url: "https://www.busan.go.kr/eng/prepaid-dongbaekpass" },
      { label: { ko: "K-패스 공식 사이트", en: "K-Pass official site", zh: "K-Pass官网", vi: "Trang chính thức K-Pass" }, url: "https://www.korea-pass.kr" },
    ],
  },

  /* ── 울산 ── */
  "ulsan-bus": {
    id: "ulsan-bus",
    kind: "bus",
    color: C.bus,
    name: { ko: "울산 시내버스", en: "Ulsan city bus", zh: "蔚山市内公交", vi: "Xe buýt nội thành Ulsan" },
    short: {
      ko: "지하철이 없는 울산의 주요 교통수단이에요.",
      en: "Ulsan has no subway — buses are the main way to get around.",
      zh: "蔚山没有地铁，公交是主要交通工具。",
      vi: "Ulsan không có tàu điện ngầm — xe buýt là phương tiện chính.",
    },
    mapUrl: "https://its.ulsan.kr/route/route.do",
    area: {
      ko: "울산 전역. 일부 노선은 양산·경주까지 가요.",
      en: "All of Ulsan. Some routes go to Yangsan and Gyeongju.",
      zh: "蔚山全境，部分线路通往梁山、庆州。",
      vi: "Toàn Ulsan. Một số tuyến đi Yangsan và Gyeongju.",
    },
    stations: {
      ko: "울산역(KTX) → 시내: 리무진 5001번, 급행 1733번, 일반 513·523번",
      en: "Ulsan Station (KTX) → downtown: limousine 5001, express 1733, regular 513 and 523",
      zh: "蔚山站（KTX）→ 市区：机场大巴5001路、急行1733路、普通513·523路",
      vi: "Ga Ulsan (KTX) → trung tâm: limousine 5001, tốc hành 1733, xe thường 513 và 523",
    },
    howTo: TAP_IN_OUT_BUS,
    card: {
      ko: "교통카드로 내면 40분 안에 다른 버스로 무료 환승돼요. 1명당 카드 1장.",
      en: "With a transit card, transfer free to another bus within 40 minutes. One card per person.",
      zh: "用交通卡支付，40分钟内换乘其他公交免费。每人一张卡。",
      vi: "Dùng thẻ giao thông được chuyển xe buýt khác miễn phí trong 40 phút. Mỗi người một thẻ.",
    },
    fare: {
      ko: "일반 1,500원 · 좌석 2,300원 · 리무진 3,900원 (어른, 교통카드)",
      en: "Regular ₩1,500 · Express seat ₩2,300 · Limousine ₩3,900 (adult, card)",
      zh: "普通1,500韩元 · 座席2,300韩元 · 机场大巴3,900韩元（成人，交通卡）",
      vi: "Thường 1.500₩ · Ghế ngồi 2.300₩ · Limousine 3.900₩ (người lớn, thẻ)",
    },
    tips: [
      TAP_OUT_TIP,
      {
        ko: "현금은 100원 더 비싸고(일반 1,600원) 환승 할인이 없어요.",
        en: "Cash costs ₩100 more (regular ₩1,600) and gets no transfer discount.",
        zh: "现金贵100韩元（普通1,600韩元），且没有换乘优惠。",
        vi: "Tiền mặt đắt hơn 100₩ (thường 1.600₩) và không được giảm khi chuyển tuyến.",
      },
      {
        ko: "같은 번호 버스로 갈아타면 무료 환승이 안 돼요.",
        en: "No free transfer to a bus with the same route number.",
        zh: "换乘相同线路号的公交不免费。",
        vi: "Không được chuyển miễn phí sang xe cùng số tuyến.",
      },
    ],
    links: [
      { label: { ko: "울산 실시간 버스 정보", en: "Ulsan live bus info", zh: "蔚山实时公交信息", vi: "Thông tin xe buýt Ulsan trực tiếp" }, url: "https://its.ulsan.kr", live: true },
      { label: { ko: "버스 시간표", en: "Bus timetables", zh: "公交时刻表", vi: "Lịch chạy xe buýt" }, url: "http://www.ulsanbus.or.kr/bbs/board.php?bo_table=time" },
      { label: { ko: "울산시 교통 안내", en: "Ulsan City transport guide", zh: "蔚山市交通指南", vi: "Hướng dẫn giao thông Ulsan" }, url: "https://www.ulsan.go.kr/u/traffic/contents.ulsan?mId=001003002000000000" },
    ],
  },

  ktx: {
    id: "ktx",
    kind: "ktx",
    color: C.rail,
    name: { ko: "KTX (울산역)", en: "KTX (Ulsan Station)", zh: "KTX（蔚山站）", vi: "KTX (ga Ulsan)" },
    short: {
      ko: "서울 등 먼 도시로 가는 고속열차예요. 울산역은 울주군에 있어요.",
      en: "High-speed train to Seoul and other far cities. Ulsan Station is in Ulju-gun.",
      zh: "开往首尔等远方城市的高铁。蔚山站位于蔚州郡。",
      vi: "Tàu cao tốc đi Seoul và các thành phố xa. Ga Ulsan nằm ở Ulju-gun.",
    },
    area: {
      ko: "울산역(울주군 삼남읍 울산역로 177) — 경부고속선. 시내까지 차로 약 30분.",
      en: "Ulsan Station (177 Ulsanyeok-ro, Samnam-eup, Ulju-gun) on the Gyeongbu High-Speed Line. About 30 min by car to downtown.",
      zh: "蔚山站（蔚州郡三南邑蔚山站路177）— 京釜高速线。开车到市区约30分钟。",
      vi: "Ga Ulsan (177 Ulsanyeok-ro, Samnam-eup, Ulju-gun) trên tuyến cao tốc Gyeongbu. Khoảng 30 phút lái xe vào trung tâm.",
    },
    stations: {
      ko: "울산역 → 시내 버스: 리무진 5001번, 급행 1733번, 일반 513·523번. 태화강역에도 KTX-이음(강릉~부산)이 하루 3번씩 서요.",
      en: "Ulsan Station → downtown buses: limousine 5001, express 1733, regular 513 and 523. KTX-Eum (Gangneung–Busan) also stops at Taehwagang Station 3 times a day each way.",
      zh: "蔚山站 → 市区公交：机场大巴5001路、急行1733路、普通513·523路。KTX-이음（江陵~釜山）每天各方向3班停靠太和江站。",
      vi: "Ga Ulsan → xe buýt vào trung tâm: limousine 5001, tốc hành 1733, xe thường 513 và 523. KTX-Eum (Gangneung–Busan) cũng dừng ở ga Taehwagang 3 chuyến mỗi chiều/ngày.",
    },
    howTo: TRAIN_TICKET_HOW_TO,
    card: TRAIN_TICKET_CARD,
    fare: {
      ko: "구간마다 달라요 (예: 서울~부산 54,400원)",
      en: "Depends on the route (e.g. Seoul–Busan ₩54,400)",
      zh: "因区间而异（例：首尔~釜山54,400韩元）",
      vi: "Tùy chặng (ví dụ Seoul–Busan 54.400₩)",
    },
    tips: KORAIL_TIPS,
    links: [
      ...KORAIL_LINKS,
      {
        label: { ko: "울산역 안내", en: "Ulsan Station info", zh: "蔚山站信息", vi: "Thông tin ga Ulsan" },
        url: "https://www.letskorail.com/ebizprd/stationKtxViewPark.do?searchCondition=ktx1&stationSeq=10281794&znCd=V190",
      },
    ],
  },

  "ulsan-intercity": {
    id: "ulsan-intercity",
    kind: "intercity",
    color: C.intercity,
    name: { ko: "시외·고속버스 (울산)", en: "Intercity & express buses (Ulsan)", zh: "长途·高速巴士（蔚山）", vi: "Xe liên tỉnh & tốc hành (Ulsan)" },
    short: {
      ko: "다른 도시로 갈 때 타요. 터미널은 남구 삼산동에 있어요.",
      en: "For trips to other cities. The terminals are in Samsan-dong, Nam-gu.",
      zh: "去其他城市时乘坐，客运站在南区三山洞。",
      vi: "Dùng để đi thành phố khác. Bến xe ở Samsan-dong, Nam-gu.",
    },
    area: { ko: "울산 ↔ 다른 시·도", en: "Ulsan ↔ other cities and provinces", zh: "蔚山 ↔ 其他市道", vi: "Ulsan ↔ các tỉnh thành khác" },
    stations: {
      ko: "울산시외버스터미널 (남구 화합로 133) · 울산고속버스터미널 (남구 삼산로 288) · 언양시외버스터미널",
      en: "Ulsan Intercity Bus Terminal (133 Hwahap-ro, Nam-gu) · Ulsan Express Bus Terminal (288 Samsan-ro, Nam-gu) · Eonyang Intercity Bus Terminal",
      zh: "蔚山长途汽车客运站（南区和合路133）· 蔚山高速巴士客运站（南区三山路288）· 彦阳长途汽车客运站",
      vi: "Bến xe liên tỉnh Ulsan (133 Hwahap-ro, Nam-gu) · Bến xe tốc hành Ulsan (288 Samsan-ro, Nam-gu) · Bến xe liên tỉnh Eonyang",
    },
    howTo: INTERCITY_HOW_TO,
    card: INTERCITY_CARD,
    links: [
      { label: { ko: "버스타고 (울산 시외버스)", en: "Bustago (Ulsan intercity)", zh: "Bustago（蔚山长途）", vi: "Bustago (xe liên tỉnh Ulsan)" }, url: "http://www.bustago.or.kr" },
      ...INTERCITY_LINKS,
    ],
  },

  /* ── 경남 ── */
  "gyeongnam-bus": {
    id: "gyeongnam-bus",
    kind: "bus",
    color: C.bus,
    name: { ko: "경남 시내버스", en: "Gyeongnam city buses", zh: "庆南市内公交", vi: "Xe buýt nội thành Gyeongnam" },
    short: {
      ko: "시·군마다 따로 운영해요. 창원에는 버스 전용 BRT가 있어요.",
      en: "Each city runs its own buses. Changwon has a BRT bus lane.",
      zh: "各市郡分别运营。昌原有BRT公交专用道。",
      vi: "Mỗi thành phố có xe buýt riêng. Changwon có làn BRT.",
    },
    area: {
      ko: "경남 18개 시·군 (창원, 김해, 진주, 거제, 양산 등)",
      en: "All 18 cities and counties of Gyeongnam (Changwon, Gimhae, Jinju, Geoje, Yangsan…)",
      zh: "庆南18个市郡（昌原、金海、晋州、巨济、梁山等）",
      vi: "18 thành phố, huyện của Gyeongnam (Changwon, Gimhae, Jinju, Geoje, Yangsan…)",
    },
    stations: {
      ko: "창원 S-BRT: 원이대로 도계광장 ~ 가음정사거리 (2024년 5월 개통)",
      en: "Changwon S-BRT: Wonidaero, Dogye Square – Gaeumjeong intersection (opened May 2024)",
      zh: "昌原S-BRT：元伊大路 道溪广场 ~ 加音丁十字路口（2024年5月开通）",
      vi: "Changwon S-BRT: đường Wonidaero, quảng trường Dogye – ngã tư Gaeumjeong (mở tháng 5/2024)",
    },
    howTo: TAP_IN_OUT_BUS,
    card: {
      ko: "교통카드로 내면 무료 환승돼요. 창원은 최대 2번, 내린 뒤 25분 안에 타야 해요.",
      en: "Transfers are free with a transit card. In Changwon: up to 2 transfers, board within 25 minutes.",
      zh: "用交通卡可免费换乘。昌原最多2次，下车后25分钟内上车。",
      vi: "Dùng thẻ giao thông được chuyển tuyến miễn phí. Ở Changwon: tối đa 2 lần, lên xe trong 25 phút.",
    },
    fare: {
      ko: "어른 1,650원 (교통카드) · 현금 1,700원 — 2025년 8월부터 경남 전체",
      en: "Adult ₩1,650 (card) · ₩1,700 cash — all of Gyeongnam since Aug 2025",
      zh: "成人1,650韩元（交通卡）· 现金1,700韩元 — 2025年8月起庆南全境",
      vi: "Người lớn 1.650₩ (thẻ) · 1.700₩ tiền mặt — toàn Gyeongnam từ 8/2025",
    },
    tips: [
      TAP_OUT_TIP,
      {
        ko: "창원 읍·면 노선으로 갈아탈 때는 50분 안에 타면 돼요.",
        en: "In Changwon, you have 50 minutes when transferring to a town/township (읍·면) route.",
        zh: "昌原换乘邑·面线路时，50分钟内上车即可。",
        vi: "Ở Changwon, chuyển sang tuyến thị trấn/xã (읍·면) có 50 phút.",
      },
      {
        ko: "창원에서 김해·함안 버스로 갈아타면 무료 환승은 1번만 돼요.",
        en: "Between Changwon and Gimhae/Haman buses, only 1 free transfer.",
        zh: "昌原与金海·咸安公交之间只能免费换乘1次。",
        vi: "Giữa xe buýt Changwon và Gimhae/Haman chỉ được chuyển miễn phí 1 lần.",
      },
    ],
    links: [
      { label: { ko: "창원 실시간 버스 정보", en: "Changwon live bus info", zh: "昌原实时公交信息", vi: "Xe buýt Changwon trực tiếp" }, url: "https://bus.changwon.go.kr", live: true },
      { label: { ko: "김해 실시간 버스 정보", en: "Gimhae live bus info", zh: "金海实时公交信息", vi: "Xe buýt Gimhae trực tiếp" }, url: "https://bus.gimhae.go.kr/ver5/main/index.php", live: true },
      { label: { ko: "진주 실시간 버스 정보", en: "Jinju live bus info", zh: "晋州实时公交信息", vi: "Xe buýt Jinju trực tiếp" }, url: "https://bis.jinju.go.kr", live: true },
      { label: { ko: "창원시 버스 요금·환승 안내", en: "Changwon fares & transfers", zh: "昌原市公交票价·换乘", vi: "Giá vé & chuyển tuyến Changwon" }, url: "http://www.changwon.go.kr/cwportal/depart/11064/13466/13584.web" },
    ],
  },

  "gyeongnam-intercity": {
    id: "gyeongnam-intercity",
    kind: "intercity",
    color: C.intercity,
    name: { ko: "시외·고속버스 (경남)", en: "Intercity & express buses (Gyeongnam)", zh: "长途·高速巴士（庆南）", vi: "Xe liên tỉnh & tốc hành (Gyeongnam)" },
    short: {
      ko: "경남의 도시와 도시 사이를 오갈 때 많이 타요.",
      en: "The usual way to travel between cities in Gyeongnam.",
      zh: "往返庆南各城市之间时常乘坐。",
      vi: "Cách phổ biến để đi giữa các thành phố ở Gyeongnam.",
    },
    area: { ko: "경남 각 도시 ↔ 다른 도시", en: "Gyeongnam cities ↔ other cities", zh: "庆南各城市 ↔ 其他城市", vi: "Các thành phố Gyeongnam ↔ thành phố khác" },
    stations: {
      ko: "창원종합버스터미널 · 마산시외버스터미널 · 마산남부시외버스터미널 · 김해여객터미널(경전철 봉황역 옆) · 진주시외버스터미널",
      en: "Changwon Bus Terminal · Masan Intercity Bus Terminal · Masan Nambu Terminal · Gimhae Passenger Terminal (next to Bonghwang light-rail station) · Jinju Intercity Bus Terminal",
      zh: "昌原综合客运站 · 马山长途汽车客运站 · 马山南部客运站 · 金海客运站（轻轨凤凰站旁）· 晋州长途汽车客运站",
      vi: "Bến xe tổng hợp Changwon · Bến xe liên tỉnh Masan · Bến Masan Nambu · Bến xe Gimhae (cạnh ga Bonghwang) · Bến xe liên tỉnh Jinju",
    },
    howTo: INTERCITY_HOW_TO,
    card: INTERCITY_CARD,
    links: [
      ...INTERCITY_LINKS,
      { label: { ko: "창원종합버스터미널", en: "Changwon Bus Terminal", zh: "昌原综合客运站", vi: "Bến xe tổng hợp Changwon" }, url: "http://www.cwsisul.or.kr/_chbustu/index.php" },
      { label: { ko: "진주시외버스터미널", en: "Jinju Intercity Bus Terminal", zh: "晋州长途汽车客运站", vi: "Bến xe liên tỉnh Jinju" }, url: "http://www.jinjuterminal.kr/" },
    ],
  },

  nubija: {
    id: "nubija",
    kind: "bike",
    color: C.bike,
    name: { ko: "창원 공영자전거 누비자", en: "Changwon Nubija public bikes", zh: "昌原公共自行车Nubija", vi: "Xe đạp công cộng Nubija (Changwon)" },
    short: {
      ko: "창원 곳곳의 대여소에서 앱으로 빌리는 자전거예요.",
      en: "Rent a bike with the app at stations across Changwon.",
      zh: "用App在昌原各处租车点租借自行车。",
      vi: "Thuê xe đạp bằng ứng dụng tại các trạm khắp Changwon.",
    },
    area: { ko: "창원시 전역의 누비자 대여소(터미널)", en: "Nubija stations across Changwon", zh: "昌原全市的Nubija租车点", vi: "Các trạm Nubija khắp Changwon" },
    howTo: [
      {
        ko: "'누비자' 앱을 설치하고 가입해요 (휴대폰 인증 필요).",
        en: "Install the 'Nubija' app and sign up (phone verification required).",
        zh: "安装“누비자（Nubija）”App并注册（需手机验证）。",
        vi: "Cài ứng dụng 'Nubija' và đăng ký (cần xác minh điện thoại).",
      },
      { ko: "앱에서 이용권을 사요.", en: "Buy a pass in the app.", zh: "在App里购买使用券。", vi: "Mua vé trong ứng dụng." },
      {
        ko: "'대여'를 누르고 자전거 잠금장치의 QR코드를 찍어요.",
        en: "Tap 'Rent' and scan the QR code on the bike lock.",
        zh: "点击“租借”，扫描车锁上的二维码。",
        vi: "Bấm 'Thuê' và quét mã QR trên khóa xe.",
      },
      { ko: "다 타면 누비자 대여소에 반납해요.", en: "Return the bike at a Nubija station.", zh: "骑完后还到Nubija租车点。", vi: "Trả xe tại trạm Nubija." },
    ],
    card: {
      ko: "교통카드가 아니라 앱으로 결제해요 (신용카드, 카카오페이, 토스페이 등).",
      en: "Pay in the app, not with a transit card (credit card, KakaoPay, TossPay…).",
      zh: "不用交通卡，在App内支付（信用卡、KakaoPay、TossPay等）。",
      vi: "Thanh toán trong ứng dụng, không dùng thẻ giao thông (thẻ tín dụng, KakaoPay, TossPay…).",
    },
    fare: {
      ko: "1일권 1,000원 · 7일권 2,000원 · 30일권 4,000원 · 1년 30,000원 (한 번에 90분까지 무료)",
      en: "1 day ₩1,000 · 7 days ₩2,000 · 30 days ₩4,000 · 1 year ₩30,000 (first 90 min of each ride free)",
      zh: "1日券1,000 · 7日券2,000 · 30日券4,000 · 1年30,000韩元（每次90分钟内免费）",
      vi: "1 ngày 1.000₩ · 7 ngày 2.000₩ · 30 ngày 4.000₩ · 1 năm 30.000₩ (mỗi lượt miễn phí 90 phút đầu)",
    },
    hours: { ko: "04:00 ~ 다음 날 01:00", en: "04:00 – 01:00 next day", zh: "04:00 ~ 次日01:00", vi: "04:00 – 01:00 hôm sau" },
    tips: [
      {
        ko: "90분이 넘으면 30분마다 500원이 추가돼요 (최대 1,500원).",
        en: "After 90 minutes, ₩500 per 30 minutes (max ₩1,500).",
        zh: "超过90分钟后每30分钟加收500韩元（最多1,500韩元）。",
        vi: "Quá 90 phút: thêm 500₩ mỗi 30 phút (tối đa 1.500₩).",
      },
      { ko: "만 13세 이상 이용할 수 있어요.", en: "Riders must be 13 or older.", zh: "年满13岁方可使用。", vi: "Người dùng phải từ 13 tuổi trở lên." },
      {
        ko: "가입에 휴대폰 인증이 필요해요. 외국인 가입은 고객센터(1577-2114)에 먼저 물어보세요.",
        en: "Sign-up needs phone verification. Foreigners should ask the help center (1577-2114) first.",
        zh: "注册需手机验证。外国人请先咨询客服中心（1577-2114）。",
        vi: "Đăng ký cần xác minh điện thoại. Người nước ngoài nên hỏi trung tâm hỗ trợ (1577-2114) trước.",
      },
    ],
    links: [
      { label: { ko: "누비자 공식 사이트", en: "Nubija official site", zh: "Nubija官网", vi: "Trang chính thức Nubija" }, url: "https://www.nubija.com" },
      { label: { ko: "이용 방법", en: "How to use", zh: "使用方法", vi: "Cách sử dụng" }, url: "https://www.nubija.com/use/guide" },
      { label: { ko: "고객센터 1577-2114", en: "Help center 1577-2114", zh: "客服中心 1577-2114", vi: "Hỗ trợ 1577-2114" }, url: "tel:1577-2114" },
    ],
  },

  "gyeongnam-rail": {
    id: "gyeongnam-rail",
    kind: "rail",
    color: C.rail,
    name: { ko: "철도 (경전선·KTX)", en: "Trains (Gyeongjeon Line & KTX)", zh: "铁路（庆全线·KTX）", vi: "Tàu hỏa (tuyến Gyeongjeon & KTX)" },
    short: {
      ko: "창원·마산 등에서 KTX와 일반열차를 탈 수 있어요.",
      en: "Catch KTX and regular trains at Changwon, Masan and more.",
      zh: "可在昌原、马山等地乘坐KTX和普通列车。",
      vi: "Đi KTX và tàu thường tại Changwon, Masan…",
    },
    area: {
      ko: "경전선: 삼랑진 ~ 광주송정 (창원·마산·진주 등을 지나요)",
      en: "Gyeongjeon Line: Samnangjin – Gwangju Songjeong (via Changwon, Masan, Jinju…)",
      zh: "庆全线：三浪津 ~ 光州松汀（经昌原、马山、晋州等）",
      vi: "Tuyến Gyeongjeon: Samnangjin – Gwangju Songjeong (qua Changwon, Masan, Jinju…)",
    },
    stations: {
      ko: "KTX 정차: 진영 · 창원중앙(의창구 상남로 381) · 창원(의창대로 67) · 마산(마산역광장로 18)",
      en: "KTX stops: Jinyeong · Changwon Jungang (381 Sangnam-ro) · Changwon (67 Uichang-daero) · Masan (18 Masanyeokgwangjang-ro)",
      zh: "KTX停靠：进永 · 昌原中央（上南路381）· 昌原（义昌大路67）· 马山（马山站广场路18）",
      vi: "Ga KTX: Jinyeong · Changwon Jungang (381 Sangnam-ro) · Changwon (67 Uichang-daero) · Masan (18 Masanyeokgwangjang-ro)",
    },
    howTo: TRAIN_TICKET_HOW_TO,
    card: TRAIN_TICKET_CARD,
    tips: KORAIL_TIPS,
    links: KORAIL_LINKS,
  },
};

/* ───────────── 사진·노선도 (출처·라이선스를 한 곳에서 관리) ───────────── */

/**
 * 모두 위키미디어 공용(Wikimedia Commons) 사진. 각 파일 페이지에서 촬영 대상·저작자·라이선스를 확인했다 (2026-11-27).
 * CC BY / CC BY-SA 라이선스라 저작자·라이선스·출처 링크를 화면에 함께 표시해야 한다.
 * 파일은 public/images/transport/ 에 960px 너비로 저장했고, 화면 크기에 맞는 크기는 next/image가 만든다.
 */
const commons = (file: string, author: string, license: string): Credit => ({
  author,
  license,
  url: `https://commons.wikimedia.org/wiki/File:${file}`,
});

type Photo = NonNullable<TransportMode["photo"]>;
const photo = (name: string, alt: L, credit: Credit): Photo => ({ src: `/images/transport/${name}.jpg`, alt, credit });

const INTERCITY_PHOTO = photo(
  "intercity-bus",
  {
    ko: "부산 서부시외버스터미널에 서 있는 시외버스들",
    en: "Intercity buses at Busan West Intercity Bus Terminal",
    zh: "停在釜山西部长途汽车客运站的长途汽车",
    vi: "Xe buýt liên tỉnh tại bến xe Tây Busan",
  },
  commons("Busan_West_Bus_terminal_11,_2012.jpg", "calflier001 (Stephen Mason)", "CC BY-SA 2.0"),
);

export const TRANSPORT_PHOTOS: Record<string, Photo> = {
  "busan-line1": photo(
    "busan-line1",
    { ko: "주황색 띠를 두른 부산 도시철도 1호선 열차", en: "Busan Metro Line 1 train with an orange stripe", zh: "带橙色条纹的釜山城市铁道1号线列车", vi: "Tàu tuyến 1 Busan có sọc màu cam" },
    commons("Humetro-GEN3_1000.jpg", "Heli0987", "CC BY-SA 4.0"),
  ),
  "busan-line2": photo(
    "busan-line2",
    { ko: "초록색 띠를 두른 부산 도시철도 2호선 열차", en: "Busan Metro Line 2 train with a green stripe", zh: "带绿色条纹的釜山城市铁道2号线列车", vi: "Tàu tuyến 2 Busan có sọc màu xanh lá" },
    commons("Busan-subway-2000-27th-unit-20090223.jpg", "LERK", "CC BY 3.0"),
  ),
  "busan-line3": photo(
    "busan-line3",
    { ko: "대저행 부산 도시철도 3호선 열차", en: "Busan Metro Line 3 train bound for Daejeo", zh: "开往大渚的釜山城市铁道3号线列车", vi: "Tàu tuyến 3 Busan đi Daejeo" },
    commons("Busan-subway-3000-5th-unit-20090223.jpg", "LERK", "CC BY 3.0"),
  ),
  "busan-line4": photo(
    "busan-line4",
    { ko: "고가 궤도 위의 부산 도시철도 4호선 열차", en: "Busan Metro Line 4 train on its elevated guideway", zh: "高架轨道上的釜山城市铁道4号线列车", vi: "Tàu tuyến 4 Busan trên đường ray trên cao" },
    commons("Busan_Metro_EMU_Class_4000.jpg", "Minseong Kim", "CC BY-SA 4.0"),
  ),
  bgl: photo(
    "bgl",
    { ko: "공항역의 부산김해경전철 열차", en: "Busan–Gimhae light rail train at Airport Station", zh: "机场站的釜山金海轻轨列车", vi: "Tàu điện nhẹ Busan–Gimhae ở ga Sân bay" },
    commons("Busan-Gimhae_Light_Rail_Transit_1000_Series_EMU.jpg", "Minseong Kim", "CC BY-SA 4.0"),
  ),
  donghae: photo(
    "donghae",
    { ko: "거제해맞이역에 들어오는 동해선 전철", en: "Donghae Line train arriving at Geojehaemaji Station", zh: "驶入巨堤海迎站的东海线电车", vi: "Tàu tuyến Donghae vào ga Geojehaemaji" },
    commons("Korail-381007-20180331-071236.jpg", "LERK", "CC BY-SA 4.0"),
  ),
  "busan-bus": photo(
    "busan-bus",
    { ko: "정류장에 선 파란색 부산 시내버스 200번", en: "Blue Busan city bus no. 200 at a stop", zh: "停靠站台的蓝色釜山市内公交200路", vi: "Xe buýt Busan số 200 màu xanh tại trạm" },
    commons("Busan_bus_200_3039_20180707_152147.jpg", "Dongchan0417", "CC BY-SA 3.0"),
  ),
  "ulsan-bus": photo(
    "ulsan-bus",
    { ko: "승객이 타고 있는 울산 시내버스 123번", en: "Passenger boarding Ulsan city bus no. 123", zh: "乘客正在上车的蔚山市内公交123路", vi: "Hành khách lên xe buýt Ulsan số 123" },
    commons("Ulsan_Bus_123_(Low-Floor)_-_Sindo_Passenger.jpg", "랩소디인뮤직", "CC BY-SA 3.0"),
  ),
  ktx: photo(
    "ktx",
    { ko: "부산역 승강장에 선 KTX-산천 열차", en: "KTX-Sancheon train at a Busan Station platform", zh: "停在釜山站站台的KTX-山川列车", vi: "Tàu KTX-Sancheon ở sân ga Busan" },
    commons("KORAIL_Busan_04.jpg", "Asacyan", "CC BY-SA 3.0"),
  ),
  "ulsan-intercity": INTERCITY_PHOTO,
  "gyeongnam-intercity": INTERCITY_PHOTO,
  "gyeongnam-bus": photo(
    "gyeongnam-bus",
    { ko: "파란색 창원 시내버스 170번", en: "Blue Changwon city bus no. 170", zh: "蓝色昌原市内公交170路", vi: "Xe buýt Changwon số 170 màu xanh" },
    commons("Changwon_Bus_170.jpg", "Jytim", "CC BY-SA 4.0"),
  ),
  nubija: photo(
    "nubija",
    { ko: "대여소에 세워진 창원 누비자 자전거들", en: "Changwon Nubija bikes docked at a station", zh: "停在租车点的昌原Nubija自行车", vi: "Xe đạp Nubija Changwon tại trạm" },
    commons("Rental_cycle_Changwon.JPG", "hyolee2", "CC BY-SA 3.0"),
  ),
  "gyeongnam-rail": photo(
    "gyeongnam-rail",
    { ko: "마산역 경전선 승강장의 KTX 열차", en: "KTX trains at the Gyeongjeon Line platforms of Masan Station", zh: "马山站庆全线站台的KTX列车", vi: "Tàu KTX ở sân ga tuyến Gyeongjeon, ga Masan" },
    commons("Platform_for_Suncheon_at_Masan_Station.jpg", "Centrair", "CC BY-SA 3.0"),
  ),
};

/**
 * 부산 도시철도·경전철·동해선 노선도.
 * 공식 노선도(부산교통공사·부산김해경전철·코레일)는 재사용 조건이 없거나(All rights reserved)
 * 변경·상업적 이용 금지(공공누리 4유형)라 이미지는 넣지 않고 '공식 노선도 보기' 링크로 둔다.
 * 대신 CC BY-SA 3.0 위키미디어 공용 노선도를 쓴다. 2026-11-27에 코레일 공식 노선도(2026-09-01)와
 * 노선·종점·환승역이 일치함을 확인했다. 새 노선이 열리면 다시 확인할 것.
 */
const BUSAN_NETWORK_MAP: NonNullable<TransportMode["map"]> = {
  src: "/images/transport/map-busan-metro.png",
  width: 1920,
  height: 1306,
  alt: {
    ko: "부산 도시철도 1~4호선, 부산김해경전철, 동해선 노선도 (역 이름 한국어·영어)",
    en: "Route map of Busan Metro Lines 1–4, the Busan–Gimhae light rail and the Donghae Line (station names in Korean and English)",
    zh: "釜山城市铁道1~4号线、釜山金海轻轨、东海线线路图（站名为韩文和英文）",
    vi: "Bản đồ tuyến tàu điện Busan 1–4, tàu điện nhẹ Busan–Gimhae và tuyến Donghae (tên ga tiếng Hàn và tiếng Anh)",
  },
  credit: {
    author: "Manse5 · Wikimedia Commons",
    license: "CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Busan_metro_now.svg",
  },
};
const ON_BUSAN_MAP = new Set(["busan-line1", "busan-line2", "busan-line3", "busan-line4", "bgl", "donghae"]);

export const TRANSPORT_MODES: Record<string, TransportMode> = Object.fromEntries(
  Object.entries(MODES).map(([id, m]) => [
    id,
    { ...m, photo: m.photo ?? TRANSPORT_PHOTOS[id], map: m.map ?? (ON_BUSAN_MAP.has(id) ? BUSAN_NETWORK_MAP : undefined) },
  ]),
);

/** 화면 아래 '사진 출처' 목록용: 중복 없이 */
export const IMAGE_CREDITS: Credit[] = [
  ...new Map([...Object.values(TRANSPORT_PHOTOS).map((p) => p.credit), BUSAN_NETWORK_MAP.credit].map((c) => [c.url, c])).values(),
];

/** 지역별로 보여줄 교통수단과 순서 */
export const TRANSPORT_BY_REGION: Record<PlaceRegion, string[]> = {
  busan: ["busan-line1", "busan-line2", "busan-line3", "busan-line4", "bgl", "donghae", "busan-bus", "dongbaek"],
  ulsan: ["ulsan-bus", "donghae", "ktx", "ulsan-intercity"],
  gyeongnam: ["gyeongnam-bus", "gyeongnam-intercity", "bgl", "nubija", "gyeongnam-rail"],
};
