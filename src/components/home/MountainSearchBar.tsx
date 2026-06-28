import { Search, X } from "lucide-react";

interface MountainSearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function MountainSearchBar({ value, onChange }: MountainSearchBarProps) {
  return (
    <label className="relative block w-full max-w-md">
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-rice/46" size={18} />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label="搜索名山"
        placeholder="搜索山名 / 地区 / 门派 / 诗词"
        className="h-11 w-full rounded-full border border-white/12 bg-white/[0.08] pl-10 pr-10 text-sm text-rice outline-none backdrop-blur transition placeholder:text-rice/40 focus:border-trail/70 focus:ring-2 focus:ring-trail/20"
      />
      {value && (
        <button type="button" onClick={() => onChange("")} className="absolute right-3 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full text-rice/45 transition hover:bg-white/10 hover:text-rice" aria-label="清空搜索">
          <X size={14} />
        </button>
      )}
    </label>
  );
}
