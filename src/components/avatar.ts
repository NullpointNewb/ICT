import type { UserType } from "@/lib/i18n";

/** '나' 화면과 PC 상단 프로필 버튼에 쓰는 상황별 아바타 */
export const AVATAR: Record<UserType, string> = {
  student: "🎓",
  worker: "👷",
  immigrant: "👨‍👩‍👧",
  domestic: "🏡",
};
