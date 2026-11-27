import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "생활 가이드",
  description: "병원·약국, 쓰레기 분리배출, 생활 한국어와 경상도 사투리.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
