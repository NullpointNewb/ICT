import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "행사·교육",
  description: "KIIP·TOPIK 같은 교육 프로그램과 동남권 지역 축제.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
