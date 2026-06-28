import { useEffect, useMemo, useState } from "react";
import { SearchX } from "lucide-react";
import { AtlasOverview } from "../components/home/AtlasOverview";
import { CategoryFilter } from "../components/home/CategoryFilter";
import { ElevationCompare } from "../components/home/ElevationCompare";
import { MountainPreviewPanel } from "../components/home/MountainPreviewPanel";
import { MountainSearchBar } from "../components/home/MountainSearchBar";
import { SelectedMountainSummary } from "../components/home/SelectedMountainSummary";
import { LightweightMountainMap } from "../components/home/LightweightMountainMap";
import { mountains } from "../lib/mountains";
import type { Mountain } from "../types/mountain";

function searchMountain(mountain: Mountain, query: string) {
  const keyword = query.trim().toLowerCase();
  if (!keyword) return true;

  const haystack = [
    mountain.name,
    mountain.province,
    mountain.city,
    mountain.county ?? "",
    ...mountain.alias,
    ...mountain.tags,
    ...mountain.type,
    ...(mountain.martialArts?.sects ?? []),
    ...mountain.culture.allusions,
    ...mountain.culture.figures.map((figure) => figure.name),
    ...mountain.culture.poems.flatMap((poem) => [poem.title, poem.author, poem.content]),
  ].join(" ");

  return haystack.toLowerCase().includes(keyword);
}

function matchesCategory(mountain: Mountain, category: string) {
  if (!category) return true;
  if (category === "新手友好") return mountain.suitableForBeginners;
  return mountain.type.includes(category);
}

export function HomePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [selectedMountain, setSelectedMountain] = useState<Mountain>(mountains[0]);

  const visibleMountains = useMemo(() => {
    const filtered = mountains.filter(
      (mountain) => searchMountain(mountain, query) && matchesCategory(mountain, category)
    );
    return filtered;
  }, [category, query]);

  useEffect(() => {
    if (visibleMountains.length > 0 && !visibleMountains.some((mountain) => mountain.id === selectedMountain.id)) {
      setSelectedMountain(visibleMountains[0]);
    }
  }, [selectedMountain.id, visibleMountains]);

  return (
    <div className="min-h-screen bg-[#07100c] text-rice">
      <section className="relative overflow-hidden px-4 py-5 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(179,107,53,0.22),transparent_30%),radial-gradient(circle_at_80%_18%,rgba(85,115,76,0.24),transparent_34%),linear-gradient(180deg,#07100c_0%,#0d1812_48%,#07100c_100%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:repeating-linear-gradient(165deg,rgba(247,243,234,0.12)_0,rgba(247,243,234,0.12)_1px,transparent_1px,transparent_26px)]" />

        <div className="relative mx-auto max-w-[1540px]">
          <header className="mb-4 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.22em] text-trail">China Mountain Atlas</p>
              <h1 className="mt-1 font-serif text-3xl text-rice sm:text-4xl">中国山岳图鉴</h1>
              <p className="mt-2 text-sm text-rice/60">在地图上探索中国的山、路、诗与人</p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <MountainSearchBar value={query} onChange={setQuery} />
              <CategoryFilter value={category} onChange={setCategory} />
            </div>
          </header>

          <AtlasOverview mountains={mountains} />

          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs text-rice/46">中国省界 · 仅标注收录名山所在地区</p>
            <p className="text-xs text-rice/46">当前显示 {visibleMountains.length} / {mountains.length} 座</p>
          </div>

          {visibleMountains.length > 0 ? (
            <>
              <div className="grid min-w-0 gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
                <LightweightMountainMap mountains={visibleMountains} selectedMountain={selectedMountain} onSelectMountain={setSelectedMountain} />
                <MountainPreviewPanel mountains={visibleMountains} selectedMountain={selectedMountain} onSelectMountain={setSelectedMountain} />
              </div>

              <div className="mt-4 grid min-w-0 gap-4 2xl:grid-cols-[0.95fr_1.05fr]">
                <SelectedMountainSummary mountain={selectedMountain} />
                <ElevationCompare mountains={visibleMountains} selectedMountain={selectedMountain} onSelectMountain={setSelectedMountain} />
              </div>
            </>
          ) : (
            <div className="grid min-h-[420px] place-items-center rounded-lg border border-dashed border-white/15 bg-white/[0.035] px-6 text-center">
              <div>
                <SearchX className="mx-auto text-trail" size={32} />
                <h2 className="mt-4 font-serif text-2xl">没有找到这座山</h2>
                <p className="mt-2 text-sm text-rice/52">试试山名、所在县市或门派名称，也可以清空条件重新浏览。</p>
                <button type="button" onClick={() => { setQuery(""); setCategory(""); }} className="mt-5 rounded-full bg-trail px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#96552a]">清空筛选</button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
