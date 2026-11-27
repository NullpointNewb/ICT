import { LANGS, type Lang } from "@/lib/i18n";

/**
 * 지도 검색: OpenStreetMap Nominatim으로 동남권(부산·울산·경남) 안의 건물·주소를 찾는다.
 * Nominatim 이용 정책(초당 1회 이하, 결과 캐시, 출처 표시)을 지키기 위해 서버에서만 호출한다.
 * https://operations.osmfoundation.org/policies/nominatim/
 */

const NOMINATIM = "https://nominatim.openstreetmap.org/search";
// 동남권을 감싸는 범위: 서쪽 경도, 북쪽 위도, 동쪽 경도, 남쪽 위도
const VIEWBOX = "127.55,35.95,129.65,34.55";
const USER_AGENT = "dongnam-settle-guide/0.1";

export type GeocodeResult = {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
};

type NominatimItem = {
  place_id: number;
  name?: string;
  display_name: string;
  lat: string;
  lon: string;
};

const CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const CACHE_MAX = 500;
const cache = new Map<string, { at: number; results: GeocodeResult[] }>();

// 서버 전체에서 Nominatim 요청 간격을 1.1초 이상으로 유지한다.
let nextSlot = 0;
async function waitForSlot() {
  const now = Date.now();
  const wait = Math.max(0, nextSlot - now);
  nextSlot = Math.max(now, nextSlot) + 1100;
  if (wait) await new Promise((r) => setTimeout(r, wait));
}

/** "부산대학교, 179, 구덕로, 서구, 부산광역시, 49245, 대한민국" → 뒤쪽 국가·우편번호를 정리해 짧게 */
function shortAddress(display: string) {
  return display
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s && !/^\d{5}$/.test(s) && s !== "대한민국" && s !== "South Korea" && s !== "韩国" && s !== "Hàn Quốc")
    .reverse()
    .join(" ");
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim();
  const lang: Lang = LANGS.includes(url.searchParams.get("lang") as Lang) ? (url.searchParams.get("lang") as Lang) : "ko";

  if (q.length < 2 || q.length > 100) {
    return Response.json({ error: "invalid_query" }, { status: 400 });
  }

  const key = `${lang}:${q.toLowerCase()}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.at < CACHE_TTL_MS) {
    return Response.json({ results: hit.results, cached: true });
  }

  const params = new URLSearchParams({
    q,
    format: "jsonv2",
    limit: "8",
    countrycodes: "kr",
    viewbox: VIEWBOX,
    bounded: "1",
    "accept-language": lang === "ko" ? "ko" : `${lang},ko`,
  });

  try {
    await waitForSlot();
    const res = await fetch(`${NOMINATIM}?${params}`, {
      headers: { "User-Agent": USER_AGENT, Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("[geocode] Nominatim 응답 오류", res.status);
      return Response.json({ error: "upstream_error" }, { status: 502 });
    }
    const items = (await res.json()) as NominatimItem[];
    const seen = new Set<string>();
    const results: GeocodeResult[] = [];
    for (const it of items) {
      const parts = it.display_name.split(",").map((s) => s.trim());
      const r: GeocodeResult = {
        id: `osm-${it.place_id}`,
        name: it.name?.trim() || parts[0],
        address: shortAddress(parts.slice(it.name ? 1 : 0).join(",")),
        lat: Number(it.lat),
        lng: Number(it.lon),
      };
      // 같은 이름·주소가 여러 번 나오면(역 출구, 도로 구간 등) 하나만 보여준다.
      const dedupeKey = `${r.name}|${r.address}`;
      if (seen.has(dedupeKey)) continue;
      seen.add(dedupeKey);
      results.push(r);
    }

    if (cache.size >= CACHE_MAX) cache.delete(cache.keys().next().value!);
    cache.set(key, { at: Date.now(), results });
    return Response.json({ results });
  } catch (err) {
    console.error("[geocode] 검색 실패", err);
    return Response.json({ error: "upstream_error" }, { status: 502 });
  }
}
