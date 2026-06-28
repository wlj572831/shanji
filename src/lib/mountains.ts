import mountainsJson from "../data/mountains.json";
import { expandedMountains } from "../data/expandedMountains";
import type { Mountain, MountainFilters } from "../types/mountain";

const mountainEnhancements: Record<string, Pick<Mountain, "county" | "martialArts">> = {
  huashan: { county: "华阴市", martialArts: { sects: ["华山派"], nature: "文学意象", lore: ["华山派是武侠文学中的经典门派", "与现实华山道教文化并非同一概念"], note: "武侠文学中的代表性门派设定。" } },
  emeishan: { county: "峨眉山市", martialArts: { sects: ["峨眉派"], nature: "传统与文学交织", lore: ["峨眉武术具有现实传承", "峨眉派形象也由武侠文学广泛传播"], note: "兼具传统峨眉武术与武侠文学意象。" } },
  wudangshan: { county: "丹江口市", martialArts: { sects: ["武当派"], nature: "传统与文学交织", lore: ["武当武术具有现实传承", "张三丰开派等细节在文学叙事中有多种版本"], note: "兼具武当武术传统与武侠文学意象。" } },
  taishan: { county: "泰山区", martialArts: undefined },
  huangshan: { county: "黄山区", martialArts: undefined },
  wutaishan: { county: "五台县", martialArts: undefined },
  lushan: { county: "庐山市", martialArts: undefined },
  yulongxueshan: { county: "玉龙纳西族自治县", martialArts: undefined },
  siguniangshan: { county: "小金县", martialArts: undefined },
  changbaishan: { county: "安图县", martialArts: undefined },
  xiangshan: { county: "海淀区", martialArts: undefined },
};

const originalMountains = (mountainsJson as Mountain[]).map((mountain) => {
  const enhancement = mountainEnhancements[mountain.id];
  if (!enhancement) return mountain;
  return {
    ...mountain,
    ...enhancement,
    type: enhancement.martialArts ? [...mountain.type, "武侠名山"] : mountain.type,
  };
});

export const mountains = [...originalMountains, ...expandedMountains];

export const difficultyWeight: Record<Mountain["difficulty"], number> = {
  "轻松": 1,
  "中等": 2,
  "困难": 3,
};

export const defaultFilters: MountainFilters = {
  query: "",
  province: "",
  type: "",
  difficulty: "",
  altitudeRange: "",
  distanceRange: "",
  beginnerOnly: false,
  hasPoems: false,
  hasFigures: false,
};

export const provinces = Array.from(new Set(mountains.map((mountain) => mountain.province)));
export const mountainTypes = Array.from(new Set(mountains.flatMap((mountain) => mountain.type))).sort();
export const difficulties = ["轻松", "中等", "困难"] as const;

export function findMountain(id: string | undefined) {
  return mountains.find((mountain) => mountain.id === id);
}

export function culturalScore(mountain: Mountain) {
  return (
    mountain.culture.stories.length * 2 +
    mountain.culture.poems.length * 3 +
    mountain.culture.figures.length * 2 +
    mountain.culture.allusions.length
  );
}

export function filterMountains(filters: MountainFilters, source: Mountain[] = mountains) {
  return source.filter((mountain) => {
    const query = filters.query.trim().toLowerCase();
    const matchesQuery =
      !query ||
      mountain.name.toLowerCase().includes(query) ||
      mountain.alias.some((alias) => alias.toLowerCase().includes(query)) ||
      mountain.city.toLowerCase().includes(query) ||
      mountain.county?.toLowerCase().includes(query) ||
      mountain.martialArts?.sects.some((sect) => sect.toLowerCase().includes(query)) ||
      mountain.tags.some((tag) => tag.toLowerCase().includes(query));

    const matchesAltitude =
      !filters.altitudeRange ||
      (filters.altitudeRange === "low" && mountain.altitude < 1000) ||
      (filters.altitudeRange === "mid" && mountain.altitude >= 1000 && mountain.altitude < 2500) ||
      (filters.altitudeRange === "high" && mountain.altitude >= 2500 && mountain.altitude < 5000) ||
      (filters.altitudeRange === "snow" && mountain.altitude >= 5000);

    const distance = mountain.hiking.distanceKm;
    const matchesDistance =
      !filters.distanceRange ||
      (filters.distanceRange === "short" && distance < 10) ||
      (filters.distanceRange === "medium" && distance >= 10 && distance < 25) ||
      (filters.distanceRange === "long" && distance >= 25);

    return (
      matchesQuery &&
      (!filters.province || mountain.province === filters.province) &&
      (!filters.type || mountain.type.includes(filters.type)) &&
      (!filters.difficulty || mountain.difficulty === filters.difficulty) &&
      matchesAltitude &&
      matchesDistance &&
      (!filters.beginnerOnly || mountain.suitableForBeginners) &&
      (!filters.hasPoems || mountain.culture.poems.length > 0) &&
      (!filters.hasFigures || mountain.culture.figures.length > 0)
    );
  });
}

export function sortMountains(source: Mountain[], sortBy: string) {
  const sorted = [...source];

  if (sortBy === "altitude") {
    return sorted.sort((a, b) => b.altitude - a.altitude);
  }

  if (sortBy === "distance") {
    return sorted.sort((a, b) => a.hiking.distanceKm - b.hiking.distanceKm);
  }

  if (sortBy === "difficulty") {
    return sorted.sort((a, b) => difficultyWeight[a.difficulty] - difficultyWeight[b.difficulty]);
  }

  if (sortBy === "culture") {
    return sorted.sort((a, b) => culturalScore(b) - culturalScore(a));
  }

  return sorted.sort((a, b) => b.recommendation - a.recommendation);
}
