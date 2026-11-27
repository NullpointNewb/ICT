import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { AppProvider } from "@/lib/app-context";
import { AuthProvider } from "@/lib/auth-context";
import { ProgressProvider } from "@/lib/progress-context";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Onboarding } from "@/components/Onboarding";
import { Main } from "@/components/Main";
import { Overlays } from "@/components/Overlays";

const pretendard = localFont({
  src: "./fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  weight: "45 920",
  display: "swap",
});

const description =
  "부산·울산·경남에 새로 온 외국인과 타지역 이주민을 위한 정착 슈퍼앱 웹서비스. 체크리스트, 생활 지도, 일자리·주거, AI 상담, 커뮤니티를 한곳에서.";

export const metadata: Metadata = {
  title: {
    default: "동남권 정착 도우미 | Southeast Korea Settle Guide",
    template: "%s | 동남권 정착 도우미",
  },
  description,
  applicationName: "동남권 정착 도우미",
  appleWebApp: { capable: true, title: "정착 도우미", statusBarStyle: "default" },
  openGraph: {
    type: "website",
    siteName: "동남권 정착 도우미",
    title: "동남권 정착 도우미 | Southeast Korea Settle Guide",
    description,
    locale: "ko_KR",
    alternateLocale: ["en_US", "zh_CN", "vi_VN"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a5d6e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {/* 진행현황(내 상황 포함)이 계정별로 저장되므로 AppProvider는 로그인 정보 안쪽에 둔다. */}
        <AuthProvider>
          <ProgressProvider>
            <AppProvider>
              <Header />
              <Main>{children}</Main>
              <BottomNav />
              <Overlays />
              <Onboarding />
            </AppProvider>
          </ProgressProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
