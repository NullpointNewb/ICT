"use client";

import { HomeFeed } from "@/components/home/HomeFeed";
import { HomeHero } from "@/components/home/HomeHero";
import { BannerCarousel, EmergencyCard, MyServicesCard, NoticeTicker, ProgressCard } from "@/components/home/HomeSections";
import { StampTeaser } from "@/components/home/StampTeaser";

/**
 * 슈퍼앱 홈.
 * 브랜드 영역(큰 바로가기) → 내 서비스 그리드 → 알림 띠 → 배너 → 스탬프 투어 → 진행률·긴급 → 추천 피드
 * PC에서는 오른쪽에 진행률·긴급 전화를 고정한다.
 */
export default function HomePage() {
  return (
    <div>
      <HomeHero />
      <div className="lg:mt-6 grid gap-4 lg:gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
        <div className="space-y-4 min-w-0">
          <MyServicesCard />
          <NoticeTicker />
          <BannerCarousel />
          <StampTeaser />
          <div className="lg:hidden space-y-4">
            <ProgressCard />
            <EmergencyCard />
          </div>
          <div className="pt-2">
            <HomeFeed />
          </div>
        </div>
        <aside className="hidden lg:block lg:sticky lg:top-32 space-y-4">
          <ProgressCard />
          <EmergencyCard />
        </aside>
      </div>
    </div>
  );
}
