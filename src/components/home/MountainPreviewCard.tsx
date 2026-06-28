import { Route, Triangle } from "lucide-react";
import { MountainSilhouette } from "./MountainSilhouette";
import { cn } from "../../lib/utils";
import type { Mountain } from "../../types/mountain";

interface MountainPreviewCardProps {
  mountain: Mountain;
  selected: boolean;
  maxAltitude: number;
  onSelect: (mountain: Mountain) => void;
}

export function MountainPreviewCard({
  mountain,
  selected,
  maxAltitude,
  onSelect,
}: MountainPreviewCardProps) {
  const culturalTag = mountain.culture.figures[0]?.name ?? mountain.culture.allusions[0] ?? mountain.tags[0];

  return (
    <button
      type="button"
      onClick={() => onSelect(mountain)}
      className={cn(
        "group w-full rounded-lg border bg-white/[0.07] p-3 text-left text-rice shadow-lg backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/[0.11]",
        selected
          ? "border-trail/80 ring-2 ring-trail/35"
          : "border-white/10 hover:border-white/22"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate font-serif text-xl">{mountain.name}</p>
          <p className="mt-1 truncate text-xs text-rice/54">{mountain.province} · {mountain.city}{mountain.county ? ` · ${mountain.county}` : ""}</p>
        </div>
        <MountainSilhouette
          altitude={mountain.altitude}
          maxAltitude={maxAltitude}
          selected={selected}
          size="small"
          className="shrink-0"
        />
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
        <span className="rounded-md bg-black/18 px-2 py-1 text-rice/80">
          <Triangle className="mr-1 inline" size={12} />{mountain.altitude}m
        </span>
        <span className="rounded-md bg-black/18 px-2 py-1 text-rice/80">
          <Route className="mr-1 inline" size={12} />{mountain.hiking.distanceKm}km
        </span>
        <span className="rounded-md bg-trail/20 px-2 py-1 text-trail">{mountain.difficulty}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {mountain.martialArts?.sects.map((sect) => (
          <span key={sect} className="rounded-full border border-trail/45 bg-trail/15 px-2 py-0.5 text-[11px] text-trail">
            {sect}
          </span>
        ))}
        {mountain.type.slice(0, 2).map((type) => (
          <span key={type} className="rounded-full border border-white/10 px-2 py-0.5 text-[11px] text-rice/62">
            {type}
          </span>
        ))}
        <span className="rounded-full border border-trail/25 px-2 py-0.5 text-[11px] text-trail">
          {culturalTag}
        </span>
      </div>
    </button>
  );
}
