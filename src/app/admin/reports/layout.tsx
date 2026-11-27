import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "신고 메시지함",
  description: "관리자 전용 커뮤니티 신고 메시지함.",
  robots: { index: false, follow: false },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
