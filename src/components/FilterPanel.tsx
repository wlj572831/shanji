import { SlidersHorizontal } from "lucide-react";
import { difficulties, mountainTypes, provinces } from "../lib/mountains";
import type { MountainFilters } from "../types/mountain";

interface FilterPanelProps {
  filters: MountainFilters;
  onChange: (filters: MountainFilters) => void;
  showSearch?: boolean;
}

export function FilterPanel({ filters, onChange, showSearch = true }: FilterPanelProps) {
  const setFilter = <K extends keyof MountainFilters>(key: K, value: MountainFilters[K]) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <aside className="rounded-lg border border-black/10 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="flex items-center gap-2 font-semibold">
          <SlidersHorizontal size={18} />
          筛选
        </h2>
        <button
          type="button"
          onClick={() =>
            onChange({
              query: "",
              province: "",
              type: "",
              difficulty: "",
              altitudeRange: "",
              distanceRange: "",
              beginnerOnly: false,
              hasPoems: false,
              hasFigures: false,
            })
          }
          className="text-sm text-stoneInk/55 hover:text-stoneInk"
        >
          重置
        </button>
      </div>

      <div className="space-y-4">
        {showSearch && (
          <label className="block">
            <span className="filter-label">搜索</span>
            <input
              value={filters.query}
              onChange={(event) => setFilter("query", event.target.value)}
              placeholder="山名、城市、标签"
              className="input"
            />
          </label>
        )}

        <Select label="省份" value={filters.province} onChange={(value) => setFilter("province", value)} options={provinces} />
        <Select label="类型" value={filters.type} onChange={(value) => setFilter("type", value)} options={mountainTypes} />
        <Select label="难度" value={filters.difficulty} onChange={(value) => setFilter("difficulty", value)} options={[...difficulties]} />
        <Select
          label="海拔区间"
          value={filters.altitudeRange}
          onChange={(value) => setFilter("altitudeRange", value)}
          options={[
            ["low", "1000m以下"],
            ["mid", "1000-2500m"],
            ["high", "2500-5000m"],
            ["snow", "5000m以上"],
          ]}
        />
        <Select
          label="徒步距离"
          value={filters.distanceRange}
          onChange={(value) => setFilter("distanceRange", value)}
          options={[
            ["short", "10km以内"],
            ["medium", "10-25km"],
            ["long", "25km以上"],
          ]}
        />

        <div className="space-y-3 border-t border-black/10 pt-4">
          <Checkbox label="适合新手" checked={filters.beginnerOnly} onChange={(checked) => setFilter("beginnerOnly", checked)} />
          <Checkbox label="有诗词典故" checked={filters.hasPoems} onChange={(checked) => setFilter("hasPoems", checked)} />
          <Checkbox label="有关联名人" checked={filters.hasFigures} onChange={(checked) => setFilter("hasFigures", checked)} />
        </div>
      </div>
    </aside>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<string | [string, string]>;
}) {
  return (
    <label className="block">
      <span className="filter-label">{label}</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} className="input">
        <option value="">全部</option>
        {options.map((option) => {
          const [optionValue, optionLabel] = Array.isArray(option) ? option : [option, option];
          return (
            <option key={optionValue} value={optionValue}>
              {optionLabel}
            </option>
          );
        })}
      </select>
    </label>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 text-sm">
      <span>{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-forest-700"
      />
    </label>
  );
}
