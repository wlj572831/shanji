import { cn } from "../../lib/utils";

interface CategoryFilterProps {
  value: string;
  onChange: (value: string) => void;
}

const categories = ["全部", "武侠名山", "五岳", "雪山", "佛教名山", "道教名山", "文化名山", "新手友好"];

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => {
        const active = value === category || (!value && category === "全部");
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category === "全部" ? "" : category)}
            className={cn(
              "rounded-full border px-3 py-2 text-xs font-semibold transition",
              active
                ? "border-trail bg-trail text-white shadow-[0_0_18px_rgba(179,107,53,0.34)]"
                : "border-white/12 bg-white/[0.06] text-rice/62 hover:border-white/28 hover:text-rice"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
