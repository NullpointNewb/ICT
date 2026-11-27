import type { L, PlaceRegion } from "@/lib/i18n";

export type PlaceCategory = "immigration" | "government" | "hospital" | "transport";

export const PLACE_CATEGORIES: { id: PlaceCategory; label: L; color: string }[] = [
  { id: "immigration", label: { ko: "출입국", en: "Immigration", zh: "出入境", vi: "Xuất nhập cảnh" }, color: "#2f5fb3" },
  { id: "government", label: { ko: "관공서", en: "Government", zh: "政府机关", vi: "Cơ quan nhà nước" }, color: "#6a4bb0" },
  { id: "hospital", label: { ko: "큰 병원", en: "Hospitals", zh: "大医院", vi: "Bệnh viện lớn" }, color: "#c23a2b" },
  { id: "transport", label: { ko: "교통 거점", en: "Transport hubs", zh: "交通枢纽", vi: "Đầu mối giao thông" }, color: "#a86512" },
];

/**
 * 좌표 정밀도
 * - poi: OpenStreetMap에 등록된 시설 자체의 위치
 * - street: 주소로 찾았지만 OpenStreetMap에 건물 번지가 없어 도로 위치로 표시 (근처)
 */
export type CoordPrecision = "poi" | "street";

export type Source = { name: L; url: string };

export type Place = {
  id: string;
  region: PlaceRegion;
  category: PlaceCategory;
  name: L;
  /** 지도 앱 검색어. 시설 이름으로 안 잡히는 곳은 공식 주소를 쓴다. */
  query: string;
  area: L;
  note: L;
  /** 공식 출처에서 확인한 도로명 주소 (확인한 곳만) */
  address?: string;
  /** 관할 구역 (출입국 관서) */
  jurisdiction?: L;
  phone?: string;
  /** 기관 정보·주소의 출처 */
  source: Source;
  lat: number;
  lng: number;
  precision: CoordPrecision;
};

/** 출처·확인일 — 화면 하단 '출처' 영역에 표시한다. */
export const DATA_CHECKED_AT = "2026-11-27";

const IMMIGRATION_SOURCE: Source = {
  name: {
    ko: "법무부 출입국·외국인정책본부 기관 안내",
    en: "Korea Immigration Service — office directory",
    zh: "法务部出入境·外国人政策本部 机构指南",
    vi: "Cục Xuất nhập cảnh Hàn Quốc — danh sách cơ quan",
  },
  url: "https://www.immigration.go.kr/immigration/2058/subview.do",
};

const official = (ko: string, en: string, url: string): Source => ({
  name: { ko: `${ko} 공식 홈페이지`, en: `${en} official website`, zh: `${ko} 官方网站`, vi: `Trang chính thức ${en}` },
  url,
});

const KORAIL = official("코레일", "Korail", "https://www.letskorail.com");

export const PLACES: Place[] = [
  // ── 부산 ──
  {
    id: "busan-immigration-annex",
    region: "busan",
    category: "immigration",
    name: {
      ko: "부산출입국·외국인청 별관 (체류·외국인등록)",
      en: "Busan Immigration Office — Annex (stay & registration)",
      zh: "釜山出入境·外国人厅 别馆（滞留·外国人登录）",
      vi: "Cục XNC Busan — Tòa phụ (lưu trú & đăng ký)",
    },
    query: "부산 중구 충장대로 7",
    area: { ko: "부산 중구 (교보생명 중앙동사옥)", en: "Jung-gu, Busan (Kyobo Life Jungang-dong bldg.)", zh: "釜山中区（教保生命中央洞大楼）", vi: "Jung-gu, Busan (tòa nhà Kyobo Life)" },
    note: {
      ko: "외국인등록·체류 연장·변경, 사증·유학 업무는 본관이 아니라 이 별관에서 해요. 하이코리아에서 방문 예약을 먼저 하세요.",
      en: "Alien registration, visa extensions/changes and student visas are handled here, not at the main building. Book on HiKorea first.",
      zh: "外国人登录、滞留延期·变更、签证·留学业务在别馆办理，不在本馆。请先在HiKorea预约。",
      vi: "Đăng ký người nước ngoài, gia hạn/đổi visa, visa du học làm ở tòa phụ này, không phải tòa chính. Đặt lịch trên HiKorea trước.",
    },
    address: "부산광역시 중구 충장대로 7 교보생명 중앙동사옥",
    jurisdiction: {
      ko: "부산광역시, 경남 양산시",
      en: "Busan, Yangsan (Gyeongnam)",
      zh: "釜山市、庆南梁山市",
      vi: "Busan, Yangsan (Gyeongnam)",
    },
    phone: "051-461-3126",
    source: IMMIGRATION_SOURCE,
    lat: 35.10527,
    lng: 129.03734,
    precision: "street",
  },
  {
    id: "busan-cityhall",
    region: "busan",
    category: "government",
    name: { ko: "부산광역시청", en: "Busan City Hall", zh: "釜山市政府", vi: "Tòa thị chính Busan" },
    query: "부산광역시청",
    area: { ko: "부산 연제구", en: "Yeonje-gu, Busan", zh: "釜山莲堤区", vi: "Yeonje-gu, Busan" },
    note: { ko: "시 정책·민원 안내", en: "City policies & civil services", zh: "市政策·民政服务", vi: "Chính sách & dịch vụ hành chính thành phố" },
    source: official("부산광역시", "Busan Metropolitan City", "https://www.busan.go.kr"),
    lat: 35.17994,
    lng: 129.07521,
    precision: "poi",
  },
  {
    id: "busan-pnuh",
    region: "busan",
    category: "hospital",
    name: { ko: "부산대학교병원", en: "Pusan National University Hospital", zh: "釜山大学医院", vi: "Bệnh viện ĐH Quốc gia Pusan" },
    query: "부산대학교병원",
    area: { ko: "부산 서구", en: "Seo-gu, Busan", zh: "釜山西区", vi: "Seo-gu, Busan" },
    note: { ko: "응급실 운영. 외국어 진료는 병원에 문의하세요", en: "Emergency room. Ask the hospital about foreign-language care", zh: "设有急诊。外语诊疗请咨询医院", vi: "Có cấp cứu. Hỏi bệnh viện về khám bằng ngoại ngữ" },
    source: official("부산대학교병원", "Pusan National University Hospital", "https://www.pnuh.or.kr"),
    lat: 35.10084,
    lng: 129.01855,
    precision: "poi",
  },
  {
    id: "busan-station",
    region: "busan",
    category: "transport",
    name: { ko: "부산역 (KTX)", en: "Busan Station (KTX)", zh: "釜山站（KTX）", vi: "Ga Busan (KTX)" },
    query: "부산역",
    area: { ko: "부산 동구", en: "Dong-gu, Busan", zh: "釜山东区", vi: "Dong-gu, Busan" },
    note: { ko: "KTX 종착역, 도시철도 1호선 환승", en: "KTX terminal, transfer to Metro Line 1", zh: "KTX终点站，可换乘地铁1号线", vi: "Ga cuối KTX, đổi sang tàu điện tuyến 1" },
    source: KORAIL,
    lat: 35.11555,
    lng: 129.04259,
    precision: "poi",
  },
  {
    id: "gimhae-airport",
    region: "busan",
    category: "transport",
    name: { ko: "김해국제공항", en: "Gimhae International Airport", zh: "金海国际机场", vi: "Sân bay quốc tế Gimhae" },
    query: "김해국제공항",
    area: { ko: "부산 강서구", en: "Gangseo-gu, Busan", zh: "釜山江西区", vi: "Gangseo-gu, Busan" },
    note: { ko: "부산김해경전철·리무진버스 연결", en: "Busan–Gimhae light rail & limousine buses", zh: "连接釜山金海轻轨·机场大巴", vi: "Có tàu điện nhẹ Busan–Gimhae & xe buýt sân bay" },
    source: official("김해국제공항", "Gimhae International Airport", "https://www.airport.co.kr/gimhae/main.do"),
    lat: 35.18008,
    lng: 128.9364,
    precision: "poi",
  },
  {
    id: "busan-seomyeon",
    region: "busan",
    category: "transport",
    name: { ko: "서면역", en: "Seomyeon Station", zh: "西面站", vi: "Ga Seomyeon" },
    query: "서면역",
    area: { ko: "부산 부산진구", en: "Busanjin-gu, Busan", zh: "釜山釜山镇区", vi: "Busanjin-gu, Busan" },
    note: { ko: "도시철도 1·2호선 환승, 부산 최대 번화가", en: "Line 1/2 transfer, Busan's main downtown", zh: "地铁1·2号线换乘，釜山最大商圈", vi: "Đổi tuyến 1/2, khu trung tâm sầm uất nhất Busan" },
    source: official("부산교통공사", "Busan Transportation Corporation", "https://www.humetro.busan.kr"),
    lat: 35.15732,
    lng: 129.05948,
    precision: "poi",
  },
  // ── 울산 ──
  {
    id: "ulsan-immigration",
    region: "ulsan",
    category: "immigration",
    name: { ko: "울산출입국·외국인사무소", en: "Ulsan Immigration Office", zh: "蔚山出入境·外国人事务所", vi: "Văn phòng Xuất nhập cảnh Ulsan" },
    query: "울산출입국외국인사무소",
    area: { ko: "울산 중구", en: "Jung-gu, Ulsan", zh: "蔚山中区", vi: "Jung-gu, Ulsan" },
    note: { ko: "외국인등록, 체류 연장·변경. 하이코리아 방문 예약 필수", en: "ARC, visa extension/change. Book on HiKorea", zh: "外国人登录、滞留延期·变更。须在HiKorea预约", vi: "Đăng ký ARC, gia hạn/đổi visa. Đặt lịch trên HiKorea" },
    address: "울산광역시 중구 종가로 405-1",
    jurisdiction: { ko: "울산광역시, 경북 경주시", en: "Ulsan, Gyeongju (Gyeongbuk)", zh: "蔚山市、庆北庆州市", vi: "Ulsan, Gyeongju (Gyeongbuk)" },
    phone: "052-279-8024",
    source: IMMIGRATION_SOURCE,
    lat: 35.56691,
    lng: 129.31759,
    precision: "poi",
  },
  {
    id: "ulsan-cityhall",
    region: "ulsan",
    category: "government",
    name: { ko: "울산광역시청", en: "Ulsan City Hall", zh: "蔚山市政府", vi: "Tòa thị chính Ulsan" },
    query: "울산광역시청",
    area: { ko: "울산 남구", en: "Nam-gu, Ulsan", zh: "蔚山南区", vi: "Nam-gu, Ulsan" },
    note: { ko: "시 정책·민원 안내", en: "City policies & civil services", zh: "市政策·民政服务", vi: "Chính sách & dịch vụ hành chính thành phố" },
    source: official("울산광역시", "Ulsan Metropolitan City", "https://www.ulsan.go.kr"),
    lat: 35.53951,
    lng: 129.31125,
    precision: "poi",
  },
  {
    id: "ulsan-uuh",
    region: "ulsan",
    category: "hospital",
    name: { ko: "울산대학교병원", en: "Ulsan University Hospital", zh: "蔚山大学医院", vi: "Bệnh viện ĐH Ulsan" },
    query: "울산대학교병원",
    area: { ko: "울산 동구", en: "Dong-gu, Ulsan", zh: "蔚山东区", vi: "Dong-gu, Ulsan" },
    note: { ko: "응급실 운영", en: "Emergency room", zh: "设有急诊", vi: "Có phòng cấp cứu" },
    source: official("울산대학교병원", "Ulsan University Hospital", "https://www.uuh.ulsan.kr"),
    lat: 35.51936,
    lng: 129.42922,
    precision: "poi",
  },
  {
    id: "ulsan-station",
    region: "ulsan",
    category: "transport",
    name: { ko: "울산역 (KTX)", en: "Ulsan Station (KTX)", zh: "蔚山站（KTX）", vi: "Ga Ulsan (KTX)" },
    query: "울산역",
    area: { ko: "울산 울주군", en: "Ulju-gun, Ulsan", zh: "蔚山蔚州郡", vi: "Ulju-gun, Ulsan" },
    note: { ko: "KTX 정차역. 시내까지 버스로 이동", en: "KTX stop; take a bus downtown", zh: "KTX停靠站，乘公交去市区", vi: "Ga KTX; đi xe buýt vào trung tâm" },
    source: KORAIL,
    lat: 35.55131,
    lng: 129.13793,
    precision: "poi",
  },
  {
    id: "ulsan-taehwagang",
    region: "ulsan",
    category: "transport",
    name: { ko: "태화강역 (동해선)", en: "Taehwagang Station (Donghae Line)", zh: "太和江站（东海线）", vi: "Ga Taehwagang (tuyến Donghae)" },
    query: "태화강역",
    area: { ko: "울산 남구", en: "Nam-gu, Ulsan", zh: "蔚山南区", vi: "Nam-gu, Ulsan" },
    note: { ko: "동해선 광역전철로 부산까지 연결", en: "Donghae Line commuter rail to Busan", zh: "乘东海线广域电铁可到釜山", vi: "Tàu điện tuyến Donghae đi Busan" },
    source: KORAIL,
    lat: 35.53881,
    lng: 129.35401,
    precision: "poi",
  },
  // ── 경남 ──
  {
    id: "changwon-immigration",
    region: "gyeongnam",
    category: "immigration",
    name: { ko: "창원출입국·외국인사무소", en: "Changwon Immigration Office", zh: "昌原出入境·外国人事务所", vi: "Văn phòng Xuất nhập cảnh Changwon" },
    query: "창원시 마산합포구 제2부두로 30",
    area: { ko: "창원 마산합포구", en: "Masanhappo-gu, Changwon", zh: "昌原马山合浦区", vi: "Masanhappo-gu, Changwon" },
    note: { ko: "경남 지역 외국인등록·체류 업무. 방문 예약 필수", en: "ARC & visa services for Gyeongnam. Booking required", zh: "庆南地区外国人登录·滞留业务。须预约", vi: "Đăng ký ARC & visa cho Gyeongnam. Cần đặt lịch" },
    address: "경상남도 창원시 마산합포구 제2부두로 30",
    jurisdiction: {
      ko: "경상남도 (김해시·밀양시·양산시 제외)",
      en: "Gyeongnam (except Gimhae, Miryang, Yangsan)",
      zh: "庆尚南道（金海市·密阳市·梁山市除外）",
      vi: "Gyeongnam (trừ Gimhae, Miryang, Yangsan)",
    },
    phone: "055-981-6000",
    source: IMMIGRATION_SOURCE,
    lat: 35.19544,
    lng: 128.5709,
    precision: "street",
  },
  {
    id: "gimhae-immigration",
    region: "gyeongnam",
    category: "immigration",
    name: { ko: "부산출입국·외국인청 김해출장소", en: "Busan Immigration — Gimhae Branch", zh: "釜山出入境·外国人厅 金海办事处", vi: "Cục XNC Busan — Chi nhánh Gimhae" },
    query: "김해시 가락로 58",
    area: { ko: "김해 부원동 (부원동우체국 건물)", en: "Buwon-dong, Gimhae (Buwon-dong post office bldg.)", zh: "金海富原洞（富原洞邮局大楼）", vi: "Buwon-dong, Gimhae (tòa nhà bưu điện)" },
    note: { ko: "김해·밀양 주민의 체류·사증 업무", en: "Stay & visa services for Gimhae and Miryang residents", zh: "负责金海·密阳居民的滞留·签证业务", vi: "Dịch vụ lưu trú & visa cho cư dân Gimhae, Miryang" },
    address: "경상남도 김해시 가락로 58 (부원동우체국)",
    jurisdiction: { ko: "경남 김해시, 밀양시", en: "Gimhae, Miryang", zh: "金海市、密阳市", vi: "Gimhae, Miryang" },
    source: IMMIGRATION_SOURCE,
    lat: 35.23168,
    lng: 128.88223,
    precision: "poi",
  },
  {
    id: "geoje-immigration",
    region: "gyeongnam",
    category: "immigration",
    name: { ko: "창원출입국·외국인사무소 거제출장소", en: "Changwon Immigration — Geoje Branch", zh: "昌原出入境·外国人事务所 巨济办事处", vi: "VP XNC Changwon — Chi nhánh Geoje" },
    query: "거제시 연초면 연사1길 24",
    area: { ko: "거제 연초면", en: "Yeoncho-myeon, Geoje", zh: "巨济延草面", vi: "Yeoncho-myeon, Geoje" },
    note: { ko: "거제시 주민의 체류 업무", en: "Stay services for Geoje residents", zh: "负责巨济居民的滞留业务", vi: "Dịch vụ lưu trú cho cư dân Geoje" },
    address: "경상남도 거제시 연초면 연사1길 24",
    jurisdiction: { ko: "경남 거제시", en: "Geoje", zh: "巨济市", vi: "Geoje" },
    phone: "055-681-8133",
    source: IMMIGRATION_SOURCE,
    lat: 34.91236,
    lng: 128.6477,
    precision: "poi",
  },
  {
    id: "gyeongnam-office",
    region: "gyeongnam",
    category: "government",
    name: { ko: "경상남도청", en: "Gyeongsangnam-do Provincial Office", zh: "庆尚南道厅", vi: "Văn phòng tỉnh Gyeongnam" },
    query: "경상남도청",
    area: { ko: "창원 의창구", en: "Uichang-gu, Changwon", zh: "昌原义昌区", vi: "Uichang-gu, Changwon" },
    note: { ko: "도 정책·민원 안내", en: "Provincial policies & services", zh: "道政策·民政服务", vi: "Chính sách & dịch vụ của tỉnh" },
    source: official("경상남도", "Gyeongsangnam-do", "https://www.gyeongnam.go.kr"),
    lat: 35.23786,
    lng: 128.69187,
    precision: "poi",
  },
  {
    id: "gimhae-cityhall",
    region: "gyeongnam",
    category: "government",
    name: { ko: "김해시청", en: "Gimhae City Hall", zh: "金海市政府", vi: "Tòa thị chính Gimhae" },
    query: "김해시청",
    area: { ko: "김해", en: "Gimhae", zh: "金海", vi: "Gimhae" },
    note: { ko: "외국인 주민이 많은 도시 — 외국인 지원 부서 문의", en: "City with many foreign residents — ask the foreign resident support team", zh: "外国居民较多的城市——可咨询外国居民支援部门", vi: "Thành phố có nhiều cư dân nước ngoài — hỏi bộ phận hỗ trợ" },
    source: official("김해시", "Gimhae City", "https://www.gimhae.go.kr"),
    lat: 35.22708,
    lng: 128.89038,
    precision: "poi",
  },
  {
    id: "geoje-cityhall",
    region: "gyeongnam",
    category: "government",
    name: { ko: "거제시청", en: "Geoje City Hall", zh: "巨济市政府", vi: "Tòa thị chính Geoje" },
    query: "거제시청",
    area: { ko: "거제 고현동", en: "Gohyeon-dong, Geoje", zh: "巨济古县洞", vi: "Gohyeon-dong, Geoje" },
    note: { ko: "조선소 근로자가 많은 도시", en: "Shipbuilding city with many workers", zh: "造船业劳动者较多的城市", vi: "Thành phố đóng tàu, nhiều lao động" },
    source: official("거제시", "Geoje City", "https://www.geoje.go.kr"),
    lat: 34.88048,
    lng: 128.62126,
    precision: "poi",
  },
  {
    id: "gnuh-jinju",
    region: "gyeongnam",
    category: "hospital",
    name: { ko: "경상국립대학교병원 (진주)", en: "Gyeongsang National Univ. Hospital (Jinju)", zh: "庆尚国立大学医院（晋州）", vi: "Bệnh viện ĐH Quốc gia Gyeongsang (Jinju)" },
    query: "경상국립대학교병원",
    area: { ko: "진주 칠암동", en: "Chiram-dong, Jinju", zh: "晋州七岩洞", vi: "Chiram-dong, Jinju" },
    note: { ko: "서부 경남 거점 병원, 응급실 운영", en: "Main hospital for western Gyeongnam, ER", zh: "庆南西部核心医院，设有急诊", vi: "Bệnh viện chính phía tây Gyeongnam, có cấp cứu" },
    source: official("경상국립대학교병원", "Gyeongsang National University Hospital", "https://www.gnuh.co.kr"),
    lat: 35.17625,
    lng: 128.09597,
    precision: "poi",
  },
  {
    id: "yangsan-pnuh",
    region: "gyeongnam",
    category: "hospital",
    name: { ko: "양산부산대학교병원", en: "Pusan National Univ. Yangsan Hospital", zh: "梁山釜山大学医院", vi: "Bệnh viện ĐH Pusan cơ sở Yangsan" },
    query: "양산부산대학교병원",
    area: { ko: "양산 물금읍", en: "Mulgeum-eup, Yangsan", zh: "梁山勿禁邑", vi: "Mulgeum-eup, Yangsan" },
    note: { ko: "응급실 운영", en: "Emergency room", zh: "设有急诊", vi: "Có phòng cấp cứu" },
    source: official("양산부산대학교병원", "Pusan National University Yangsan Hospital", "https://www.pnuyh.or.kr"),
    lat: 35.32664,
    lng: 129.00795,
    precision: "poi",
  },
  {
    id: "changwon-station",
    region: "gyeongnam",
    category: "transport",
    name: { ko: "창원중앙역 (KTX)", en: "Changwon Jungang Station (KTX)", zh: "昌原中央站（KTX）", vi: "Ga Changwon Jungang (KTX)" },
    query: "창원중앙역",
    area: { ko: "창원 의창구", en: "Uichang-gu, Changwon", zh: "昌原义昌区", vi: "Uichang-gu, Changwon" },
    note: { ko: "KTX 정차역, 시내버스 연결", en: "KTX stop, city bus connections", zh: "KTX停靠站，连接市内公交", vi: "Ga KTX, có xe buýt nội thành" },
    source: KORAIL,
    lat: 35.24237,
    lng: 128.70119,
    precision: "poi",
  },
];

export const REGION_CENTERS: Record<string, { lat: number; lng: number; zoom: number }> = {
  all: { lat: 35.3, lng: 128.85, zoom: 9 },
  busan: { lat: 35.15, lng: 129.05, zoom: 11 },
  ulsan: { lat: 35.54, lng: 129.3, zoom: 11 },
  gyeongnam: { lat: 35.2, lng: 128.5, zoom: 9 },
};

/** 외부 지도 앱 링크 (공식 URL 형식) */
export const MAP_APPS = [
  {
    id: "kakao",
    name: { ko: "카카오맵", en: "Kakao Map", zh: "Kakao地图", vi: "Kakao Map" },
    color: "#FEE500",
    text: "#191600",
    url: (q: string) => `https://map.kakao.com/link/search/${encodeURIComponent(q)}`,
  },
  {
    id: "naver",
    name: { ko: "네이버지도", en: "Naver Map", zh: "Naver地图", vi: "Naver Map" },
    color: "#03C75A",
    text: "#ffffff",
    url: (q: string) => `https://map.naver.com/p/search/${encodeURIComponent(q)}`,
  },
  {
    id: "google",
    name: { ko: "구글맵", en: "Google Maps", zh: "谷歌地图", vi: "Google Maps" },
    color: "#ffffff",
    text: "#1f2937",
    url: (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`,
  },
] as const;
