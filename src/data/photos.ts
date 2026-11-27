import type { L, PlaceRegion } from "@/lib/i18n";

/**
 * 홈 사진. 모두 위키미디어 공용(Wikimedia Commons)의 자유 라이선스 사진이며
 * 라이선스 조건에 따라 홈 하단 '사진 출처'에 작가·라이선스를 밝힌다.
 */
export type PhotoCredit = { artist: string; license: string; licenseUrl?: string; page: string };

export type Photo = {
  id: string;
  src: string;
  name: L;
  region: PlaceRegion;
  /** 스탬프 투어 장소와 이어지면 그 id */
  stampId?: string;
  /** 스탬프 장소가 아니면 지도 앱 검색어 */
  query?: string;
  credit: PhotoCredit;
};

const LICENSE_URL: Record<string, string> = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
  CC0: "https://creativecommons.org/publicdomain/zero/1.0/",
};

const credit = (artist: string, license: string, page: string): PhotoCredit => ({
  artist,
  license,
  licenseUrl: LICENSE_URL[license],
  page,
});

const HAEUNDAE_HERO: Photo = {
  id: "hero-haeundae",
  src: "/photos/hero-haeundae.jpg",
  name: { ko: "부산 해운대", en: "Haeundae, Busan", zh: "釜山海云台", vi: "Haeundae, Busan" },
  region: "busan",
  query: "해운대해수욕장",
  credit: credit("Masterhatch", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Haeundae_District_and_Beach.jpg"),
};

const HAEGEUMGANG: Photo = {
  id: "hero-haegeumgang",
  src: "/photos/hero-haegeumgang.jpg",
  name: { ko: "거제 해금강", en: "Haegeumgang, Geoje", zh: "巨济海金刚", vi: "Haegeumgang, Geoje" },
  region: "gyeongnam",
  stampId: "windy-hill",
  credit: credit(
    "Korea.net / KOCIS (Jeon Han)",
    "CC BY-SA 2.0",
    "https://commons.wikimedia.org/wiki/File:KOCIS_Korea_Haegeumgang_05_(10011598385).jpg",
  ),
};

const OEDO: Photo = {
  id: "hero-oedo",
  src: "/photos/hero-oedo.jpg",
  name: { ko: "거제 외도", en: "Oedo Island, Geoje", zh: "巨济外岛", vi: "Đảo Oedo, Geoje" },
  region: "gyeongnam",
  query: "외도 보타니아",
  credit: { artist: "Paul Evans (Wikivoyage)", license: "Public domain", page: "https://commons.wikimedia.org/wiki/File:Geoje_Oedo.JPG" },
};

/** 홈 상단 브랜드 영역 배경 (천천히 바뀐다) */
export const HERO_PHOTOS: Photo[] = [HAEUNDAE_HERO, HAEGEUMGANG, OEDO];

/** 홈 '지역 명소' 사진 */
export const GALLERY_PHOTOS: Photo[] = [
  {
    id: "haeundae",
    src: "/photos/haeundae.jpg",
    name: { ko: "해운대 해수욕장", en: "Haeundae Beach", zh: "海云台海水浴场", vi: "Bãi biển Haeundae" },
    region: "busan",
    query: "해운대해수욕장",
    credit: credit("StephNurnberg", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Haeundae_Beach_in_Busan.jpg"),
  },
  {
    id: "huinnyeoul",
    src: "/photos/huinnyeoul.jpg",
    name: { ko: "영도 흰여울문화마을", en: "Huinnyeoul Village", zh: "白浅滩文化村", vi: "Làng Huinnyeoul" },
    region: "busan",
    stampId: "huinnyeoul",
    credit: credit("Appleysj", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:%ED%9D%B0%EC%97%AC%EC%9A%B8%EB%A7%88%EC%9D%84.jpg"),
  },
  {
    id: "yonggungsa",
    src: "/photos/yonggungsa.jpg",
    name: { ko: "기장 해동용궁사", en: "Haedong Yonggungsa", zh: "海东龙宫寺", vi: "Chùa Haedong Yonggungsa" },
    region: "busan",
    stampId: "yonggungsa",
    credit: credit("Londenp", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Haedong_Yonggungsa_Temple_view_on_sea.JPG"),
  },
  {
    id: "daewangam",
    src: "/photos/daewangam.jpg",
    name: { ko: "울산 대왕암공원", en: "Daewangam Park", zh: "大王岩公园", vi: "Công viên Daewangam" },
    region: "ulsan",
    stampId: "daewangam",
    credit: credit("Shinfull", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Daewangam_Park.jpg"),
  },
  {
    id: "ganjeolgot",
    src: "/photos/ganjeolgot.jpg",
    name: { ko: "울주 간절곶", en: "Ganjeolgot Cape", zh: "艮绝串", vi: "Mũi Ganjeolgot" },
    region: "ulsan",
    stampId: "ganjeolgot",
    credit: credit("Choi2451", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Ganjeolgot,_Ulsan_on_August_16th,_2018.jpg"),
  },
  {
    id: "haegeumgang",
    src: "/photos/hero-haegeumgang.jpg",
    name: HAEGEUMGANG.name,
    region: "gyeongnam",
    stampId: "windy-hill",
    credit: HAEGEUMGANG.credit,
  },
  {
    id: "dongpirang",
    src: "/photos/dongpirang.jpg",
    name: { ko: "통영 동피랑 벽화마을", en: "Dongpirang Mural Village", zh: "东皮朗壁画村", vi: "Làng bích họa Dongpirang" },
    region: "gyeongnam",
    stampId: "dongpirang",
    credit: credit("Junho Jung (Flickr)", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Korea-Tongyeong-Dongpirang_Village-10.jpg"),
  },
  {
    id: "daraengi",
    src: "/photos/daraengi.jpg",
    name: { ko: "남해 다랭이마을", en: "Daraengi Village", zh: "南海梯田村", vi: "Làng Daraengi" },
    region: "gyeongnam",
    stampId: "daraengi",
    credit: credit("Choi2451", "CC0", "https://commons.wikimedia.org/wiki/File:Gacheon_Daraengi_Village,_Namhae_on_September_1st,_2019.jpg"),
  },
];

/** 출처 목록 (같은 사진은 한 번만) */
export const PHOTO_CREDITS: { name: L; credit: PhotoCredit }[] = [...HERO_PHOTOS, ...GALLERY_PHOTOS]
  .filter((p, i, all) => all.findIndex((q) => q.src === p.src) === i)
  .map((p) => ({ name: p.name, credit: p.credit }));
