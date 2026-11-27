export const LANGS = ["ko", "en", "zh", "vi"] as const;
export type Lang = (typeof LANGS)[number];

/** 다국어 문자열: 언어별 번역을 한 객체에 담는다. */
export type L = Record<Lang, string>;

export const LANG_LABELS: Record<Lang, string> = {
  ko: "한국어",
  en: "English",
  zh: "中文",
  vi: "Tiếng Việt",
};

export const REGIONS = ["all", "busan", "ulsan", "gyeongnam"] as const;
export type Region = (typeof REGIONS)[number];
export type PlaceRegion = Exclude<Region, "all">;

export const REGION_LABELS: Record<Region, L> = {
  all: { ko: "동남권 전체", en: "All Southeast", zh: "东南圈全部", vi: "Toàn vùng Đông Nam" },
  busan: { ko: "부산", en: "Busan", zh: "釜山", vi: "Busan" },
  ulsan: { ko: "울산", en: "Ulsan", zh: "蔚山", vi: "Ulsan" },
  gyeongnam: { ko: "경남", en: "Gyeongnam", zh: "庆尚南道", vi: "Gyeongnam" },
};

export const USER_TYPES = ["student", "worker", "immigrant", "domestic"] as const;
export type UserType = (typeof USER_TYPES)[number];

export const USER_TYPE_LABELS: Record<UserType, L> = {
  student: { ko: "유학생", en: "International student", zh: "留学生", vi: "Du học sinh" },
  worker: { ko: "외국인 근로자", en: "Foreign worker", zh: "外国劳动者", vi: "Lao động nước ngoài" },
  immigrant: { ko: "결혼·가족 이민자", en: "Marriage / family immigrant", zh: "婚姻·家庭移民", vi: "Di dân kết hôn / gia đình" },
  domestic: { ko: "타지역 이주민(내국인)", en: "Moving from another Korean region", zh: "韩国其他地区迁入者", vi: "Người Hàn chuyển từ vùng khác" },
};

/** UI 공통 문구 */
const dict = {
  appName: { ko: "동남권 정착 도우미", en: "Southeast Korea Settle Guide", zh: "东南圈定居助手", vi: "Trợ lý định cư Đông Nam Hàn" },
  appShort: { ko: "정착 도우미", en: "Settle Guide", zh: "定居助手", vi: "Định cư" },
  tagline: {
    ko: "부산·울산·경남에 처음 오신 분들의 첫걸음을 함께합니다",
    en: "Your first steps in Busan, Ulsan and Gyeongnam",
    zh: "陪伴您在釜山·蔚山·庆南迈出第一步",
    vi: "Đồng hành cùng bước đầu tiên của bạn tại Busan, Ulsan, Gyeongnam",
  },
  navHome: { ko: "홈", en: "Home", zh: "首页", vi: "Trang chủ" },
  navChecklist: { ko: "정착 체크리스트", en: "Checklist", zh: "定居清单", vi: "Danh sách việc cần làm" },
  navMap: { ko: "생활 지도", en: "Map", zh: "生活地图", vi: "Bản đồ" },
  navJobs: { ko: "일자리·주거", en: "Jobs & Housing", zh: "工作·住房", vi: "Việc làm & Nhà ở" },
  navChat: { ko: "AI 상담", en: "AI Help", zh: "AI咨询", vi: "Tư vấn AI" },
  navCommunity: { ko: "커뮤니티", en: "Community", zh: "社区", vi: "Cộng đồng" },
  navGuide: { ko: "생활 가이드", en: "Living Guide", zh: "生活指南", vi: "Hướng dẫn sống" },
  navEvents: { ko: "행사·교육", en: "Events & Classes", zh: "活动·教育", vi: "Sự kiện & Lớp học" },
  navHelp: { ko: "긴급·법률", en: "Emergency & Legal", zh: "紧急·法律", vi: "Khẩn cấp & Pháp lý" },
  more: { ko: "더보기", en: "More", zh: "更多", vi: "Thêm" },
  region: { ko: "지역", en: "Region", zh: "地区", vi: "Khu vực" },
  language: { ko: "언어", en: "Language", zh: "语言", vi: "Ngôn ngữ" },
  iAm: { ko: "나는", en: "I am", zh: "我是", vi: "Tôi là" },
  chooseType: { ko: "나의 상황을 선택하세요", en: "Choose your situation", zh: "请选择您的情况", vi: "Chọn tình huống của bạn" },
  progress: { ko: "정착 진행률", en: "Settling progress", zh: "定居进度", vi: "Tiến độ định cư" },
  continueChecklist: { ko: "체크리스트 이어하기", en: "Continue checklist", zh: "继续清单", vi: "Tiếp tục danh sách" },
  emergencyBar: {
    ko: "긴급: 경찰 112 · 화재/구급 119 · 외국인 상담 1345",
    en: "Emergency: Police 112 · Fire/Ambulance 119 · Foreigner hotline 1345",
    zh: "紧急：警察 112 · 火警/急救 119 · 外国人咨询 1345",
    vi: "Khẩn cấp: Cảnh sát 112 · Cứu hỏa/Cấp cứu 119 · Tổng đài người nước ngoài 1345",
  },
  quickMenu: { ko: "바로가기", en: "Quick menu", zh: "快捷菜单", vi: "Truy cập nhanh" },
  deadline: { ko: "기한", en: "Deadline", zh: "期限", vi: "Thời hạn" },
  where: { ko: "어디서", en: "Where", zh: "在哪里", vi: "Ở đâu" },
  bring: { ko: "준비물", en: "Bring", zh: "所需材料", vi: "Cần mang" },
  done: { ko: "완료", en: "Done", zh: "完成", vi: "Xong" },
  officialLink: { ko: "공식 사이트", en: "Official site", zh: "官方网站", vi: "Trang chính thức" },
  openInKakao: { ko: "카카오맵에서 보기", en: "Open in Kakao Map", zh: "在Kakao地图中查看", vi: "Mở trong Kakao Map" },
  all: { ko: "전체", en: "All", zh: "全部", vi: "Tất cả" },
  mapNote: {
    ko: "주소·전화번호·업무 범위는 바뀔 수 있어요. 방문 전에 운영시간과 예약 여부를 기관 홈페이지나 전화로 꼭 확인하세요.",
    en: "Addresses, phone numbers and services can change. Check opening hours and booking rules on the official site or by phone before visiting.",
    zh: "地址、电话和业务范围可能变更。前往前请通过官网或电话确认营业时间和是否需要预约。",
    vi: "Địa chỉ, số điện thoại và dịch vụ có thể thay đổi. Hãy kiểm tra giờ làm việc và việc đặt lịch trên trang chính thức hoặc qua điện thoại trước khi đến.",
  },
  call: { ko: "전화하기", en: "Call", zh: "拨打", vi: "Gọi" },
  send: { ko: "보내기", en: "Send", zh: "发送", vi: "Gửi" },
  chatPlaceholder: {
    ko: "궁금한 것을 아무 언어로나 물어보세요",
    en: "Ask anything, in any language",
    zh: "请用任何语言提问",
    vi: "Hãy hỏi bằng bất kỳ ngôn ngữ nào",
  },
  chatIntro: {
    ko: "안녕하세요! 비자, 외국인등록, 집 구하기, 병원, 교통 등 정착에 관한 질문에 답해 드려요. 중요한 행정 정보는 1345 또는 해당 기관에 꼭 다시 확인하세요.",
    en: "Hi! I can help with visas, alien registration, finding a home, hospitals, transport and more. Please double-check important administrative details with 1345 or the relevant office.",
    zh: "您好！我可以回答签证、外国人登录、找房、医院、交通等定居相关问题。重要的行政信息请务必向1345或相关机构再次确认。",
    vi: "Xin chào! Tôi có thể giúp về visa, đăng ký người nước ngoài, tìm nhà, bệnh viện, giao thông... Hãy xác nhận lại thông tin hành chính quan trọng với 1345 hoặc cơ quan liên quan.",
  },
  chatSuggestions: {
    ko: "외국인등록은 어떻게 하나요?|전세 계약할 때 주의할 점은?|월급을 못 받았어요. 어디에 신고하나요?|부산에서 외국어 되는 병원 찾는 법",
    en: "How do I register as a foreigner?|What should I watch for in a jeonse contract?|My employer hasn't paid my wages. Where do I report?|How to find a hospital with foreign-language support in Busan",
    zh: "怎么办理外国人登录？|签全租合同时要注意什么？|我被拖欠工资，去哪里举报？|在釜山如何找到能用外语的医院",
    vi: "Làm thế nào để đăng ký người nước ngoài?|Cần lưu ý gì khi ký hợp đồng jeonse?|Tôi bị nợ lương, báo ở đâu?|Cách tìm bệnh viện hỗ trợ ngoại ngữ ở Busan",
  },
  chatError: {
    ko: "답변을 가져오지 못했어요. 잠시 후 다시 시도해 주세요.",
    en: "Couldn't get an answer. Please try again shortly.",
    zh: "无法获取回答，请稍后再试。",
    vi: "Không nhận được câu trả lời. Vui lòng thử lại sau.",
  },
  chatDisclaimer: {
    ko: "AI 답변은 참고용이며 틀릴 수 있어요. 법률·비자 문제는 공식 기관에 확인하세요.",
    en: "AI answers are for reference and may be wrong. Confirm legal and visa matters with official offices.",
    zh: "AI回答仅供参考，可能有误。法律和签证问题请向官方机构确认。",
    vi: "Câu trả lời của AI chỉ để tham khảo và có thể sai. Hãy xác nhận vấn đề pháp lý, visa với cơ quan chính thức.",
  },
  newChat: { ko: "새 대화", en: "New chat", zh: "新对话", vi: "Cuộc trò chuyện mới" },
  writePost: { ko: "글쓰기", en: "Write", zh: "发帖", vi: "Viết bài" },
  nickname: { ko: "닉네임", en: "Nickname", zh: "昵称", vi: "Biệt danh" },
  country: { ko: "출신 국가/지역", en: "Home country/region", zh: "来自国家/地区", vi: "Quốc gia/Vùng" },
  title: { ko: "제목", en: "Title", zh: "标题", vi: "Tiêu đề" },
  content: { ko: "내용", en: "Content", zh: "内容", vi: "Nội dung" },
  category: { ko: "분류", en: "Category", zh: "分类", vi: "Danh mục" },
  submit: { ko: "등록", en: "Post", zh: "提交", vi: "Đăng" },
  cancel: { ko: "취소", en: "Cancel", zh: "取消", vi: "Hủy" },
  reply: { ko: "댓글", en: "Reply", zh: "回复", vi: "Bình luận" },
  replies: { ko: "댓글", en: "replies", zh: "条回复", vi: "bình luận" },
  noPosts: { ko: "아직 글이 없어요. 첫 글을 남겨 보세요!", en: "No posts yet. Be the first!", zh: "还没有帖子，来发第一帖吧！", vi: "Chưa có bài viết. Hãy là người đầu tiên!" },
  catQuestion: { ko: "질문", en: "Question", zh: "提问", vi: "Hỏi đáp" },
  catTip: { ko: "정보·팁", en: "Tips", zh: "信息·技巧", vi: "Mẹo" },
  catMentor: { ko: "멘토 찾기/되기", en: "Mentoring", zh: "导师", vi: "Cố vấn" },
  catMeetup: { ko: "모임", en: "Meetups", zh: "聚会", vi: "Gặp mặt" },
  mentorIntro: {
    ko: "먼저 정착한 선배가 새로 온 사람을 도와요. '멘토 찾기/되기' 분류로 글을 쓰면 같은 지역·국가 출신끼리 연결될 수 있어요.",
    en: "People who settled earlier help newcomers. Post under 'Mentoring' to connect with people from your region or country.",
    zh: "先定居的前辈帮助新来的人。在“导师”分类发帖，可以和同地区、同国家的人建立联系。",
    vi: "Người đến trước giúp người mới đến. Đăng bài trong mục 'Cố vấn' để kết nối với người cùng khu vực hoặc quốc gia.",
  },
  communityRule: {
    ko: "개인정보(전화번호, 외국인등록번호, 계좌번호)는 올리지 마세요. 서로 존중해 주세요.",
    en: "Don't post personal info (phone, ARC number, bank account). Be respectful.",
    zh: "请勿发布个人信息（电话、外国人登录号、银行账号）。请互相尊重。",
    vi: "Không đăng thông tin cá nhân (số điện thoại, số thẻ cư trú, tài khoản ngân hàng). Hãy tôn trọng nhau.",
  },
  required: { ko: "필수 항목을 입력해 주세요", en: "Please fill in the required fields", zh: "请填写必填项", vi: "Vui lòng điền các mục bắt buộc" },
  loading: { ko: "불러오는 중…", en: "Loading…", zh: "加载中…", vi: "Đang tải…" },
  thinking: { ko: "답변 작성 중…", en: "Writing an answer…", zh: "正在回答…", vi: "Đang trả lời…" },
  jobsTitle: { ko: "일자리 찾기", en: "Find a job", zh: "找工作", vi: "Tìm việc" },
  housingTitle: { ko: "집 구하기", en: "Find a home", zh: "找房子", vi: "Tìm nhà" },
  housingCheckTitle: { ko: "계약 전 꼭 확인하세요", en: "Check before signing", zh: "签约前务必确认", vi: "Kiểm tra trước khi ký" },
  housingTypes: { ko: "주거 형태 알아보기", en: "Types of housing", zh: "住房类型", vi: "Các loại nhà ở" },
  glossary: { ko: "꼭 알아야 할 단어", en: "Key words", zh: "必知词汇", vi: "Từ quan trọng" },
  transport: { ko: "교통", en: "Transport", zh: "交通", vi: "Giao thông" },
  trash: { ko: "쓰레기 분리배출", en: "Trash & recycling", zh: "垃圾分类", vi: "Phân loại rác" },
  korean: { ko: "생활 한국어 & 경상도 사투리", en: "Everyday Korean & local dialect", zh: "生活韩语 & 庆尚道方言", vi: "Tiếng Hàn hằng ngày & phương ngữ" },
  dialect: { ko: "경상도 사투리", en: "Gyeongsang dialect", zh: "庆尚道方言", vi: "Phương ngữ Gyeongsang" },
  phrases: { ko: "자주 쓰는 표현", en: "Useful phrases", zh: "常用表达", vi: "Câu thường dùng" },
  meaning: { ko: "뜻", en: "Meaning", zh: "意思", vi: "Nghĩa" },
  festivals: { ko: "지역 축제", en: "Local festivals", zh: "地方庆典", vi: "Lễ hội địa phương" },
  programs: { ko: "교육·지원 프로그램", en: "Classes & support programs", zh: "教育·支援项目", vi: "Lớp học & chương trình hỗ trợ" },
  eventsNote: {
    ko: "정확한 날짜와 신청 방법은 매년 바뀌니 공식 사이트에서 확인하세요.",
    en: "Dates and sign-up details change every year — check the official site.",
    zh: "具体日期和报名方式每年不同，请在官网确认。",
    vi: "Ngày và cách đăng ký thay đổi hằng năm — hãy xem trang chính thức.",
  },
  when: { ko: "시기", en: "When", zh: "时间", vi: "Thời gian" },
  emergencyNumbers: { ko: "긴급 전화", en: "Emergency numbers", zh: "紧急电话", vi: "Số khẩn cấp" },
  legalHelp: { ko: "상황별 도움 받는 곳", en: "Where to get help", zh: "按情况求助", vi: "Nơi nhận trợ giúp" },
  whatToDo: { ko: "이렇게 하세요", en: "What to do", zh: "应对方法", vi: "Cách làm" },
  helpNote: {
    ko: "체류 자격(비자)과 상관없이 임금 체불·폭행·산업재해 피해는 신고하고 도움을 받을 수 있어요. 1345, 1350 등은 통역을 지원해요.",
    en: "Regardless of visa status, you can report unpaid wages, assault and workplace injuries and get help. 1345, 1350 and others offer interpretation.",
    zh: "无论签证身份如何，被拖欠工资、遭受暴力、工伤都可以举报并获得帮助。1345、1350等提供翻译服务。",
    vi: "Dù tình trạng visa thế nào, bạn vẫn có thể báo cáo nợ lương, bạo hành, tai nạn lao động và nhận hỗ trợ. 1345, 1350... có hỗ trợ phiên dịch.",
  },
  reset: { ko: "초기화", en: "Reset", zh: "重置", vi: "Đặt lại" },
  items: { ko: "개 항목", en: "items", zh: "项", vi: "mục" },
  homeHello: { ko: "어서 오세요!", en: "Welcome!", zh: "欢迎！", vi: "Chào mừng!" },
  homeAskAI: { ko: "무엇이든 AI에게 물어보기", en: "Ask the AI anything", zh: "向AI提问", vi: "Hỏi AI bất cứ điều gì" },
  stepsLeft: { ko: "남은 할 일", en: "Next steps", zh: "待办事项", vi: "Việc tiếp theo" },
  allDone: { ko: "모든 항목을 완료했어요! 🎉", en: "All done! 🎉", zh: "全部完成！🎉", vi: "Đã hoàn thành tất cả! 🎉" },
  postFailed: { ko: "등록하지 못했어요. 다시 시도해 주세요.", en: "Couldn't post. Please try again.", zh: "提交失败，请重试。", vi: "Không đăng được. Vui lòng thử lại." },
  justNow: { ko: "방금", en: "just now", zh: "刚刚", vi: "vừa xong" },
  // 숫자 바로 뒤에 붙는다 (띄어쓰기 포함)
  minutesAgo: { ko: "분 전", en: " min ago", zh: "分钟前", vi: " phút trước" },
  hoursAgo: { ko: "시간 전", en: " h ago", zh: "小时前", vi: " giờ trước" },
  daysAgo: { ko: "일 전", en: " d ago", zh: "天前", vi: " ngày trước" },

  // 하단 탭 (짧은 이름)
  tabHome: { ko: "홈", en: "Home", zh: "首页", vi: "Trang chủ" },
  tabChecklist: { ko: "할 일", en: "To-do", zh: "清单", vi: "Việc cần làm" },
  tabMap: { ko: "지도", en: "Map", zh: "地图", vi: "Bản đồ" },
  tabChat: { ko: "AI 상담", en: "AI Help", zh: "AI咨询", vi: "Hỏi AI" },

  emergencyShort: { ko: "긴급", en: "SOS", zh: "紧急", vi: "Khẩn cấp" },
  police: { ko: "경찰", en: "Police", zh: "警察", vi: "Cảnh sát" },
  fireAmbulance: { ko: "화재·구급", en: "Fire/Ambulance", zh: "火警·急救", vi: "Cứu hỏa/Cấp cứu" },
  foreignerLine: { ko: "외국인 상담", en: "Foreigner help", zh: "外国人咨询", vi: "Hỗ trợ người nước ngoài" },

  settings: { ko: "언어·지역 설정", en: "Language & region", zh: "语言·地区设置", vi: "Ngôn ngữ & khu vực" },
  close: { ko: "닫기", en: "Close", zh: "关闭", vi: "Đóng" },
  welcomeTitle: { ko: "환영합니다", en: "Welcome", zh: "欢迎", vi: "Chào mừng" },
  welcomeDesc: {
    ko: "사용할 언어와 지역, 나의 상황을 골라 주세요. 언제든 위쪽 버튼에서 바꿀 수 있어요.",
    en: "Choose your language, region and situation. You can change them anytime from the top button.",
    zh: "请选择语言、地区和您的情况。随时可以在上方按钮中更改。",
    vi: "Chọn ngôn ngữ, khu vực và tình huống của bạn. Bạn có thể đổi bất cứ lúc nào ở nút phía trên.",
  },
  start: { ko: "시작하기", en: "Get started", zh: "开始", vi: "Bắt đầu" },

  // 지도
  openWith: { ko: "지도 앱에서 열기", en: "Open in a map app", zh: "在地图App中打开", vi: "Mở bằng ứng dụng bản đồ" },
  address: { ko: "주소", en: "Address", zh: "地址", vi: "Địa chỉ" },
  jurisdiction: { ko: "관할", en: "Covers", zh: "管辖", vi: "Phụ trách" },
  phone: { ko: "전화", en: "Phone", zh: "电话", vi: "Điện thoại" },
  infoSource: { ko: "정보 출처", en: "Info source", zh: "信息来源", vi: "Nguồn thông tin" },
  pinSource: { ko: "지도 위치", en: "Pin location", zh: "地图位置", vi: "Vị trí ghim" },
  precisionPoi: {
    ko: "OpenStreetMap에 등록된 시설 위치",
    en: "Facility location registered on OpenStreetMap",
    zh: "OpenStreetMap登记的设施位置",
    vi: "Vị trí cơ sở đăng ký trên OpenStreetMap",
  },
  precisionStreet: {
    ko: "주소의 도로 위치 (근처까지만 정확)",
    en: "Street of the address (approximate)",
    zh: "地址所在道路位置（仅为附近）",
    vi: "Vị trí con đường của địa chỉ (gần đúng)",
  },
  sources: { ko: "출처", en: "Sources", zh: "来源", vi: "Nguồn" },
  checkedOn: { ko: "확인일", en: "Checked on", zh: "确认日期", vi: "Ngày kiểm tra" },
  sourceTiles: {
    ko: "지도 화면: © OpenStreetMap 기여자 (ODbL 라이선스)",
    en: "Map tiles: © OpenStreetMap contributors (ODbL)",
    zh: "地图画面：© OpenStreetMap 贡献者（ODbL许可）",
    vi: "Bản đồ nền: © Người đóng góp OpenStreetMap (ODbL)",
  },
  sourceCoords: {
    ko: "좌표: OpenStreetMap Nominatim 검색 결과",
    en: "Coordinates: OpenStreetMap Nominatim search",
    zh: "坐标：OpenStreetMap Nominatim 搜索结果",
    vi: "Tọa độ: kết quả tìm kiếm OpenStreetMap Nominatim",
  },
  sourceInfo: {
    ko: "기관 주소·관할·전화: 각 장소에 표시한 공식 홈페이지",
    en: "Addresses, coverage & phone numbers: the official site shown on each place",
    zh: "机构地址·管辖·电话：各地点标注的官方网站",
    vi: "Địa chỉ, phạm vi & điện thoại: trang chính thức ghi ở từng địa điểm",
  },
  sourceApps: {
    ko: "카카오맵·네이버지도·구글맵 버튼은 각 서비스에서 이 장소를 검색하는 링크예요. 결과는 각 서비스의 데이터입니다.",
    en: "Kakao Map, Naver Map and Google Maps buttons search for the place in that service. Results come from each service's own data.",
    zh: "Kakao地图·Naver地图·谷歌地图按钮是在各服务中搜索该地点的链接，结果来自各服务自己的数据。",
    vi: "Nút Kakao Map, Naver Map, Google Maps sẽ tìm địa điểm trong từng dịch vụ. Kết quả là dữ liệu của chính dịch vụ đó.",
  },
  tipKoreanApps: {
    ko: "한국에서는 길찾기가 카카오맵·네이버지도에서 가장 정확해요.",
    en: "In Korea, Kakao Map and Naver Map give the most accurate directions.",
    zh: "在韩国，Kakao地图和Naver地图的导航最准确。",
    vi: "Ở Hàn Quốc, Kakao Map và Naver Map chỉ đường chính xác nhất.",
  },
  nearMe: { ko: "내 주변순", en: "Nearest first", zh: "离我最近", vi: "Gần tôi nhất" },
  locating: { ko: "위치 확인 중…", en: "Locating…", zh: "正在定位…", vi: "Đang xác định vị trí…" },
  locationFailed: {
    ko: "위치를 확인할 수 없어요. 브라우저 위치 권한을 확인해 주세요.",
    en: "Couldn't get your location. Check the browser's location permission.",
    zh: "无法获取位置，请检查浏览器的定位权限。",
    vi: "Không lấy được vị trí. Hãy kiểm tra quyền vị trí của trình duyệt.",
  },
  places: { ko: "곳", en: "places", zh: "处", vi: "địa điểm" },

  // 체크리스트
  phaseArrival: { ko: "도착 후 바로", en: "Right after arrival", zh: "抵达后立即", vi: "Ngay khi đến" },
  phaseMonth: { ko: "첫 한 달 안에", en: "Within the first month", zh: "第一个月内", vi: "Trong tháng đầu" },
  phaseLife: { ko: "생활에 적응하며", en: "As you settle in", zh: "适应生活时", vi: "Khi đã ổn định" },
  showDetails: { ko: "자세히", en: "Details", zh: "详情", vi: "Chi tiết" },
  hideDetails: { ko: "접기", en: "Hide", zh: "收起", vi: "Thu gọn" },
  // 언어·지역 버튼
  chooseLanguage: { ko: "언어 선택", en: "Choose language", zh: "选择语言", vi: "Chọn ngôn ngữ" },
  regionAndSituation: { ko: "지역·나의 상황", en: "Region & situation", zh: "地区·我的情况", vi: "Khu vực & tình huống" },

  // 지도 검색
  mapSearchPlaceholder: {
    ko: "건물·기관·주소 검색 (예: 부산대학교, 해운대역)",
    en: "Search buildings, offices, addresses (e.g. Haeundae Station)",
    zh: "搜索建筑·机构·地址（例：海云台站）",
    vi: "Tìm tòa nhà, cơ quan, địa chỉ (vd: ga Haeundae)",
  },
  search: { ko: "검색", en: "Search", zh: "搜索", vi: "Tìm" },
  clearSearch: { ko: "검색어 지우기", en: "Clear search", zh: "清除搜索", vi: "Xóa tìm kiếm" },
  searching: { ko: "검색 중…", en: "Searching…", zh: "搜索中…", vi: "Đang tìm…" },
  savedPlaces: { ko: "추천 장소에서 찾음", en: "From our place list", zh: "推荐地点中的结果", vi: "Từ danh sách địa điểm" },
  searchResults: { ko: "지도 검색 결과", en: "Map search results", zh: "地图搜索结果", vi: "Kết quả tìm trên bản đồ" },
  noResults: {
    ko: "검색 결과가 없어요. 아래 지도 앱에서 다시 찾아보세요.",
    en: "No results. Try searching in one of the map apps below.",
    zh: "没有搜索结果，请在下方地图App中再次搜索。",
    vi: "Không có kết quả. Hãy thử tìm trong ứng dụng bản đồ bên dưới.",
  },
  searchFailed: {
    ko: "검색하지 못했어요. 잠시 후 다시 시도하거나 아래 지도 앱을 이용하세요.",
    en: "Search failed. Try again shortly or use a map app below.",
    zh: "搜索失败，请稍后再试或使用下方地图App。",
    vi: "Tìm kiếm thất bại. Thử lại sau hoặc dùng ứng dụng bản đồ bên dưới.",
  },
  searchInApps: { ko: "지도 앱에서 바로 검색", en: "Search directly in a map app", zh: "直接在地图App中搜索", vi: "Tìm trực tiếp trong ứng dụng bản đồ" },
  searchSource: {
    ko: "지도 검색 결과 출처: OpenStreetMap Nominatim (동남권 범위). 한국 건물·상호는 카카오맵·네이버지도가 더 정확해요.",
    en: "Map search source: OpenStreetMap Nominatim (Southeast region). Kakao Map and Naver Map are more complete for Korean buildings and shops.",
    zh: "地图搜索来源：OpenStreetMap Nominatim（东南圈范围）。韩国建筑和商家在Kakao地图·Naver地图中更准确。",
    vi: "Nguồn tìm kiếm: OpenStreetMap Nominatim (vùng Đông Nam). Kakao Map và Naver Map đầy đủ hơn cho tòa nhà và cửa hàng ở Hàn Quốc.",
  },
  searchedPlace: { ko: "검색한 장소", en: "Searched place", zh: "搜索的地点", vi: "Địa điểm đã tìm" },
  forMe: { ko: "내 상황", en: "For you", zh: "适合您", vi: "Dành cho bạn" },
  markDone: { ko: "완료 표시", en: "Mark done", zh: "标记完成", vi: "Đánh dấu xong" },

  // 로그인·회원가입
  login: { ko: "로그인", en: "Log in", zh: "登录", vi: "Đăng nhập" },
  logout: { ko: "로그아웃", en: "Log out", zh: "退出登录", vi: "Đăng xuất" },
  signup: { ko: "회원가입", en: "Sign up", zh: "注册", vi: "Đăng ký" },
  account: { ko: "내 계정", en: "My account", zh: "我的账号", vi: "Tài khoản của tôi" },
  email: { ko: "이메일", en: "Email", zh: "电子邮箱", vi: "Email" },
  password: { ko: "비밀번호", en: "Password", zh: "密码", vi: "Mật khẩu" },
  passwordConfirm: { ko: "비밀번호 확인", en: "Confirm password", zh: "确认密码", vi: "Xác nhận mật khẩu" },
  showPassword: { ko: "비밀번호 보기", en: "Show password", zh: "显示密码", vi: "Hiện mật khẩu" },
  hidePassword: { ko: "비밀번호 숨기기", en: "Hide password", zh: "隐藏密码", vi: "Ẩn mật khẩu" },
  loginDesc: {
    ko: "로그인하면 커뮤니티에 내 계정 닉네임으로 글을 쓸 수 있어요.",
    en: "Log in to post in the community under your account nickname.",
    zh: "登录后可以用账号昵称在社区发帖。",
    vi: "Đăng nhập để đăng bài trong cộng đồng bằng biệt danh tài khoản.",
  },
  signupDesc: {
    ko: "이메일만 있으면 1분 안에 가입할 수 있어요.",
    en: "All you need is an email. It takes less than a minute.",
    zh: "只需电子邮箱，一分钟即可注册。",
    vi: "Chỉ cần email, đăng ký chưa đến một phút.",
  },
  noAccount: { ko: "아직 계정이 없나요?", en: "No account yet?", zh: "还没有账号？", vi: "Chưa có tài khoản?" },
  haveAccount: { ko: "이미 계정이 있나요?", en: "Already have an account?", zh: "已有账号？", vi: "Đã có tài khoản?" },
  passwordRule: {
    ko: "8자 이상, 영문과 숫자를 함께 써 주세요.",
    en: "At least 8 characters, with letters and numbers.",
    zh: "至少8位，需同时包含字母和数字。",
    vi: "Ít nhất 8 ký tự, gồm cả chữ và số.",
  },
  nicknameRule: { ko: "2~20자, 커뮤니티에 보이는 이름이에요.", en: "2–20 characters, shown in the community.", zh: "2~20个字符，将显示在社区中。", vi: "2–20 ký tự, hiển thị trong cộng đồng." },
  loggedInAs: { ko: "로그인 계정", en: "Signed in as", zh: "当前账号", vi: "Đang đăng nhập" },
  joinedOn: { ko: "가입일", en: "Joined", zh: "注册日期", vi: "Ngày tham gia" },
  postingAs: { ko: "작성자", en: "Posting as", zh: "发帖人", vi: "Đăng với tên" },
  errInvalidEmail: { ko: "이메일 형식이 올바르지 않아요.", en: "Please enter a valid email.", zh: "电子邮箱格式不正确。", vi: "Email không hợp lệ." },
  errWeakPassword: {
    ko: "비밀번호는 8자 이상, 영문과 숫자를 함께 써야 해요.",
    en: "Password needs at least 8 characters with letters and numbers.",
    zh: "密码至少8位，并需同时包含字母和数字。",
    vi: "Mật khẩu cần ít nhất 8 ký tự, gồm cả chữ và số.",
  },
  errPasswordMismatch: { ko: "비밀번호가 서로 달라요.", en: "Passwords do not match.", zh: "两次输入的密码不一致。", vi: "Mật khẩu không khớp." },
  errInvalidNickname: { ko: "닉네임은 2~20자로 써 주세요.", en: "Nickname must be 2–20 characters.", zh: "昵称需为2~20个字符。", vi: "Biệt danh phải từ 2–20 ký tự." },
  errEmailTaken: { ko: "이미 가입된 이메일이에요.", en: "This email is already registered.", zh: "该邮箱已注册。", vi: "Email này đã được đăng ký." },
  errNicknameTaken: { ko: "이미 쓰고 있는 닉네임이에요.", en: "This nickname is already taken.", zh: "该昵称已被使用。", vi: "Biệt danh này đã có người dùng." },
  errInvalidCredentials: {
    ko: "이메일 또는 비밀번호가 맞지 않아요.",
    en: "Email or password is incorrect.",
    zh: "邮箱或密码不正确。",
    vi: "Email hoặc mật khẩu không đúng.",
  },
  errTooManyAttempts: {
    ko: "시도 횟수가 너무 많아요. 잠시 후 다시 해 주세요.",
    en: "Too many attempts. Please try again later.",
    zh: "尝试次数过多，请稍后再试。",
    vi: "Thử quá nhiều lần. Vui lòng thử lại sau.",
  },
  errAuthFailed: {
    ko: "요청을 처리하지 못했어요. 잠시 후 다시 해 주세요.",
    en: "Something went wrong. Please try again.",
    zh: "请求处理失败，请稍后再试。",
    vi: "Đã có lỗi xảy ra. Vui lòng thử lại.",
  },
} satisfies Record<string, L>;

export type DictKey = keyof typeof dict;

export function translate(lang: Lang, key: DictKey): string {
  return dict[key][lang];
}
