import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "스탬프 투어",
  description: "부산·울산·경남의 바다 명소를 돌며 스탬프를 모으는 동남권 바다 스탬프 투어.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
