# 동남권 정착 도우미 (Southeast Korea Settle Guide)

부산·울산·경남에 새로 온 외국인(유학생, 근로자, 결혼·가족 이민자)과 타지역에서 이사 온 내국인의 정착을 돕는 반응형 웹 서비스입니다. PC와 모바일에서 모두 쓸 수 있고, 한국어·영어·중국어·베트남어를 지원합니다.

## 기능

| 메뉴 | 경로 | 내용 |
|---|---|---|
| 홈 | `/` | 내 상황 선택, 정착 진행률, 다음 할 일 |
| 정착 체크리스트 | `/checklist` | 상황별 행정 절차(외국인등록, 전입신고, 은행, 건강보험 등). 진행 상황은 브라우저에 저장 |
| 생활 지도 | `/map` | 출입국·관공서·병원·교통 거점 지도, 건물·주소 검색(`/api/geocode`), 카카오맵·네이버지도·구글맵 연결, 출처 표시 |
| 일자리·주거 | `/jobs-housing` | 공식 구인 사이트, 비자별 주의사항, 집 계약 체크리스트(전세사기 예방) |
| AI 상담 | `/chat` | Claude 기반 다국어 상담 챗봇 (`/api/chat`) |
| 커뮤니티 | `/community` | 질문·정보·멘토링·모임 게시판과 댓글 (`/api/posts`) |
| 생활 가이드 | `/guide` | 지역별 교통, 쓰레기 분리배출, 생활 한국어, 경상도 사투리 |
| 행사·교육 | `/events` | KIIP·TOPIK 같은 교육 프로그램과 지역 축제 |
| 긴급·법률 | `/help` | 긴급 전화, 임금 체불·산재·폭행·보증금·비자 문제 대처법 |
| 로그인·회원가입 | `/login`, `/signup` | 이메일 계정 (`/api/auth/*`). 로그인하면 커뮤니티 글·댓글이 계정 닉네임으로 저장됨. 비로그인도 기존처럼 이용 가능 |

상단의 **언어 버튼**(🌐)과 **지역 버튼**(📍)에서 고른 설정은 모든 페이지에 적용됩니다. 모든 팝업은 X·닫기 버튼, 배경 클릭, Esc 키로 닫을 수 있습니다.

## 기술 스택

- Next.js 16 (App Router) + TypeScript + Tailwind CSS 4
- Leaflet / react-leaflet (OpenStreetMap 타일, API 키 불필요)
- Anthropic TypeScript SDK (`claude-opus-5-5`, 스트리밍 응답)

## 실행 방법

```bash
npm install
cp .env.example .env.local   # ANTHROPIC_API_KEY 입력
npm run dev                  # http://localhost:3000
```

배포용 빌드:

```bash
npm run build
npm run start
```

`ANTHROPIC_API_KEY`가 없어도 AI 상담을 뺀 나머지 기능은 모두 동작합니다. 이때 AI 상담 화면에는 오류 안내가 나옵니다.

## 구조

```
src/
  app/            페이지와 API 라우트 (api/chat, api/posts)
  components/     헤더, 하단 탭, 지도, 공통 UI
  data/           체크리스트·장소·생활정보·지원기관 데이터 (4개 언어)
  lib/            다국어(i18n), 전역 설정, localStorage 저장소, 커뮤니티 저장소
```

- 화면 문구는 `src/lib/i18n.ts`, 콘텐츠는 `src/data/*.ts`에 있습니다. 언어를 추가하려면 `LANGS`에 코드를 넣고 각 문자열에 번역을 채우면 됩니다(TypeScript가 빠진 번역을 알려 줍니다).

## 운영 전에 확인할 것

- **지도 데이터 출처** (`src/data/places.ts`, 2026-11-27 확인)
  - 출입국 관서 주소·관할·전화: [법무부 출입국·외국인정책본부 기관 안내](https://www.immigration.go.kr/immigration/2058/subview.do)
  - 좌표: OpenStreetMap Nominatim 검색. 시설이 등록된 곳은 `precision: "poi"`, 주소의 도로 위치만 잡힌 곳은 `"street"`(지도에 점선 테두리로 표시)
  - 지도 화면: © OpenStreetMap 기여자 (ODbL)
  - 카카오맵·네이버지도·구글맵 버튼은 각 서비스의 공식 URL 형식으로 장소를 검색하는 링크입니다.
  - 주소를 확인하지 못한 부산글로벌센터·김해 외국인근로자지원센터·울산 외국인주민지원센터는 지도에서 뺐습니다.
- **나머지 데이터 검증**: 체크리스트 기한, 전화번호, 제도 내용(기한·자격)은 공개 전에 공식 출처로 다시 확인하세요.
- **커뮤니티 저장소**: 지금은 `data/community.json` 파일에 저장하는 MVP 방식이라 서버 한 대에서만 쓸 수 있습니다. Vercel 같은 서버리스 환경에 배포하려면 DB(PostgreSQL, Supabase 등)로 바꿔야 합니다. 신고·삭제 같은 관리 기능과 도배 방지도 필요합니다.
- **회원 인증** (`src/lib/auth.ts`)
  - 이메일·닉네임은 AES-256-GCM으로 암호화해 저장하고, 중복 확인·로그인은 HMAC 블라인드 인덱스로 합니다. 키는 `AUTH_SECRET` 환경변수(운영 필수, `.env.example` 참고)에서 만들며, 개발 중에 없으면 `data/auth-secret.key`를 자동 생성합니다. **키를 바꾸거나 잃어버리면 기존 계정을 읽을 수 없으니** 따로 안전하게 보관하세요.
  - 비밀번호는 scrypt(사용자별 salt)로 해시해 저장하고, 세션은 HttpOnly·SameSite=Lax 쿠키(운영 환경에서는 Secure)로 관리합니다. 서버에는 세션 토큰의 해시만 저장합니다.
  - 계정·세션도 `data/users.json`, `data/sessions.json` 파일에 저장하는 MVP 방식이라, 커뮤니티와 마찬가지로 운영 전에 DB로 옮겨야 합니다.
  - 로그인 시도 제한은 서버 메모리에 기록하므로 서버를 다시 시작하면 초기화됩니다. 프록시 뒤에 배포할 때는 `X-Forwarded-For`를 프록시가 덮어쓰도록 설정하세요.
  - 아직 없는 기능: 비밀번호 찾기(이메일 발송), 이메일 인증, 회원 탈퇴, 비밀번호 변경.
- **AI 상담 비용·남용 방지**: `/api/chat`에는 요청 속도 제한이 없습니다. 공개 배포 전에 IP별 요청 제한을 추가하세요.
