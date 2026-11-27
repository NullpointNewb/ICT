import type { MetadataRoute } from "next";

/** 웹앱 설치(홈 화면에 추가)용 정보. 바로가기는 앱 아이콘을 길게 누르면 나온다. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "동남권 정착 도우미 | Southeast Korea Settle Guide",
    short_name: "정착 도우미",
    description: "부산·울산·경남 정착 슈퍼앱: 체크리스트, 생활 지도, 일자리·주거, AI 상담, 커뮤니티",
    lang: "ko",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f4f7f9",
    theme_color: "#0a5d6e",
    categories: ["lifestyle", "education", "utilities"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "정착 체크리스트 · Checklist", short_name: "체크리스트", url: "/checklist" },
      { name: "생활 지도 · Map", short_name: "생활 지도", url: "/map" },
      { name: "AI 상담 · AI Help", short_name: "AI 상담", url: "/chat" },
      { name: "긴급·법률 · Emergency", short_name: "긴급", url: "/help" },
    ],
  };
}
