import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "긴급·법률",
  description: "긴급 전화와 임금 체불·산재·폭행·보증금·비자 문제 대처법.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
