import type { L, PlaceRegion } from "@/lib/i18n";

/* ───────────── 긴급 전화 ───────────── */

export const EMERGENCY_NUMBERS: { number: string; name: L; desc: L }[] = [
  { number: "112", name: { ko: "경찰", en: "Police", zh: "警察", vi: "Cảnh sát" }, desc: { ko: "범죄·사고·폭행 신고", en: "Crime, accidents, assault", zh: "犯罪·事故·暴力", vi: "Tội phạm, tai nạn, bạo hành" } },
  { number: "119", name: { ko: "화재·구급", en: "Fire & ambulance", zh: "火警·急救", vi: "Cứu hỏa & cấp cứu" }, desc: { ko: "화재, 응급환자 (통역 연결 가능)", en: "Fire, medical emergency (interpreter available)", zh: "火灾、急症（可连接翻译）", vi: "Hỏa hoạn, cấp cứu (có phiên dịch)" } },
  { number: "1345", name: { ko: "외국인종합안내센터", en: "Immigration Contact Center", zh: "外国人综合咨询中心", vi: "Trung tâm thông tin người nước ngoài" }, desc: { ko: "비자·체류·생활 다국어 상담", en: "Multilingual visa, stay and life counseling", zh: "签证·滞留·生活多语种咨询", vi: "Tư vấn visa, lưu trú, đời sống đa ngôn ngữ" } },
  { number: "1330", name: { ko: "관광통역안내", en: "Korea Travel Hotline", zh: "旅游翻译咨询", vi: "Tổng đài du lịch & phiên dịch" }, desc: { ko: "24시간 통역 도움", en: "24-hour interpretation help", zh: "24小时翻译帮助", vi: "Hỗ trợ phiên dịch 24 giờ" } },
  { number: "1339", name: { ko: "질병관리청 콜센터", en: "KDCA call center", zh: "疾病管理厅呼叫中心", vi: "Tổng đài Cơ quan Kiểm soát Dịch bệnh" }, desc: { ko: "감염병 의심 증상 상담", en: "Infectious disease symptoms", zh: "传染病疑似症状咨询", vi: "Tư vấn triệu chứng bệnh truyền nhiễm" } },
  { number: "1366", name: { ko: "여성긴급전화", en: "Women's emergency line", zh: "女性紧急电话", vi: "Đường dây khẩn cấp cho phụ nữ" }, desc: { ko: "가정폭력·성폭력, 다국어 지원", en: "Domestic & sexual violence, multilingual", zh: "家庭暴力·性暴力，多语种", vi: "Bạo lực gia đình & tình dục, đa ngôn ngữ" } },
];

/* ───────────── 상황별 도움 ───────────── */

export type HelpCase = { id: string; title: L; steps: L[]; contacts: { label: L; tel?: string; url?: string }[] };

export const HELP_CASES: HelpCase[] = [
  {
    id: "wages",
    title: { ko: "월급을 못 받았어요 (임금 체불)", en: "I wasn't paid (unpaid wages)", zh: "被拖欠工资", vi: "Tôi bị nợ lương" },
    steps: [
      { ko: "근로계약서, 출퇴근 기록, 급여 명세서, 대화 메시지를 모아 두세요.", en: "Collect your contract, attendance records, payslips and messages.", zh: "收集劳动合同、出勤记录、工资单、聊天记录。", vi: "Thu thập hợp đồng, bảng chấm công, phiếu lương, tin nhắn." },
      { ko: "고용노동부 1350에 상담하거나 지방고용노동청에 진정을 넣으세요. 온라인 신고도 가능해요.", en: "Call 1350 or file a petition with the regional labor office — online is possible too.", zh: "拨打1350咨询，或向地方雇佣劳动厅提出申诉，也可在线举报。", vi: "Gọi 1350 hoặc nộp đơn khiếu nại tại sở lao động khu vực — có thể nộp trực tuyến." },
      { ko: "회사가 망해서 못 받는 경우 '대지급금' 제도로 일부를 받을 수 있어요.", en: "If the company went bankrupt, the substitute payment (대지급금) system can cover part of it.", zh: "公司倒闭无法支付时，可通过“代支付金”制度领取部分工资。", vi: "Nếu công ty phá sản, chế độ trả thay (대지급금) có thể chi trả một phần." },
    ],
    contacts: [
      { label: { ko: "고용노동부 상담 1350", en: "Labor Ministry 1350", zh: "雇佣劳动部 1350", vi: "Bộ Lao động 1350" }, tel: "1350" },
      { label: { ko: "노동포털 온라인 신고", en: "Labor portal (online report)", zh: "劳动门户在线举报", vi: "Cổng lao động (báo cáo trực tuyến)" }, url: "https://labor.moel.go.kr" },
    ],
  },
  {
    id: "injury",
    title: { ko: "일하다 다쳤어요 (산업재해)", en: "I got hurt at work", zh: "工作中受伤（工伤）", vi: "Tôi bị thương khi làm việc" },
    steps: [
      { ko: "먼저 치료를 받으세요. 병원에 '일하다 다쳤다'고 말하세요.", en: "Get treatment first, and tell the hospital you were injured at work.", zh: "先接受治疗，并告诉医院是工作中受的伤。", vi: "Đi điều trị trước, và nói với bệnh viện là bị thương khi làm việc." },
      { ko: "외국인·미등록 체류자도 산재보험 대상이에요. 회사가 거부해도 직접 신청할 수 있어요.", en: "Foreigners — even undocumented — are covered by industrial accident insurance. You can apply yourself even if the company refuses.", zh: "外国人（包括未登录滞留者）也适用工伤保险。即使公司拒绝，也可以自己申请。", vi: "Người nước ngoài — kể cả không giấy tờ — đều được bảo hiểm tai nạn lao động. Bạn có thể tự nộp đơn kể cả khi công ty từ chối." },
      { ko: "근로복지공단 1588-0075에 상담하세요.", en: "Call the Korea Workers' Compensation & Welfare Service at 1588-0075.", zh: "拨打勤劳福利公团1588-0075咨询。", vi: "Gọi Cơ quan Phúc lợi Lao động 1588-0075." },
    ],
    contacts: [{ label: { ko: "근로복지공단 1588-0075", en: "COMWEL 1588-0075", zh: "勤劳福利公团 1588-0075", vi: "COMWEL 1588-0075" }, tel: "1588-0075" }],
  },
  {
    id: "abuse",
    title: { ko: "폭행·괴롭힘·차별을 당했어요", en: "I was assaulted, harassed or discriminated against", zh: "遭受暴力·骚扰·歧视", vi: "Tôi bị bạo hành, quấy rối hoặc phân biệt đối xử" },
    steps: [
      { ko: "위험하면 바로 112에 신고하세요.", en: "If you're in danger, call 112 immediately.", zh: "有危险请立即拨打112。", vi: "Nếu gặp nguy hiểm, gọi ngay 112." },
      { ko: "사진, 녹음, 진단서 등 증거를 남기세요.", en: "Keep evidence: photos, recordings, medical certificates.", zh: "保留照片、录音、诊断书等证据。", vi: "Giữ bằng chứng: ảnh, ghi âm, giấy chẩn đoán." },
      { ko: "직장 내 괴롭힘은 1350, 차별은 국가인권위원회 1331에 상담할 수 있어요.", en: "Workplace harassment: 1350. Discrimination: National Human Rights Commission 1331.", zh: "职场欺凌可咨询1350，歧视问题可咨询国家人权委员会1331。", vi: "Quấy rối nơi làm việc: 1350. Phân biệt đối xử: Ủy ban Nhân quyền Quốc gia 1331." },
    ],
    contacts: [
      { label: { ko: "경찰 112", en: "Police 112", zh: "警察 112", vi: "Cảnh sát 112" }, tel: "112" },
      { label: { ko: "국가인권위원회 1331", en: "Human Rights Commission 1331", zh: "国家人权委员会 1331", vi: "Ủy ban Nhân quyền 1331" }, tel: "1331" },
    ],
  },
  {
    id: "housing-fraud",
    title: { ko: "보증금을 못 돌려받고 있어요", en: "My deposit isn't being returned", zh: "押金拿不回来", vi: "Tôi không lấy lại được tiền cọc" },
    steps: [
      { ko: "이사 나가기 전에 법원에 '임차권등기명령'을 신청하면 이사 가도 우선 변제권이 유지돼요.", en: "Before moving out, apply to the court for a lease registration order (임차권등기명령) to keep your priority right.", zh: "搬走前向法院申请“租赁权登记命令”，搬走后仍可保留优先受偿权。", vi: "Trước khi chuyển đi, nộp đơn lên tòa xin lệnh đăng ký quyền thuê (임차권등기명령) để giữ quyền ưu tiên." },
      { ko: "대한법률구조공단 132에서 무료 법률 상담과 소송 지원을 받을 수 있어요.", en: "Korea Legal Aid Corporation (132) offers free legal advice and help with lawsuits.", zh: "可在大韩法律救助公团132获得免费法律咨询和诉讼支援。", vi: "Tổ chức Trợ giúp Pháp lý Hàn Quốc (132) tư vấn pháp lý và hỗ trợ kiện tụng miễn phí." },
      { ko: "전세사기가 의심되면 경찰에 신고하고 각 시·도 전세피해지원센터에 문의하세요.", en: "If you suspect jeonse fraud, report it to the police and contact your city's jeonse fraud support center.", zh: "怀疑全租诈骗时，请报警并联系各市道全租受害支援中心。", vi: "Nếu nghi lừa đảo jeonse, hãy báo cảnh sát và liên hệ trung tâm hỗ trợ nạn nhân jeonse của thành phố." },
    ],
    contacts: [{ label: { ko: "대한법률구조공단 132", en: "Legal Aid 132", zh: "法律救助公团 132", vi: "Trợ giúp pháp lý 132" }, tel: "132" }],
  },
  {
    id: "visa",
    title: { ko: "비자 문제가 생겼어요", en: "I have a visa problem", zh: "遇到签证问题", vi: "Tôi gặp vấn đề về visa" },
    steps: [
      { ko: "체류 기간이 끝나기 전에 연장이나 변경을 신청해야 해요. 만료일을 꼭 확인하세요.", en: "Apply for extension or change before your stay expires. Check your expiry date.", zh: "须在滞留期满前申请延期或变更，务必确认到期日。", vi: "Phải xin gia hạn hoặc đổi visa trước khi hết hạn. Hãy kiểm tra ngày hết hạn." },
      { ko: "1345에 모국어로 상담할 수 있어요. 브로커에게 돈을 주고 서류를 맡기지 마세요.", en: "Call 1345 in your language. Don't pay brokers to handle your documents.", zh: "可用母语拨打1345咨询。不要付钱给中介代办材料。", vi: "Gọi 1345 bằng tiếng mẹ đẻ. Đừng trả tiền cho môi giới làm giấy tờ." },
    ],
    contacts: [
      { label: { ko: "외국인종합안내센터 1345", en: "Immigration Contact Center 1345", zh: "外国人综合咨询中心 1345", vi: "Trung tâm thông tin 1345" }, tel: "1345" },
      { label: { ko: "하이코리아", en: "HiKorea", zh: "HiKorea", vi: "HiKorea" }, url: "https://www.hikorea.go.kr" },
    ],
  },
];

/* ───────────── 행사·교육 ───────────── */

export type Festival = { region: PlaceRegion; name: L; when: L; desc: L };

export const FESTIVALS: Festival[] = [
  { region: "busan", name: { ko: "부산국제영화제", en: "Busan International Film Festival", zh: "釜山国际电影节", vi: "Liên hoan phim quốc tế Busan" }, when: { ko: "매년 가을(10월 무렵)", en: "Every autumn (around October)", zh: "每年秋季（约10月）", vi: "Mùa thu hằng năm (khoảng tháng 10)" }, desc: { ko: "아시아 최대 영화제 중 하나. 해운대·센텀시티 일대", en: "One of Asia's largest film festivals, around Haeundae and Centum City", zh: "亚洲最大电影节之一，在海云台·Centum City一带", vi: "Một trong những LHP lớn nhất châu Á, khu Haeundae và Centum City" } },
  { region: "busan", name: { ko: "부산불꽃축제", en: "Busan Fireworks Festival", zh: "釜山烟花节", vi: "Lễ hội pháo hoa Busan" }, when: { ko: "매년 가을", en: "Every autumn", zh: "每年秋季", vi: "Mùa thu hằng năm" }, desc: { ko: "광안대교를 배경으로 한 대규모 불꽃놀이", en: "Large fireworks show over Gwangan Bridge", zh: "以广安大桥为背景的大型烟花表演", vi: "Màn pháo hoa lớn trên cầu Gwangan" } },
  { region: "ulsan", name: { ko: "울산고래축제", en: "Ulsan Whale Festival", zh: "蔚山鲸鱼节", vi: "Lễ hội cá voi Ulsan" }, when: { ko: "매년 (주로 봄~여름)", en: "Yearly (usually spring–summer)", zh: "每年（多在春夏）", vi: "Hằng năm (thường xuân–hè)" }, desc: { ko: "장생포 고래문화특구 일대에서 열리는 지역 축제", en: "Local festival around the Jangsaengpo whale culture zone", zh: "在长生浦鲸鱼文化特区一带举办", vi: "Lễ hội tại khu văn hóa cá voi Jangsaengpo" } },
  { region: "gyeongnam", name: { ko: "진해군항제", en: "Jinhae Gunhangje (Cherry Blossom Festival)", zh: "镇海军港节（樱花节）", vi: "Lễ hội hoa anh đào Jinhae" }, when: { ko: "매년 봄(벚꽃 시기)", en: "Every spring (cherry blossom season)", zh: "每年春季（樱花季）", vi: "Mùa xuân hằng năm (mùa hoa anh đào)" }, desc: { ko: "창원 진해구의 한국 대표 벚꽃 축제", en: "Korea's best-known cherry blossom festival in Jinhae, Changwon", zh: "昌原镇海区的韩国代表性樱花节", vi: "Lễ hội hoa anh đào nổi tiếng nhất Hàn Quốc tại Jinhae, Changwon" } },
  { region: "gyeongnam", name: { ko: "진주남강유등축제", en: "Jinju Namgang Lantern Festival", zh: "晋州南江流灯节", vi: "Lễ hội đèn lồng sông Namgang Jinju" }, when: { ko: "매년 가을(10월 무렵)", en: "Every autumn (around October)", zh: "每年秋季（约10月）", vi: "Mùa thu hằng năm (khoảng tháng 10)" }, desc: { ko: "남강 위에 수많은 등이 떠 있는 야간 축제", en: "Night festival with lanterns floating on the Namgang River", zh: "南江上漂满花灯的夜间庆典", vi: "Lễ hội đêm với đèn lồng trôi trên sông Namgang" } },
];

export type Program = { name: L; desc: L; who: L; url?: string; tel?: string };

export const PROGRAMS: Program[] = [
  {
    name: { ko: "사회통합프로그램 (KIIP)", en: "Korea Immigration & Integration Program (KIIP)", zh: "社会统合项目（KIIP）", vi: "Chương trình hội nhập xã hội (KIIP)" },
    desc: { ko: "한국어와 한국 사회 이해 교육. 비자·영주·귀화에 도움", en: "Korean language and society. Helps with visas, PR and naturalization", zh: "韩语与韩国社会教育，有助于签证·永住·归化", vi: "Tiếng Hàn và xã hội Hàn Quốc. Hỗ trợ visa, thường trú, nhập tịch" },
    who: { ko: "외국인 전체", en: "All foreign residents", zh: "所有外国人", vi: "Mọi người nước ngoài" },
    url: "https://www.socinet.go.kr",
  },
  {
    name: { ko: "가족센터 한국어·통번역", en: "Family Center Korean classes & interpretation", zh: "家庭中心韩语·翻译", vi: "Lớp tiếng Hàn & phiên dịch tại Trung tâm Gia đình" },
    desc: { ko: "시·군·구별 가족센터의 무료 한국어 교실, 방문 교육, 자녀 지원", en: "Free Korean classes, home visits and child support at local Family Centers", zh: "各市郡区家庭中心免费韩语课、上门教育、子女支援", vi: "Lớp tiếng Hàn miễn phí, giáo dục tại nhà, hỗ trợ con cái tại Trung tâm Gia đình" },
    who: { ko: "결혼이민자·다문화가족", en: "Marriage immigrants & multicultural families", zh: "婚姻移民·多文化家庭", vi: "Di dân kết hôn & gia đình đa văn hóa" },
    url: "https://www.liveinkorea.kr",
    tel: "1577-1366",
  },
  {
    name: { ko: "외국인근로자지원센터 주말 교실", en: "Migrant worker center weekend classes", zh: "外国劳动者支援中心周末课程", vi: "Lớp cuối tuần tại trung tâm hỗ trợ lao động" },
    desc: { ko: "일요일 한국어·컴퓨터·운전면허 교실, 노동 상담 (센터별로 다름)", en: "Sunday Korean, computer and driving classes, labor counseling (varies by center)", zh: "周日韩语·电脑·驾照课，劳动咨询（各中心不同）", vi: "Lớp tiếng Hàn, máy tính, bằng lái vào Chủ nhật, tư vấn lao động (tùy trung tâm)" },
    who: { ko: "외국인 근로자", en: "Foreign workers", zh: "外国劳动者", vi: "Lao động nước ngoài" },
  },
  {
    name: { ko: "TOPIK 한국어능력시험", en: "TOPIK (Test of Proficiency in Korean)", zh: "TOPIK韩国语能力考试", vi: "TOPIK (kỳ thi năng lực tiếng Hàn)" },
    desc: { ko: "비자·취업·진학에 쓰이는 공인 한국어 시험. 부산·울산·창원 등에 시험장", en: "Official Korean test for visas, jobs and admissions. Test centers in Busan, Ulsan, Changwon and more", zh: "用于签证·就业·升学的官方韩语考试，釜山·蔚山·昌原等地设考点", vi: "Kỳ thi tiếng Hàn chính thức cho visa, việc làm, du học. Có điểm thi ở Busan, Ulsan, Changwon..." },
    who: { ko: "유학생·구직자", en: "Students & job seekers", zh: "留学生·求职者", vi: "Du học sinh & người tìm việc" },
    url: "https://www.topik.go.kr",
  },
  {
    name: { ko: "내일배움카드 직업훈련", en: "Naeil Baeum Card job training", zh: "明日学习卡职业培训", vi: "Đào tạo nghề với thẻ Naeil Baeum" },
    desc: { ko: "훈련비를 지원받아 자격증·기술을 배울 수 있어요 (자격 요건 확인)", en: "Get training costs covered to learn skills and certificates (check eligibility)", zh: "可获培训费补助学习资格证·技术（请确认资格条件）", vi: "Được hỗ trợ học phí để học kỹ năng và chứng chỉ (kiểm tra điều kiện)" },
    who: { ko: "구직자·이직 희망자", en: "Job seekers & career changers", zh: "求职者·想转行者", vi: "Người tìm việc & muốn đổi nghề" },
    url: "https://www.work24.go.kr",
  },
];
