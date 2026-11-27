import type { L, PlaceRegion } from "@/lib/i18n";

/**
 * 부울경 바다 스탬프 투어 명소.
 * 해운대·광안리 밖의 덜 알려진 바다 동네로 사람을 이어주는 것이 목표다.
 * 좌표는 명소 입구·대표 지점 기준의 대략적인 위치이며, 인증은 반경(radius) 안이면 통과한다.
 */

export type StampTheme = "sunrise" | "sunset" | "walk" | "village" | "temple" | "beach" | "food" | "nature";

export const STAMP_THEMES: { id: StampTheme; emoji: string; label: L }[] = [
  { id: "sunrise", emoji: "🌅", label: { ko: "일출", en: "Sunrise", zh: "日出", vi: "Bình minh" } },
  { id: "sunset", emoji: "🌇", label: { ko: "노을", en: "Sunset", zh: "晚霞", vi: "Hoàng hôn" } },
  { id: "walk", emoji: "🥾", label: { ko: "해안 산책", en: "Coastal walk", zh: "海岸散步", vi: "Đi bộ ven biển" } },
  { id: "village", emoji: "🏘️", label: { ko: "바다 마을", en: "Seaside village", zh: "海边村落", vi: "Làng ven biển" } },
  { id: "temple", emoji: "🛕", label: { ko: "절·역사", en: "Temple & history", zh: "寺庙·历史", vi: "Chùa & lịch sử" } },
  { id: "beach", emoji: "🏖️", label: { ko: "해변", en: "Beach", zh: "海滩", vi: "Bãi biển" } },
  { id: "food", emoji: "🦪", label: { ko: "먹거리", en: "Local food", zh: "美食", vi: "Ẩm thực" } },
  { id: "nature", emoji: "🪨", label: { ko: "절벽·바위", en: "Cliffs & rocks", zh: "悬崖·奇岩", vi: "Vách đá" } },
];

export type StampSpot = {
  id: string;
  region: PlaceRegion;
  emoji: string;
  name: L;
  area: L;
  /** 한 줄 소개 */
  hook: L;
  /** 왜 유명한지 */
  story: L;
  /** 제철 먹거리 */
  food: L;
  /** 함께 둘러볼 근처 동네 */
  nearby: L;
  themes: StampTheme[];
  /** 가장 좋은 달 (1~12) */
  bestMonths: number[];
  /** 그 달에 좋은 이유 */
  seasonNote: L;
  /** 지도 앱 검색어 */
  query: string;
  lat: number;
  lng: number;
  /** 도착 인증 반경 (미터) */
  radius: number;
};

/**
 * 해안선을 따라 서쪽(남해) → 동쪽(부산) → 북쪽(울산) 순서로 둔다.
 * 지도의 해안 길 선이 이 순서로 이어진다.
 */
export const STAMP_SPOTS: StampSpot[] = [
  {
    id: "daraengi",
    region: "gyeongnam",
    emoji: "🌾",
    name: { ko: "남해 다랭이마을", en: "Namhae Daraengi Village", zh: "南海梯田村", vi: "Làng ruộng bậc thang Daraengi" },
    area: { ko: "남해군 남면", en: "Nam-myeon, Namhae", zh: "南海郡南面", vi: "Nam-myeon, Namhae" },
    hook: {
      ko: "바다로 쏟아지는 계단식 논",
      en: "Rice terraces tumbling into the sea",
      zh: "一路延伸到海边的梯田",
      vi: "Ruộng bậc thang đổ xuống biển",
    },
    story: {
      ko: "배를 댈 곳이 없던 가파른 해안 마을 사람들이 산비탈을 한 층씩 깎아 만든 100여 층의 논이에요. 바다와 논이 한 화면에 들어오는 풍경 덕분에 국가 명승으로 지정됐어요.",
      en: "With no harbor on this steep coast, villagers carved the hillside into around 100 narrow terraces by hand. Rice paddies and open sea in one view earned it national scenic site status.",
      zh: "这片陡峭海岸无法停船，村民们一层层开凿山坡，修出约100层梯田。稻田与大海同框的景色使其被列为国家名胜。",
      vi: "Bờ biển dốc không có bến thuyền, dân làng đã tự tay đẽo sườn núi thành khoảng 100 bậc ruộng. Cảnh ruộng lúa và biển cả trong cùng một khung hình giúp nơi đây được công nhận danh thắng quốc gia.",
    },
    food: {
      ko: "멸치쌈밥 (봄 죽방렴 멸치) · 마을 막걸리와 해물파전",
      en: "Anchovy ssambap (spring anchovies) · village makgeolli with seafood pancake",
      zh: "鳀鱼包饭（春季鳀鱼）· 村里的米酒配海鲜煎饼",
      vi: "Cơm cuộn cá cơm (cá cơm mùa xuân) · rượu makgeolli và bánh hải sản",
    },
    nearby: {
      ko: "가천 암수바위 · 남해 바래길 1코스 · 상주 은모래비치",
      en: "Gacheon rocks · Namhae Baraegil Trail 1 · Sangju Silver Sand Beach",
      zh: "加川雌雄岩 · 南海巴来路1号线 · 尚州银沙滩",
      vi: "Đá Gacheon · Đường mòn Baraegil số 1 · Bãi biển cát bạc Sangju",
    },
    themes: ["village", "walk", "food"],
    bestMonths: [4, 5, 9, 10],
    seasonNote: {
      ko: "봄 유채꽃과 가을 황금 논이 가장 예뻐요",
      en: "Spring canola blossoms and golden autumn rice look best",
      zh: "春季油菜花和秋季金色稻田最美",
      vi: "Hoa cải mùa xuân và lúa vàng mùa thu đẹp nhất",
    },
    query: "남해 다랭이마을",
    lat: 34.7275,
    lng: 127.893,
    radius: 700,
  },
  {
    id: "german-village",
    region: "gyeongnam",
    emoji: "🏡",
    name: { ko: "남해 독일마을", en: "Namhae German Village", zh: "南海德国村", vi: "Làng Đức Namhae" },
    area: { ko: "남해군 삼동면", en: "Samdong-myeon, Namhae", zh: "南海郡三东面", vi: "Samdong-myeon, Namhae" },
    hook: {
      ko: "주황 지붕 너머 물건항 바다",
      en: "Orange roofs over Mulgeon Bay",
      zh: "橘色屋顶外的勿巾港大海",
      vi: "Mái cam nhìn ra vịnh Mulgeon",
    },
    story: {
      ko: "1960~70년대 독일로 떠났던 광부와 간호사들이 돌아와 정착한 마을이에요. 독일식 집들과 파독전시관에서 산업화 시대 이주의 이야기를 만날 수 있어요.",
      en: "Built for Korean miners and nurses who worked in Germany in the 1960s–70s and came home to settle. German-style houses and an exhibition hall tell this story of migration.",
      zh: "这是20世纪60~70年代赴德国工作的韩国矿工和护士回国后定居的村庄。德式房屋和派德展示馆讲述了那段移民故事。",
      vi: "Ngôi làng dành cho những thợ mỏ và y tá Hàn Quốc từng sang Đức làm việc thập niên 1960–70 rồi trở về định cư. Nhà kiểu Đức và nhà trưng bày kể lại câu chuyện di cư này.",
    },
    food: {
      ko: "독일식 소시지와 맥주 · 남해 시금치(겨울)",
      en: "German sausages and beer · Namhae spinach (winter)",
      zh: "德式香肠和啤酒 · 南海菠菜（冬季）",
      vi: "Xúc xích và bia kiểu Đức · rau bina Namhae (mùa đông)",
    },
    nearby: {
      ko: "물건리 방조어부림 · 원예예술촌 · 미조항",
      en: "Mulgeon-ri fish-breeding forest · Garden art village · Mijo Port",
      zh: "勿巾里防潮鱼付林 · 园艺艺术村 · 弥助港",
      vi: "Rừng chắn sóng Mulgeon-ri · Làng nghệ thuật vườn · Cảng Mijo",
    },
    themes: ["village", "food"],
    bestMonths: [10],
    seasonNote: {
      ko: "10월에 독일마을 맥주축제가 열려요",
      en: "The village beer festival is held in October",
      zh: "10月举办德国村啤酒节",
      vi: "Lễ hội bia của làng diễn ra vào tháng 10",
    },
    query: "남해 독일마을",
    lat: 34.8015,
    lng: 128.041,
    radius: 600,
  },
  {
    id: "sangjokam",
    region: "gyeongnam",
    emoji: "🦕",
    name: { ko: "고성 상족암", en: "Goseong Sangjokam", zh: "固城床足岩", vi: "Ghềnh đá Sangjokam, Goseong" },
    area: { ko: "고성군 하이면", en: "Hai-myeon, Goseong", zh: "固城郡下二面", vi: "Hai-myeon, Goseong" },
    hook: {
      ko: "바위 위에 찍힌 공룡 발자국",
      en: "Dinosaur footprints on the shore rocks",
      zh: "刻在岩石上的恐龙脚印",
      vi: "Dấu chân khủng long trên ghềnh đá",
    },
    story: {
      ko: "켜켜이 쌓인 퇴적암 해안에 1억 년 전 공룡 발자국 수천 개가 남아 있어요. 파도가 깎아 만든 동굴과 바위가 밥상다리처럼 생겨 '상족암'이라고 불러요.",
      en: "Thousands of dinosaur footprints from about 100 million years ago remain on these layered rocks. Sea caves carved by waves look like table legs — hence the name 'Sangjok'.",
      zh: "层层叠叠的沉积岩海岸上保留着约1亿年前的数千个恐龙脚印。海浪冲刷出的洞穴和岩石形似饭桌腿，因此得名'床足岩'。",
      vi: "Hàng nghìn dấu chân khủng long khoảng 100 triệu năm tuổi còn lưu trên bờ đá trầm tích. Hang đá do sóng khoét trông như chân bàn — vì thế có tên 'Sangjok'.",
    },
    food: {
      ko: "고성 가리비 (겨울 제철) · 자란만 굴",
      en: "Goseong scallops (best in winter) · Jaranman Bay oysters",
      zh: "固城扇贝（冬季当季）· 紫兰湾牡蛎",
      vi: "Sò điệp Goseong (ngon nhất mùa đông) · hàu vịnh Jaran",
    },
    nearby: {
      ko: "고성공룡박물관 · 당항포 · 고성읍 시장",
      en: "Goseong Dinosaur Museum · Danghangpo · Goseong market",
      zh: "固城恐龙博物馆 · 塘项浦 · 固城邑市场",
      vi: "Bảo tàng khủng long Goseong · Danghangpo · chợ Goseong",
    },
    themes: ["nature", "walk", "food"],
    bestMonths: [11, 12, 1, 2],
    seasonNote: {
      ko: "겨울이 고성 가리비 제철이에요 (물때가 낮을 때 발자국이 잘 보여요)",
      en: "Winter is scallop season (footprints show best at low tide)",
      zh: "冬季是固城扇贝的当季（退潮时脚印更清晰）",
      vi: "Mùa đông là mùa sò điệp (thủy triều thấp nhìn dấu chân rõ nhất)",
    },
    query: "고성 상족암군립공원",
    lat: 34.868,
    lng: 128.286,
    radius: 1200,
  },
  {
    id: "dongpirang",
    region: "gyeongnam",
    emoji: "🎨",
    name: { ko: "통영 동피랑 벽화마을", en: "Tongyeong Dongpirang Mural Village", zh: "统营东皮朗壁画村", vi: "Làng bích họa Dongpirang, Tongyeong" },
    area: { ko: "통영시 정량동", en: "Jeongnyang-dong, Tongyeong", zh: "统营市井梁洞", vi: "Jeongnyang-dong, Tongyeong" },
    hook: {
      ko: "철거 대신 벽화로 살아난 언덕 마을",
      en: "A hillside village saved by murals",
      zh: "用壁画代替拆迁而重生的山坡村",
      vi: "Làng đồi được cứu bởi tranh tường",
    },
    story: {
      ko: "철거 예정이던 달동네를 주민과 시민단체가 벽화로 꾸며 지켜낸 곳이에요. 골목 꼭대기에서 강구안 항구와 통영 바다가 한눈에 내려다보여요.",
      en: "This hillside neighborhood was slated for demolition until residents and volunteers covered it in murals. From the top of the alleys you look down on Ganguan harbor.",
      zh: "这片原定拆除的山坡村，由居民和市民团体用壁画装点后保留下来。从小巷顶端可俯瞰江口岸港口和统营大海。",
      vi: "Khu dân cư trên đồi từng bị lên kế hoạch phá dỡ, rồi được người dân và tình nguyện viên vẽ tranh tường để giữ lại. Từ đỉnh hẻm có thể nhìn xuống cảng Ganguan.",
    },
    food: {
      ko: "통영 굴 (겨울) · 충무김밥 · 꿀빵",
      en: "Tongyeong oysters (winter) · Chungmu gimbap · honey bread",
      zh: "统营牡蛎（冬季）· 忠武紫菜包饭 · 蜂蜜面包",
      vi: "Hàu Tongyeong (mùa đông) · kimbap Chungmu · bánh mật ong",
    },
    nearby: {
      ko: "강구안 · 중앙전통시장 · 서피랑 · 미륵산 케이블카",
      en: "Ganguan harbor · Jungang Market · Seopirang · Mireuksan cable car",
      zh: "江口岸 · 中央传统市场 · 西皮朗 · 弥勒山缆车",
      vi: "Cảng Ganguan · chợ Jungang · Seopirang · cáp treo Mireuksan",
    },
    themes: ["village", "food"],
    bestMonths: [11, 12, 1, 2],
    seasonNote: {
      ko: "겨울은 통영 굴이 가장 맛있을 때예요",
      en: "Winter is when Tongyeong oysters are at their best",
      zh: "冬季的统营牡蛎最美味",
      vi: "Mùa đông là lúc hàu Tongyeong ngon nhất",
    },
    query: "통영 동피랑마을",
    lat: 34.8455,
    lng: 128.427,
    radius: 500,
  },
  {
    id: "windy-hill",
    region: "gyeongnam",
    emoji: "🌬️",
    name: { ko: "거제 바람의언덕", en: "Geoje Windy Hill", zh: "巨济风之丘", vi: "Đồi Gió Geoje" },
    area: { ko: "거제시 남부면 도장포", en: "Dojangpo, Nambu-myeon, Geoje", zh: "巨济市南部面道场浦", vi: "Dojangpo, Nambu-myeon, Geoje" },
    hook: {
      ko: "풍차와 잔디 언덕, 끝없는 수평선",
      en: "A windmill, grassy slopes and open horizon",
      zh: "风车、草坡和无尽的海平线",
      vi: "Cối xay gió, đồi cỏ và đường chân trời",
    },
    story: {
      ko: "바닷바람이 늘 불어 나무 대신 잔디가 자란 민둥 언덕이에요. 언덕 위 풍차와 도장포 작은 포구가 어우러져 거제를 대표하는 풍경이 됐어요.",
      en: "Constant sea winds left this headland covered in grass rather than trees. The windmill on top and the tiny Dojangpo harbor below make it Geoje's signature view.",
      zh: "常年海风吹拂，这里只长草不长树。山丘上的风车和山下小小的道场浦港口构成了巨济的代表风景。",
      vi: "Gió biển thổi quanh năm nên mũi đất chỉ mọc cỏ thay vì cây. Cối xay gió trên đỉnh và cảng nhỏ Dojangpo bên dưới tạo nên cảnh tượng tiêu biểu của Geoje.",
    },
    food: {
      ko: "멍게비빔밥 (봄 멍게) · 외포항 대구 (겨울)",
      en: "Sea squirt bibimbap (spring) · Oepo Port cod (winter)",
      zh: "海鞘拌饭（春季）· 外浦港鳕鱼（冬季）",
      vi: "Cơm trộn hải tiêu (mùa xuân) · cá tuyết cảng Oepo (mùa đông)",
    },
    nearby: {
      ko: "신선대 · 해금강 · 학동 몽돌해변",
      en: "Sinseondae · Haegeumgang · Hakdong pebble beach",
      zh: "神仙台 · 海金刚 · 鹤洞卵石海滩",
      vi: "Sinseondae · Haegeumgang · bãi sỏi Hakdong",
    },
    themes: ["walk", "nature", "sunset"],
    bestMonths: [3, 4, 5],
    seasonNote: {
      ko: "봄에 언덕이 초록으로 물들고 멍게가 제철이에요",
      en: "Spring turns the hill green and sea squirts are in season",
      zh: "春季山丘一片翠绿，也是海鞘的当季",
      vi: "Mùa xuân đồi xanh mướt và là mùa hải tiêu",
    },
    query: "거제 바람의언덕",
    lat: 34.7444,
    lng: 128.6625,
    radius: 600,
  },
  {
    id: "hakdong",
    region: "gyeongnam",
    emoji: "⚫",
    name: { ko: "거제 학동 흑진주몽돌해변", en: "Geoje Hakdong Black Pebble Beach", zh: "巨济鹤洞黑珍珠卵石海滩", vi: "Bãi sỏi đen Hakdong, Geoje" },
    area: { ko: "거제시 동부면 학동리", en: "Hakdong-ri, Dongbu-myeon, Geoje", zh: "巨济市东部面鹤洞里", vi: "Hakdong-ri, Dongbu-myeon, Geoje" },
    hook: {
      ko: "파도에 구르는 검은 몽돌 소리",
      en: "The sound of black pebbles rolling in the surf",
      zh: "海浪中黑色卵石滚动的声音",
      vi: "Tiếng sỏi đen lăn theo sóng",
    },
    story: {
      ko: "모래 대신 까만 몽돌이 1km 넘게 깔린 해변이에요. 파도가 빠질 때 몽돌이 구르며 내는 '차르르' 소리가 아름다운 소리로 손꼽혀요. 뒤쪽 동백나무 숲은 천연기념물이에요.",
      en: "Instead of sand, over 1 km of smooth black pebbles. The rattling sound as waves pull back is famous, and the camellia forest behind the beach is a natural monument.",
      zh: "这里铺满一公里多的黑色卵石而非沙子。退浪时卵石滚动发出的哗啦声被誉为美妙之音，后方的山茶林是天然纪念物。",
      vi: "Thay vì cát là hơn 1 km sỏi đen nhẵn. Tiếng sỏi lăn khi sóng rút rất nổi tiếng, còn rừng hoa trà phía sau là di tích thiên nhiên.",
    },
    food: {
      ko: "성게비빔밥 · 해물뚝배기 · 거제 유자(겨울)",
      en: "Sea urchin bibimbap · seafood hot pot · Geoje yuja citron (winter)",
      zh: "海胆拌饭 · 海鲜砂锅 · 巨济柚子（冬季）",
      vi: "Cơm trộn nhím biển · lẩu hải sản · quả yuja Geoje (mùa đông)",
    },
    nearby: {
      ko: "학동 동백숲 · 거제 바람의언덕 · 구조라 해변",
      en: "Hakdong camellia forest · Windy Hill · Gujora beach",
      zh: "鹤洞山茶林 · 风之丘 · 九助罗海滩",
      vi: "Rừng hoa trà Hakdong · Đồi Gió · bãi biển Gujora",
    },
    themes: ["beach", "nature"],
    bestMonths: [7, 8, 12, 1, 2],
    seasonNote: {
      ko: "여름엔 해수욕, 겨울~이른 봄엔 동백꽃이 피어요",
      en: "Swim in summer; camellias bloom from winter to early spring",
      zh: "夏季游泳，冬季至早春山茶花盛开",
      vi: "Tắm biển mùa hè; hoa trà nở từ đông đến đầu xuân",
    },
    query: "학동흑진주몽돌해변",
    lat: 34.7745,
    lng: 128.64,
    radius: 900,
  },
  {
    id: "molundae",
    region: "busan",
    emoji: "🌇",
    name: { ko: "다대포 몰운대", en: "Dadaepo & Molundae", zh: "多大浦·没云台", vi: "Dadaepo & Molundae" },
    area: { ko: "부산 사하구 다대동", en: "Dadae-dong, Saha-gu, Busan", zh: "釜山沙下区多大洞", vi: "Dadae-dong, Saha-gu, Busan" },
    hook: {
      ko: "낙동강과 바다가 만나는 곳의 노을",
      en: "Sunsets where the Nakdong River meets the sea",
      zh: "洛东江与大海交汇处的晚霞",
      vi: "Hoàng hôn nơi sông Nakdong gặp biển",
    },
    story: {
      ko: "낙동강 하구의 넓은 모래톱과 갯벌 덕분에 부산에서 손꼽히는 노을 명소예요. 안개와 구름에 잠기면 섬이 사라진 듯 보여 '몰운대(구름에 잠긴 대)'라는 이름이 붙었어요.",
      en: "The wide sandbars of the Nakdong estuary make this one of Busan's best sunset spots. When fog rolls in the headland seems to vanish — 'Molundae' means 'terrace sunk in clouds'.",
      zh: "洛东江口宽阔的沙洲和滩涂使这里成为釜山著名的看晚霞胜地。云雾笼罩时海角仿佛消失，因此得名'没云台'。",
      vi: "Bãi cát rộng ở cửa sông Nakdong khiến nơi đây là điểm ngắm hoàng hôn hàng đầu Busan. Khi sương phủ, mũi đất như biến mất — 'Molundae' nghĩa là 'đài chìm trong mây'.",
    },
    food: {
      ko: "하단 재첩국 (봄~여름) · 다대포 조개구이",
      en: "Hadan marsh clam soup (spring–summer) · grilled clams",
      zh: "下端蚬汤（春~夏）· 多大浦烤贝",
      vi: "Canh hến Hadan (xuân–hè) · sò nướng Dadaepo",
    },
    nearby: {
      ko: "아미산 전망대 · 낙동강 하구 에코센터 · 감천문화마을",
      en: "Amisan Observatory · Nakdong Estuary Eco Center · Gamcheon Culture Village",
      zh: "峨眉山展望台 · 洛东江口生态中心 · 甘川文化村",
      vi: "Đài quan sát Amisan · Trung tâm sinh thái cửa sông · Làng văn hóa Gamcheon",
    },
    themes: ["sunset", "beach", "walk"],
    bestMonths: [9, 10, 11],
    seasonNote: {
      ko: "가을 하늘이 맑아 노을이 가장 붉어요",
      en: "Clear autumn skies give the reddest sunsets",
      zh: "秋高气爽，晚霞最红",
      vi: "Trời thu trong nên hoàng hôn đỏ rực nhất",
    },
    query: "몰운대",
    lat: 35.046,
    lng: 128.9655,
    radius: 1200,
  },
  {
    id: "huinnyeoul",
    region: "busan",
    emoji: "🏠",
    name: { ko: "영도 흰여울문화마을", en: "Yeongdo Huinnyeoul Culture Village", zh: "影岛白浅滩文化村", vi: "Làng văn hóa Huinnyeoul, Yeongdo" },
    area: { ko: "부산 영도구 영선동", en: "Yeongseon-dong, Yeongdo-gu, Busan", zh: "釜山影岛区瀛仙洞", vi: "Yeongseon-dong, Yeongdo-gu, Busan" },
    hook: {
      ko: "절벽 위 하얀 집들과 바다 골목",
      en: "White houses on a cliff above the sea",
      zh: "悬崖上的白色房屋与海边小巷",
      vi: "Những ngôi nhà trắng trên vách đá",
    },
    story: {
      ko: "한국전쟁 때 피란민들이 바닷가 절벽에 집을 지으며 생긴 마을이에요. 좁은 골목과 하얀 집, 그 아래 해안 산책로(절영해안산책로)가 영화 촬영지로도 유명해요.",
      en: "Refugees from the Korean War built homes on these seaside cliffs. Narrow alleys, white walls and the coastal trail below have appeared in many films.",
      zh: "朝鲜战争时期，难民在海边悬崖上建房形成了这个村庄。狭窄小巷、白色房屋和下方的海岸步道也是著名的电影取景地。",
      vi: "Người tị nạn thời chiến tranh Triều Tiên đã dựng nhà trên vách đá ven biển. Hẻm nhỏ, tường trắng và đường đi bộ ven biển bên dưới xuất hiện trong nhiều bộ phim.",
    },
    food: {
      ko: "영도 해녀촌 해산물 (봄 멍게·해삼) · 바다 뷰 카페",
      en: "Yeongdo haenyeo seafood (spring sea squirt) · sea-view cafés",
      zh: "影岛海女村海鲜（春季海鞘·海参）· 海景咖啡馆",
      vi: "Hải sản của hải nữ Yeongdo (hải tiêu mùa xuân) · quán cà phê view biển",
    },
    nearby: {
      ko: "절영해안산책로 · 깡깡이예술마을 · 태종대",
      en: "Jeoryeong Coastal Trail · Kkangkkangi Art Village · Taejongdae",
      zh: "绝影海岸步道 · 铛铛艺术村 · 太宗台",
      vi: "Đường ven biển Jeoryeong · Làng nghệ thuật Kkangkkangi · Taejongdae",
    },
    themes: ["village", "walk", "sunset"],
    bestMonths: [9, 10, 11, 3, 4],
    seasonNote: {
      ko: "선선한 봄·가을에 골목 산책이 가장 좋아요",
      en: "Mild spring and autumn days are best for alley walks",
      zh: "凉爽的春秋最适合漫步小巷",
      vi: "Xuân và thu mát mẻ là lúc dạo hẻm đẹp nhất",
    },
    query: "흰여울문화마을",
    lat: 35.078,
    lng: 129.0445,
    radius: 600,
  },
  {
    id: "taejongdae",
    region: "busan",
    emoji: "🗼",
    name: { ko: "영도 태종대", en: "Taejongdae, Yeongdo", zh: "影岛太宗台", vi: "Taejongdae, Yeongdo" },
    area: { ko: "부산 영도구 동삼동", en: "Dongsam-dong, Yeongdo-gu, Busan", zh: "釜山影岛区东三洞", vi: "Dongsam-dong, Yeongdo-gu, Busan" },
    hook: {
      ko: "등대와 신선바위, 맑은 날엔 대마도까지",
      en: "Lighthouse cliffs — Tsushima on clear days",
      zh: "灯塔与神仙岩，晴天可远眺对马岛",
      vi: "Hải đăng và vách đá — ngày trong thấy cả Tsushima",
    },
    story: {
      ko: "영도 남쪽 끝, 파도가 깎은 기암절벽이 이어지는 국가 명승이에요. 신라 태종무열왕이 활을 쏘며 쉬어 갔다는 이야기에서 이름이 나왔어요. 다누비 열차로 한 바퀴 돌 수 있어요.",
      en: "Wave-carved cliffs at Yeongdo's southern tip, a national scenic site. Named after Silla's King Taejong, who is said to have rested here. The Danubi tram loops around the park.",
      zh: "位于影岛南端，海浪雕琢的奇岩绝壁绵延不绝，是国家名胜。相传新罗太宗武烈王曾在此射箭休憩，因而得名。可乘坐Danubi小火车环游。",
      vi: "Vách đá do sóng tạc ở mũi nam Yeongdo, danh thắng quốc gia. Tên gọi theo vua Taejong của Silla, người được cho là từng nghỉ chân tại đây. Tàu Danubi chạy vòng quanh công viên.",
    },
    food: {
      ko: "감지해변 조개구이 · 영도 해녀촌 회",
      en: "Gamji beach grilled shellfish · Yeongdo haenyeo sashimi",
      zh: "甘只海边烤贝 · 影岛海女村生鱼片",
      vi: "Sò nướng bãi Gamji · gỏi cá của hải nữ Yeongdo",
    },
    nearby: {
      ko: "흰여울문화마을 · 국립해양박물관 · 태종사",
      en: "Huinnyeoul Village · National Maritime Museum · Taejongsa Temple",
      zh: "白浅滩文化村 · 国立海洋博物馆 · 太宗寺",
      vi: "Làng Huinnyeoul · Bảo tàng Hàng hải Quốc gia · chùa Taejongsa",
    },
    themes: ["nature", "walk", "food"],
    bestMonths: [6, 7, 4, 5],
    seasonNote: {
      ko: "6~7월 태종사 수국이 만발해요",
      en: "Hydrangeas bloom at Taejongsa Temple in June–July",
      zh: "6~7月太宗寺绣球花盛开",
      vi: "Hoa cẩm tú cầu nở rộ ở chùa Taejongsa tháng 6–7",
    },
    query: "태종대",
    lat: 35.0535,
    lng: 129.0855,
    radius: 1500,
  },
  {
    id: "igidae",
    region: "busan",
    emoji: "🥾",
    name: { ko: "이기대 해안산책로", en: "Igidae Coastal Trail", zh: "二妓台海岸步道", vi: "Đường ven biển Igidae" },
    area: { ko: "부산 남구 용호동", en: "Yongho-dong, Nam-gu, Busan", zh: "釜山南区龙湖洞", vi: "Yongho-dong, Nam-gu, Busan" },
    hook: {
      ko: "광안대교를 건너편에 두고 걷는 절벽 길",
      en: "A cliff trail facing Gwangan Bridge",
      zh: "对望广安大桥的悬崖步道",
      vi: "Đường vách đá đối diện cầu Gwangan",
    },
    story: {
      ko: "오랫동안 군사지역으로 막혀 있다가 열린 덕분에 자연이 잘 남아 있는 해안 길이에요. 동생말에서 오륙도까지 약 4.7km, 출렁다리와 공룡 발자국 화석도 만날 수 있어요.",
      en: "Closed as a military zone for decades, this coast stayed wild. The ~4.7 km trail from Dongsaengmal to Oryukdo passes suspension bridges and dinosaur track fossils.",
      zh: "这里曾长期作为军事区封闭，自然环境保存完好。从东生末到五六岛约4.7公里，沿途有吊桥和恐龙脚印化石。",
      vi: "Từng là khu quân sự nhiều thập kỷ nên thiên nhiên còn nguyên vẹn. Đường mòn ~4,7 km từ Dongsaengmal đến Oryukdo đi qua cầu treo và hóa thạch dấu chân khủng long.",
    },
    food: {
      ko: "부산 밀면 (여름) · 용호동 횟집 골목",
      en: "Busan milmyeon cold noodles (summer) · Yongho-dong raw fish street",
      zh: "釜山小麦冷面（夏季）· 龙湖洞生鱼片街",
      vi: "Mì lạnh milmyeon Busan (mùa hè) · phố gỏi cá Yongho-dong",
    },
    nearby: {
      ko: "오륙도 스카이워크 · 유엔기념공원 · 광안리",
      en: "Oryukdo Skywalk · UN Memorial Cemetery · Gwangalli",
      zh: "五六岛天空步道 · 联合国纪念公园 · 广安里",
      vi: "Oryukdo Skywalk · Nghĩa trang tưởng niệm LHQ · Gwangalli",
    },
    themes: ["walk", "nature", "sunset"],
    bestMonths: [3, 4, 5, 10, 11],
    seasonNote: {
      ko: "덥지 않은 봄·가을이 걷기 딱 좋아요",
      en: "Cool spring and autumn are ideal for the full walk",
      zh: "不热的春秋最适合徒步",
      vi: "Xuân và thu mát mẻ là lúc lý tưởng để đi bộ",
    },
    query: "이기대 해안산책로",
    lat: 35.117,
    lng: 129.126,
    radius: 1800,
  },
  {
    id: "cheongsapo",
    region: "busan",
    emoji: "🚃",
    name: { ko: "청사포", en: "Cheongsapo", zh: "青沙浦", vi: "Cheongsapo" },
    area: { ko: "부산 해운대구 중동", en: "Jung-dong, Haeundae-gu, Busan", zh: "釜山海云台区中洞", vi: "Jung-dong, Haeundae-gu, Busan" },
    hook: {
      ko: "빨간·하얀 쌍둥이 등대가 있는 작은 포구",
      en: "A tiny harbor with twin red-and-white lighthouses",
      zh: "有红白双子灯塔的小渔港",
      vi: "Cảng nhỏ với cặp hải đăng đỏ trắng",
    },
    story: {
      ko: "해운대에서 조금만 벗어나면 만나는 조용한 어촌이에요. 옛 동해남부선 철길이 해변열차와 스카이캡슐로 바뀌어, 바다를 따라 미포·청사포·송정을 잇고 있어요.",
      en: "A quiet fishing village just past Haeundae. The old coastal railway now runs a beach train and sky capsules linking Mipo, Cheongsapo and Songjeong.",
      zh: "离开海云台不远就是这个宁静的渔村。旧东海南部线铁路改造成海边列车和天空胶囊，沿海连接尾浦、青沙浦和松亭。",
      vi: "Làng chài yên tĩnh ngay sau Haeundae. Đường ray ven biển cũ nay có tàu ven biển và sky capsule nối Mipo, Cheongsapo và Songjeong.",
    },
    food: {
      ko: "청사포 조개구이 · 장어구이",
      en: "Cheongsapo grilled clams · grilled eel",
      zh: "青沙浦烤贝 · 烤鳗鱼",
      vi: "Sò nướng Cheongsapo · lươn nướng",
    },
    nearby: {
      ko: "다릿돌전망대 · 해운대 블루라인파크 · 송정해수욕장",
      en: "Daritdol Observatory · Haeundae Blueline Park · Songjeong Beach",
      zh: "踏石展望台 · 海云台蓝线公园 · 松亭海水浴场",
      vi: "Đài Daritdol · Haeundae Blueline Park · bãi Songjeong",
    },
    themes: ["village", "food", "sunrise"],
    bestMonths: [5, 6, 7, 8],
    seasonNote: {
      ko: "초여름 해변열차에서 보는 바다가 가장 푸르러요",
      en: "The sea looks bluest from the beach train in early summer",
      zh: "初夏从海边列车看到的大海最蓝",
      vi: "Đầu hè nhìn biển từ tàu ven biển xanh nhất",
    },
    query: "청사포",
    lat: 35.1606,
    lng: 129.1919,
    radius: 700,
  },
  {
    id: "yonggungsa",
    region: "busan",
    emoji: "🛕",
    name: { ko: "기장 해동용궁사", en: "Haedong Yonggungsa Temple", zh: "机张海东龙宫寺", vi: "Chùa Haedong Yonggungsa" },
    area: { ko: "부산 기장군 기장읍", en: "Gijang-eup, Gijang-gun, Busan", zh: "釜山机张郡机张邑", vi: "Gijang-eup, Gijang-gun, Busan" },
    hook: {
      ko: "파도가 부딪히는 바위 위의 절",
      en: "A temple on the rocks, right by the waves",
      zh: "建在浪花拍打的岩石上的寺庙",
      vi: "Ngôi chùa trên ghềnh đá sát sóng",
    },
    story: {
      ko: "대부분의 절이 산속에 있는 것과 달리 바닷가 바위 위에 자리한 보기 드문 절이에요. 고려 때 처음 세워졌다고 전해지고, 해 뜨는 바다를 보며 소원을 비는 사람이 많아요.",
      en: "Unlike most Korean temples tucked in mountains, this one sits on seaside rocks. Said to date to the Goryeo era, it draws visitors who make wishes facing the sunrise.",
      zh: "与大多数建在山中的寺庙不同，这座寺庙罕见地建在海边岩石上。相传始建于高丽时期，很多人面朝日出许愿。",
      vi: "Khác với hầu hết chùa Hàn nằm trong núi, chùa này nằm trên ghềnh đá ven biển. Tương truyền xây từ thời Goryeo, nhiều người đến cầu nguyện khi ngắm bình minh.",
    },
    food: {
      ko: "기장 멸치 (봄, 대변항) · 기장 곰장어 · 미역",
      en: "Gijang anchovies (spring, Daebyeon Port) · grilled hagfish · seaweed",
      zh: "机张鳀鱼（春季，大边港）· 机张盲鳗 · 海带",
      vi: "Cá cơm Gijang (mùa xuân, cảng Daebyeon) · cá mút đá nướng · rong biển",
    },
    nearby: {
      ko: "대변항 · 오랑대공원 · 국립부산과학관",
      en: "Daebyeon Port · Orangdae Park · National Science Museum Busan",
      zh: "大边港 · 五郎台公园 · 国立釜山科学馆",
      vi: "Cảng Daebyeon · Công viên Orangdae · Bảo tàng Khoa học Quốc gia Busan",
    },
    themes: ["temple", "sunrise", "food"],
    bestMonths: [1, 4, 5],
    seasonNote: {
      ko: "새해 해맞이, 봄 연등과 기장 멸치철이에요",
      en: "New Year sunrise, spring lanterns and Gijang anchovy season",
      zh: "新年看日出，春季莲灯和机张鳀鱼季",
      vi: "Đón bình minh năm mới, đèn lồng mùa xuân và mùa cá cơm Gijang",
    },
    query: "해동용궁사",
    lat: 35.1883,
    lng: 129.2233,
    radius: 600,
  },
  {
    id: "ganjeolgot",
    region: "ulsan",
    emoji: "🌅",
    name: { ko: "울주 간절곶", en: "Ganjeolgot Cape, Ulju", zh: "蔚州艮绝串", vi: "Mũi Ganjeolgot, Ulju" },
    area: { ko: "울산 울주군 서생면", en: "Seosaeng-myeon, Ulju-gun, Ulsan", zh: "蔚山蔚州郡西生面", vi: "Seosaeng-myeon, Ulju-gun, Ulsan" },
    hook: {
      ko: "한반도에서 새해 해가 가장 먼저 뜨는 곳",
      en: "Where the New Year sun first rises on the mainland",
      zh: "朝鲜半岛最早迎来新年日出的地方",
      vi: "Nơi mặt trời năm mới mọc sớm nhất trên đất liền",
    },
    story: {
      ko: "새해 첫날 한반도 육지에서 가장 먼저 해가 뜨는 곳 중 하나로 알려져 해맞이 축제가 열려요. 하얀 등대와 커다란 소망 우체통이 상징이에요.",
      en: "Known as one of the first places on mainland Korea to see the New Year sunrise, hosting a sunrise festival. The white lighthouse and giant wish mailbox are its icons.",
      zh: "这里被认为是朝鲜半岛陆地上最早看到新年日出的地方之一，每年举办迎日出庆典。白色灯塔和巨大的心愿邮筒是其标志。",
      vi: "Được biết đến là một trong những nơi đầu tiên trên đất liền thấy bình minh năm mới, có lễ hội đón mặt trời. Hải đăng trắng và hòm thư ước nguyện khổng lồ là biểu tượng.",
    },
    food: {
      ko: "서생 배 (가을) · 진하해변 횟집",
      en: "Seosaeng pears (autumn) · Jinha beach seafood",
      zh: "西生梨（秋季）· 镇下海边生鱼片",
      vi: "Lê Seosaeng (mùa thu) · hải sản bãi Jinha",
    },
    nearby: {
      ko: "진하해수욕장 · 명선도 · 서생포왜성",
      en: "Jinha Beach · Myeongseondo Island · Seosaengpo Japanese Fortress",
      zh: "镇下海水浴场 · 明仙岛 · 西生浦倭城",
      vi: "Bãi Jinha · đảo Myeongseondo · thành Seosaengpo",
    },
    themes: ["sunrise", "walk"],
    bestMonths: [12, 1],
    seasonNote: {
      ko: "1월 1일 해맞이가 하이라이트예요",
      en: "The January 1st sunrise is the highlight",
      zh: "1月1日迎日出是最大亮点",
      vi: "Đón bình minh ngày 1/1 là điểm nhấn",
    },
    query: "간절곶",
    lat: 35.359,
    lng: 129.361,
    radius: 700,
  },
  {
    id: "jangsaengpo",
    region: "ulsan",
    emoji: "🐋",
    name: { ko: "장생포 고래문화마을", en: "Jangsaengpo Whale Culture Village", zh: "长生浦鲸鱼文化村", vi: "Làng văn hóa cá voi Jangsaengpo" },
    area: { ko: "울산 남구 장생포동", en: "Jangsaengpo-dong, Nam-gu, Ulsan", zh: "蔚山南区长生浦洞", vi: "Jangsaengpo-dong, Nam-gu, Ulsan" },
    hook: {
      ko: "옛 고래잡이 마을이 들려주는 바다 이야기",
      en: "Sea stories from a former whaling port",
      zh: "昔日捕鲸村讲述的海洋故事",
      vi: "Chuyện biển từ làng săn cá voi xưa",
    },
    story: {
      ko: "1986년 상업 포경이 금지되기 전까지 한국 고래잡이의 중심이었던 항구예요. 지금은 1970년대 마을을 재현한 고래문화마을과 고래박물관, 고래바다여행선으로 바뀌었어요.",
      en: "Korea's whaling hub until commercial whaling was banned in 1986. Now it has a recreated 1970s village, a whale museum and whale-watching cruises.",
      zh: "在1986年禁止商业捕鲸之前，这里是韩国捕鲸业的中心。如今变成了再现20世纪70年代村庄的鲸鱼文化村、鲸鱼博物馆和观鲸游船。",
      vi: "Trung tâm săn cá voi của Hàn Quốc cho đến khi bị cấm năm 1986. Nay có làng tái hiện thập niên 1970, bảo tàng cá voi và tàu ngắm cá voi.",
    },
    food: {
      ko: "장생포 항구 횟집 · 울산 언양불고기",
      en: "Jangsaengpo harbor seafood · Ulsan Eonyang bulgogi",
      zh: "长生浦港口生鱼片 · 蔚山彦阳烤肉",
      vi: "Hải sản cảng Jangsaengpo · bulgogi Eonyang Ulsan",
    },
    nearby: {
      ko: "고래박물관 · 울산대교 전망대 · 태화강 국가정원",
      en: "Whale Museum · Ulsan Bridge Observatory · Taehwagang National Garden",
      zh: "鲸鱼博物馆 · 蔚山大桥展望台 · 太和江国家庭园",
      vi: "Bảo tàng cá voi · Đài quan sát cầu Ulsan · Vườn quốc gia Taehwagang",
    },
    themes: ["village", "temple"],
    bestMonths: [5, 6, 7, 8],
    seasonNote: {
      ko: "늦봄 울산고래축제와 고래바다여행선 운항 시즌이에요",
      en: "Late spring brings the Ulsan Whale Festival and whale-watching cruises",
      zh: "晚春有蔚山鲸鱼节和观鲸游船",
      vi: "Cuối xuân có Lễ hội cá voi Ulsan và tàu ngắm cá voi",
    },
    query: "장생포 고래문화마을",
    lat: 35.4975,
    lng: 129.388,
    radius: 800,
  },
  {
    id: "daewangam",
    region: "ulsan",
    emoji: "🪨",
    name: { ko: "울산 대왕암공원", en: "Daewangam Park, Ulsan", zh: "蔚山大王岩公园", vi: "Công viên Daewangam, Ulsan" },
    area: { ko: "울산 동구 일산동", en: "Ilsan-dong, Dong-gu, Ulsan", zh: "蔚山东区日山洞", vi: "Ilsan-dong, Dong-gu, Ulsan" },
    hook: {
      ko: "용이 잠든 바위와 송림, 출렁다리",
      en: "A dragon's rock, pine forest and suspension bridge",
      zh: "龙眠之岩、松林与吊桥",
      vi: "Đá rồng, rừng thông và cầu treo",
    },
    story: {
      ko: "신라 문무대왕의 왕비가 죽어서 호국룡이 되어 이 바위 아래 잠들었다는 전설이 있어요. 1만 5천 그루 송림 길과 바다 위 출렁다리, 붉은 기암이 어우러져요.",
      en: "Legend says the queen of Silla's King Munmu became a guardian dragon resting beneath these rocks. A 15,000-tree pine path, a sea suspension bridge and red rocks await.",
      zh: "传说新罗文武大王的王妃死后化为护国龙，长眠于这块岩石之下。1.5万棵松树的林荫路、海上吊桥和红色奇岩交相辉映。",
      vi: "Truyền thuyết kể hoàng hậu của vua Munmu (Silla) hóa thành rồng hộ quốc ngủ dưới ghềnh đá này. Có đường rừng 15.000 cây thông, cầu treo trên biển và đá đỏ.",
    },
    food: {
      ko: "방어진 활어 (가을~겨울 방어) · 일산해변 물회",
      en: "Bangeojin fresh fish (yellowtail in autumn–winter) · Ilsan beach mulhoe",
      zh: "方鱼津活鱼（秋冬鰤鱼）· 日山海边冷汤生鱼片",
      vi: "Cá tươi Bangeojin (cá cam thu–đông) · gỏi cá nước lạnh bãi Ilsan",
    },
    nearby: {
      ko: "일산해수욕장 · 소리체험관 · 슬도",
      en: "Ilsan Beach · Sound Experience Center · Seuldo Island",
      zh: "日山海水浴场 · 声音体验馆 · 瑟岛",
      vi: "Bãi biển Ilsan · Trung tâm trải nghiệm âm thanh · đảo Seuldo",
    },
    themes: ["nature", "walk", "sunrise", "temple"],
    bestMonths: [4, 5, 10, 11],
    seasonNote: {
      ko: "봄·가을 송림 산책과 방어진 방어철(늦가을)이 좋아요",
      en: "Pine walks in spring and autumn; yellowtail season in late autumn",
      zh: "春秋松林散步，晚秋是方鱼津鰤鱼季",
      vi: "Dạo rừng thông xuân–thu; cuối thu là mùa cá cam",
    },
    query: "대왕암공원",
    lat: 35.4935,
    lng: 129.44,
    radius: 1000,
  },
];

export const STAMP_SPOT_BY_ID = new Map(STAMP_SPOTS.map((s) => [s.id, s]));

export const STAMP_REGIONS = ["busan", "ulsan", "gyeongnam"] as const satisfies readonly PlaceRegion[];

export const REGION_COLORS: Record<PlaceRegion, string> = {
  busan: "#0b7489",
  ulsan: "#2563eb",
  gyeongnam: "#16a34a",
};

export type StampBadge = {
  id: string;
  emoji: string;
  name: L;
  desc: L;
};

/** 배지: 지역 완주 3개 + 첫 도장 + 전체 완주 + 테마 */
export const STAMP_BADGES: StampBadge[] = [
  {
    id: "first",
    emoji: "🐣",
    name: { ko: "첫 도장", en: "First stamp", zh: "第一枚印章", vi: "Con dấu đầu tiên" },
    desc: { ko: "첫 번째 장소 인증", en: "Check in at your first spot", zh: "完成第一个地点认证", vi: "Check-in địa điểm đầu tiên" },
  },
  {
    id: "region-busan",
    emoji: "🐦",
    name: { ko: "부산 갈매기", en: "Busan Seagull", zh: "釜山海鸥", vi: "Hải âu Busan" },
    desc: { ko: "부산 6곳 모두 인증", en: "All 6 Busan spots", zh: "完成釜山全部6处", vi: "Đủ 6 địa điểm Busan" },
  },
  {
    id: "region-ulsan",
    emoji: "🐋",
    name: { ko: "울산 고래", en: "Ulsan Whale", zh: "蔚山鲸鱼", vi: "Cá voi Ulsan" },
    desc: { ko: "울산 3곳 모두 인증", en: "All 3 Ulsan spots", zh: "完成蔚山全部3处", vi: "Đủ 3 địa điểm Ulsan" },
  },
  {
    id: "region-gyeongnam",
    emoji: "🏝️",
    name: { ko: "경남 섬길", en: "Gyeongnam Islander", zh: "庆南岛路", vi: "Người đảo Gyeongnam" },
    desc: { ko: "경남 6곳 모두 인증", en: "All 6 Gyeongnam spots", zh: "完成庆南全部6处", vi: "Đủ 6 địa điểm Gyeongnam" },
  },
  {
    id: "sunrise-sunset",
    emoji: "🌗",
    name: { ko: "해 뜨고 해 지고", en: "Dawn to Dusk", zh: "日出日落", vi: "Từ bình minh đến hoàng hôn" },
    desc: {
      ko: "일출 명소와 노을 명소를 하나씩",
      en: "One sunrise spot and one sunset spot",
      zh: "日出和晚霞地点各一处",
      vi: "Một điểm bình minh và một điểm hoàng hôn",
    },
  },
  {
    id: "all",
    emoji: "👑",
    name: { ko: "부울경 바다 완주", en: "Southeast Coast Master", zh: "釜蔚庆海岸全程", vi: "Chinh phục bờ biển Đông Nam" },
    desc: { ko: "15곳 모두 인증", en: "All 15 spots", zh: "完成全部15处", vi: "Đủ 15 địa điểm" },
  },
];

/** 스탬프 투어 화면 문구 */
export const STAMP_TEXT = {
  title: { ko: "바다 스탬프 투어", en: "Coastal Stamp Tour", zh: "海岸集章之旅", vi: "Hành trình đóng dấu ven biển" },
  desc: {
    ko: "해운대·광안리 밖, 덜 알려진 부울경 바다 동네를 걸어서 만나 보세요. 도착하면 도장을 찍고 그 동네 이야기를 열어요.",
    en: "Go beyond Haeundae and Gwangalli to lesser-known seaside neighborhoods. Check in on arrival to collect a stamp and unlock the local story.",
    zh: "走出海云台和广安里，去探访鲜为人知的釜蔚庆海边小镇。到达后盖章，解锁当地故事。",
    vi: "Vượt ra ngoài Haeundae và Gwangalli để khám phá những làng biển ít người biết. Đến nơi để đóng dấu và mở khóa câu chuyện địa phương.",
  },
  myStamps: { ko: "나의 도장판", en: "My stamp board", zh: "我的集章册", vi: "Bảng dấu của tôi" },
  badges: { ko: "배지", en: "Badges", zh: "徽章", vi: "Huy hiệu" },
  recommend: { ko: "다음 추천 장소", en: "Where to go next", zh: "下一站推荐", vi: "Gợi ý điểm tiếp theo" },
  recommendHint: {
    ko: "거리, 계절, 취향, 지역 완주를 함께 따져 골랐어요",
    en: "Picked by distance, season, your taste and region completion",
    zh: "综合距离、季节、喜好和地区完成度推荐",
    vi: "Chọn theo khoảng cách, mùa, sở thích và mức hoàn thành vùng",
  },
  myTaste: { ko: "끌리는 테마", en: "Themes I like", zh: "我喜欢的主题", vi: "Chủ đề yêu thích" },
  checkIn: { ko: "도착 인증하고 도장 찍기", en: "Check in & get stamp", zh: "到达认证并盖章", vi: "Check-in & đóng dấu" },
  checking: { ko: "위치 확인 중…", en: "Checking location…", zh: "正在确认位置…", vi: "Đang kiểm tra vị trí…" },
  stamped: { ko: "도장 완료", en: "Stamped", zh: "已盖章", vi: "Đã đóng dấu" },
  stampedOn: { ko: "인증한 날", en: "Stamped on", zh: "盖章日期", vi: "Ngày đóng dấu" },
  demoMode: { ko: "시연용 가상 위치", en: "Demo location", zh: "演示用虚拟位置", vi: "Vị trí ảo (demo)" },
  demoOn: {
    ko: "시연 모드: 실제 GPS 대신 그 장소에 도착한 것으로 처리해요. 도장에 '시연' 표시가 남아요.",
    en: "Demo mode: treats you as already at the spot instead of using GPS. Stamps are marked 'demo'.",
    zh: "演示模式：不使用GPS，直接视为已到达该地点。印章会标注'演示'。",
    vi: "Chế độ demo: coi như bạn đã đến nơi thay vì dùng GPS. Con dấu sẽ ghi 'demo'.",
  },
  demoTag: { ko: "시연", en: "demo", zh: "演示", vi: "demo" },
  gpsRule: {
    ko: "실제 GPS로 장소 반경 안에 있을 때만 도장이 찍혀요.",
    en: "Stamps are given only when your GPS shows you within the spot's radius.",
    zh: "只有GPS显示您在地点范围内时才能盖章。",
    vi: "Chỉ đóng dấu khi GPS cho thấy bạn ở trong bán kính địa điểm.",
  },
  tooFar: {
    ko: "아직 {d} 떨어져 있어요. 반경 {r} 안에서 다시 시도해 주세요.",
    en: "You're still {d} away. Try again within {r}.",
    zh: "还有{d}的距离。请在{r}范围内再试一次。",
    vi: "Bạn còn cách {d}. Hãy thử lại trong bán kính {r}.",
  },
  gpsFailed: {
    ko: "위치를 가져오지 못했어요. 위치 권한을 확인하거나, 시연용 가상 위치를 켜 보세요.",
    en: "Couldn't get your location. Check location permission, or turn on demo location.",
    zh: "无法获取位置。请检查定位权限，或开启演示用虚拟位置。",
    vi: "Không lấy được vị trí. Hãy kiểm tra quyền vị trí hoặc bật vị trí ảo (demo).",
  },
  whyFamous: { ko: "왜 유명할까요", en: "Why it's famous", zh: "为什么有名", vi: "Vì sao nổi tiếng" },
  seasonalFood: { ko: "제철 먹거리", en: "Seasonal food", zh: "当季美食", vi: "Món ngon theo mùa" },
  nearbyTowns: { ko: "근처 동네", en: "Nearby neighborhoods", zh: "周边地区", vi: "Khu lân cận" },
  bestTime: { ko: "가기 좋은 때", en: "Best time", zh: "最佳时节", vi: "Thời điểm đẹp" },
  similar: { ko: "비슷한 느낌의 장소", en: "Similar spots", zh: "相似的地点", vi: "Địa điểm tương tự" },
  locked: {
    ko: "도착 인증을 하면 이야기 카드가 열려요",
    en: "Check in to unlock the full story card",
    zh: "到达认证后解锁故事卡",
    vi: "Check-in để mở khóa thẻ câu chuyện",
  },
  stampBang: { ko: "도장 쾅!", en: "Stamped!", zh: "盖章成功！", vi: "Đóng dấu!" },
  openStory: { ko: "이야기 카드 열기", en: "Open story card", zh: "打开故事卡", vi: "Mở thẻ câu chuyện" },
  newBadge: { ko: "새 배지", en: "New badge", zh: "新徽章", vi: "Huy hiệu mới" },
  reasonNear: { ko: "{d} 거리", en: "{d} away", zh: "距离{d}", vi: "Cách {d}" },
  reasonSeason: { ko: "지금 가기 좋아요", en: "Great right now", zh: "现在正合适", vi: "Đúng mùa" },
  reasonComplete: {
    ko: "여기만 찍으면 {region} 완성!",
    en: "Finish {region} with this one!",
    zh: "集齐这里就完成{region}！",
    vi: "Hoàn thành {region} với điểm này!",
  },
  reasonTaste: { ko: "취향 테마", en: "Your theme", zh: "喜好主题", vi: "Chủ đề của bạn" },
  reasonNew: {
    ko: "아직 {region}에서 도장이 없어요",
    en: "No stamps in {region} yet",
    zh: "在{region}还没有印章",
    vi: "Chưa có dấu nào ở {region}",
  },
  seeOnMap: { ko: "보기", en: "View", zh: "查看", vi: "Xem" },
  reset: { ko: "도장판 초기화", en: "Reset stamp board", zh: "重置集章册", vi: "Đặt lại bảng dấu" },
  resetConfirm: {
    ko: "모든 도장과 배지를 지울까요?",
    en: "Erase all stamps and badges?",
    zh: "要清除所有印章和徽章吗？",
    vi: "Xóa tất cả dấu và huy hiệu?",
  },
  allDone: {
    ko: "15곳을 모두 돌았어요! 부울경 바다 완주를 축하해요 🎉",
    en: "You've visited all 15 spots! Congratulations 🎉",
    zh: "15处全部走完！恭喜完成釜蔚庆海岸之旅 🎉",
    vi: "Bạn đã đi đủ 15 địa điểm! Xin chúc mừng 🎉",
  },
  dataNote: {
    ko: "제철·축제 시기는 해마다 달라질 수 있어요. 좌표는 명소 대표 지점 기준이며 실제 입구와 다를 수 있어요. 갯바위·절벽에서는 안전에 주의하세요.",
    en: "Seasons and festival dates vary by year. Coordinates mark a representative point and may differ from entrances. Take care on cliffs and wet rocks.",
    zh: "当季食材和节庆时间每年可能不同。坐标为景点代表位置，可能与实际入口不同。在礁石和悬崖处请注意安全。",
    vi: "Mùa vụ và lịch lễ hội có thể thay đổi theo năm. Tọa độ là điểm đại diện, có thể khác lối vào. Hãy cẩn thận ở vách đá và ghềnh đá trơn.",
  },
  homeCta: { ko: "도장 찍으러 가기", en: "Start collecting", zh: "去集章", vi: "Bắt đầu đóng dấu" },
  homeTeaser: {
    ko: "부울경 바다 동네 15곳을 걸으며 도장을 모아요",
    en: "Collect stamps at 15 seaside spots across Busan, Ulsan and Gyeongnam",
    zh: "走访釜蔚庆15处海边小镇集章",
    vi: "Đóng dấu tại 15 làng biển ở Busan, Ulsan, Gyeongnam",
  },
  next: { ko: "다음", en: "Next", zh: "下一站", vi: "Tiếp" },
} satisfies Record<string, L>;
