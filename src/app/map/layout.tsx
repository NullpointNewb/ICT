import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "생활 지도",
  description: "부산·울산·경남의 출입국 관서, 관공서, 큰 병원, 교통 거점을 지도에서 찾고 카카오맵·네이버지도로 길찾기.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
