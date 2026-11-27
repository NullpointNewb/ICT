/**
 * 생활 지도 장소의 건물 외관 사진.
 * 모두 Wikimedia Commons의 자유 라이선스 사진을 800px로 줄여 public/photos/places 에 둔다.
 * 공개 사진이 없는 곳(출입국 관서 등)은 사진 대신 카카오맵 거리뷰로 건물을 보게 한다.
 */
export type PlacePhoto = { src: string; author: string; license: string; url: string };

const commons = (id: string, file: string, author: string, license: string): [string, PlacePhoto] => [
  id,
  { src: `/photos/places/${id}.jpg`, author, license, url: `https://commons.wikimedia.org/wiki/File:${file}` },
];

export const PLACE_PHOTOS: Record<string, PlacePhoto> = Object.fromEntries([
  commons("busan-cityhall", "Busan_City_Hall.jpg", "Rémi Cormier", "CC BY-SA 3.0"),
  commons("busan-pnuh", "Pusan_National_University_Hospital.JPG", "Abasaa", "Public domain"),
  commons("gimhae-airport", "Gimhae_International_Airport.jpg", "螺钉", "CC BY-SA 3.0"),
  commons("busan-seomyeon", "Seomyeon_station_platform_20180304_164039.jpg", "Dongchan0417", "CC BY-SA 3.0"),
  commons("ulsan-cityhall", "Ulsan_New_City_Hall.jpg", "책읽는달팽", "CC BY-SA 4.0"),
  commons("ulsan-station", "Ulsan_Station_20221125_002.jpg", "Mobius6", "CC BY-SA 4.0"),
  commons("ulsan-taehwagang", "Taehwagang_Station.jpg", "Minseong Kim", "CC BY-SA 4.0"),
  commons("gyeongnam-office", "Gyeongsangnam_Province_office.JPG", "hyolee2", "CC BY-SA 3.0"),
  commons("gimhae-cityhall", "Gimhae_city_hall_20180402_101304.jpg", "LERK", "CC BY-SA 4.0"),
  commons("gnuh-jinju", "20191208_113018Gyeongsang_university_hospital.jpg", "Asfreeas", "CC BY-SA 4.0"),
  commons("changwon-station", "Korail0changwonjungang.jpg", "Sz1161", "GFDL"),
]);

/** 카카오맵 거리뷰 (공식 URL 형식: map.kakao.com/link/roadview/위도,경도) */
export const roadviewUrl = (lat: number, lng: number) => `https://map.kakao.com/link/roadview/${lat},${lng}`;
