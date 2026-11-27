import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "전체 서비스",
  description: "동남권 정착 도우미의 모든 서비스를 한곳에서. 자주 쓰는 서비스는 내 서비스에 담아 두세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
