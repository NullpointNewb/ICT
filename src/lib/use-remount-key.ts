"use client";

import { useLayoutEffect, useState } from "react";

/**
 * 화면에서 숨겨질 때마다 바뀌는 값. Leaflet 지도(MapContainer)의 key 로 쓴다.
 *
 * cacheComponents 를 켜면 Next.js 가 다른 페이지로 갔다가 돌아올 때 이전 페이지를
 * <Activity> 로 숨겨 두었다가 다시 보여준다. 숨길 때 Effect 정리 함수가 실행되어
 * Leaflet 지도는 map.remove() 로 지워지지만 react-leaflet 의 MapContainer 는 지워진
 * 지도를 계속 들고 있어서, 다시 보일 때 "appendChild of undefined",
 * "Map container is being reused" 오류가 난다.
 * key 를 바꿔 두면 다시 보일 때 지도를 새로 만든다.
 */
export function useRemountKey() {
  const [key, setKey] = useState(0);
  useLayoutEffect(() => () => setKey((k) => k + 1), []);
  return key;
}
