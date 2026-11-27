import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { Bank, FirstAidKit, IdentificationCard, SquaresFour, Train } from "@phosphor-icons/react/dist/ssr";
import type { PlaceCategory } from "@/data/places";

/** 생활 지도 분류별 아이콘 (Phosphor Icons · MIT). 분류 버튼·지도 핀·장소 카드가 같은 그림을 쓴다. */
export const PLACE_GLYPH: Record<PlaceCategory | "all", PhosphorIcon> = {
  all: SquaresFour,
  immigration: IdentificationCard,
  government: Bank,
  hospital: FirstAidKit,
  transport: Train,
};
