import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AI 상담",
  description: "비자, 집 구하기, 병원, 교통 등 정착 질문을 한국어·영어·중국어·베트남어로 AI에게 물어보세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
