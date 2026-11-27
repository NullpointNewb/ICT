import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "일자리·주거",
  description: "공식 구인 사이트, 비자별 주의사항, 전세사기 예방 집 계약 체크리스트.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
