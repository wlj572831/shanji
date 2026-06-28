import { useMemo, useState } from "react";
import { FilterPanel } from "../components/FilterPanel";
import { MountainMap } from "../components/MountainMap";
import { defaultFilters, filterMountains } from "../lib/mountains";

export function MapPage() {
  const [filters, setFilters] = useState(defaultFilters);
  const filtered = useMemo(() => filterMountains(filters), [filters]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="section-kicker">Mountain Map</p>
          <h1 className="section-title">山岳分布地图</h1>
          <p className="mt-3 text-sm leading-7 text-stoneInk/65">
            点击地图标记查看海拔、难度和详情入口。底图使用 OpenStreetMap，适合自部署与公开访问。
          </p>
        </div>
        <p className="rounded-full bg-white px-4 py-2 text-sm shadow-sm">当前显示 {filtered.length} 座山</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-[310px_1fr]">
        <FilterPanel filters={filters} onChange={setFilters} />
        <MountainMap mountains={filtered} />
      </div>
    </div>
  );
}
