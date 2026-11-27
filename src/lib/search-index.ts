import { CHECKLIST } from "@/data/checklist";
import { PLACES, PLACE_CATEGORIES } from "@/data/places";
import { FESTIVALS, HELP_CASES, PROGRAMS } from "@/data/support";
import { LANGS, REGION_LABELS, type DictKey, type L } from "./i18n";
import { SERVICES, SERVICE_CATEGORIES, type Service } from "./services";

/**
 * 통합 검색용 색인.
 * 화면 언어와 상관없이 4개 언어 문구를 모두 뒤져서, 한국어로 쳐도 영어로 쳐도 찾을 수 있게 한다.
 */
export type SearchGroup = "services" | "tasks" | "places" | "help" | "learn";

export const GROUP_LABEL: Record<SearchGroup, DictKey> = {
  services: "tabServices",
  tasks: "tabChecklist",
  places: "resultPlaces",
  help: "resultHelp",
  learn: "navEvents",
};

export type SearchEntry = {
  id: string;
  group: SearchGroup;
  title: L;
  sub?: L;
  href: string;
  service?: Service;
  /** 검색 대상 문자열 (정규화됨). 제목에서 찾으면 더 위에 보여준다. */
  titleHay: string;
  bodyHay: string;
};

/** 대소문자·띄어쓰기·베트남어 성조 표시를 무시하고 비교한다. */
export function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, "");
}

const all = (l: L) => LANGS.map((lang) => l[lang]).join("|");

function entry(e: Omit<SearchEntry, "titleHay" | "bodyHay">, extra: string[] = []): SearchEntry {
  return {
    ...e,
    titleHay: normalize(all(e.title)),
    bodyHay: normalize([e.sub ? all(e.sub) : "", ...extra].join("|")),
  };
}

const categoryLabel = Object.fromEntries(SERVICE_CATEGORIES.map((c) => [c.id, c.label]));
const placeCategory = Object.fromEntries(PLACE_CATEGORIES.map((c) => [c.id, c.label]));

export const SEARCH_INDEX: SearchEntry[] = [
  ...SERVICES.map((s) => entry({ id: `svc-${s.id}`, group: "services", title: s.label, sub: categoryLabel[s.category], href: s.href, service: s })),
  ...CHECKLIST.map((c) =>
    entry({ id: `task-${c.id}`, group: "tasks", title: c.title, sub: c.deadline, href: `/checklist#${c.id}` }, [all(c.desc)]),
  ),
  ...PLACES.map((p) =>
    entry(
      {
        id: `place-${p.id}`,
        group: "places",
        title: p.name,
        sub: { ko: `${placeCategory[p.category].ko} · ${p.area.ko}`, en: `${placeCategory[p.category].en} · ${p.area.en}`, zh: `${placeCategory[p.category].zh} · ${p.area.zh}`, vi: `${placeCategory[p.category].vi} · ${p.area.vi}` },
        href: `/map#place=${p.id}`,
      },
      [p.query, p.address ?? "", all(REGION_LABELS[p.region])],
    ),
  ),
  ...HELP_CASES.map((h) => entry({ id: `help-${h.id}`, group: "help", title: h.title, href: `/help#${h.id}` }, h.steps.map(all))),
  ...PROGRAMS.map((p, i) => entry({ id: `program-${i}`, group: "learn", title: p.name, sub: p.who, href: "/events#programs" }, [all(p.desc)])),
  ...FESTIVALS.map((f, i) =>
    entry({ id: `festival-${i}`, group: "learn", title: f.name, sub: f.when, href: "/events#festivals" }, [all(f.desc), all(REGION_LABELS[f.region])]),
  ),
];

export function search(query: string, limitPerGroup = 5) {
  const q = normalize(query);
  if (!q) return [];
  const scored = SEARCH_INDEX.map((e) => ({ e, score: e.titleHay.includes(q) ? 2 : e.bodyHay.includes(q) ? 1 : 0 })).filter(
    (x) => x.score > 0,
  );
  const groups = new Map<SearchGroup, SearchEntry[]>();
  for (const { e } of scored.sort((a, b) => b.score - a.score)) {
    const list = groups.get(e.group) ?? [];
    if (list.length < limitPerGroup) list.push(e);
    groups.set(e.group, list);
  }
  const order: SearchGroup[] = ["services", "tasks", "help", "places", "learn"];
  return order.filter((g) => groups.has(g)).map((g) => ({ group: g, items: groups.get(g)! }));
}

