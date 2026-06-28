import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FilterPanel } from "../components/FilterPanel";
import { MountainCard } from "../components/MountainCard";
import { defaultFilters, filterMountains, sortMountains } from "../lib/mountains";
import type { MountainFilters } from "../types/mountain";

export function MountainListPage() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState<MountainFilters>({
    ...defaultFilters,
    type: searchParams.get("type") ?? "",
  });
  const [sortBy, setSortBy] = useState("recommendation");

  const results = useMemo(() => {
    return sortMountains(filterMountains(filters), sortBy);
  }, [filters, sortBy]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="section-kicker">Atlas</p>
          <h1 className="section-title">中国山岳图鉴</h1>
          <p className="mt-3 text-sm leading-7 text-stoneInk/65">
            搜索山名、按类型筛选，并按照路线、海拔、难度或文化内容丰富度排序。
          </p>
        </div>
        <label className="block min-w-52">
          <span className="filter-label">排序方式</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="input">
            <option value="recommendation">推荐指数</option>
            <option value="altitude">海拔从高到低</option>
            <option value="distance">徒步距离从短到长</option>
            <option value="difficulty">难度从低到高</option>
            <option value="culture">文化内容丰富度</option>
          </select>
        </label>
      </div>

      <div className="grid gap-5 lg:grid-cols-[310px_1fr]">
        <FilterPanel filters={filters} onChange={setFilters} />
        <section>
          <div className="mb-4 flex items-center gap-2 text-sm text-stoneInk/60">
            <Search size={16} />
            共找到 {results.length} 座山
          </div>
          {results.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {results.map((mountain) => (
                <MountainCard key={mountain.id} mountain={mountain} />
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-black/20 bg-white p-10 text-center">
              <p className="font-semibold">没有匹配的山岳</p>
              <p className="mt-2 text-sm text-stoneInk/60">可以放宽筛选条件，或继续补充本地数据。</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
