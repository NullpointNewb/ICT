import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "정착 체크리스트",
  description: "외국인등록, 전입신고, 은행, 건강보험까지 내 상황에 맞는 정착 절차를 순서대로 확인하세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
