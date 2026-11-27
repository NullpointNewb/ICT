import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "회원가입",
  description: "이메일로 1분 안에 동남권 정착 도우미 계정을 만드세요.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
