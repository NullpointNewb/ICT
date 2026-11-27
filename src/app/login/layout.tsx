import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "로그인",
  description: "동남권 정착 도우미 계정으로 로그인하고 체크리스트·AI 상담 기록을 계정에 저장하세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
