import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "교통",
  description: "부산·울산·경남 지역별 버스·지하철·교통카드 안내와 교통 꿀팁.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
