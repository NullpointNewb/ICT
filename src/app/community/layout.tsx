import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "커뮤니티",
  description: "먼저 정착한 선배와 새로 온 사람이 묻고 답하는 질문·정보·멘토링·모임 게시판.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
