import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "내 정보",
  description: "언어·지역·나의 상황 설정과 정착 진행 현황.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
