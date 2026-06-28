import { MountainSilhouette } from "./MountainSilhouette";
import { cn } from "../../lib/utils";
import type { Mountain } from "../../types/mountain";

interface ElevationCompareProps {
  mountains: Mountain[];
  selectedMountain: Mountain;
  onSelectMountain: (mountain: Mountain) => void;
}

export function ElevationCompare({
  mountains,
  selectedMountain,
  onSelectMountain,
}: ElevationCompareProps) {
  const maxAltitude = Math.max(...mountains.map((mountain) => mountain.altitude));
  const ordered = [...mountains].sort((a, b) => a.altitude - b.altitude);

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-white/12 bg-[#101812]/72 p-4 text-rice shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="mb-4 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-trail">Elevation Compare</p>
          <h2 className="mt-1 font-serif text-2xl">海拔山峰对比</h2>
        </div>
        <p className="hidden text-xs text-rice/52 sm:block">按真实海拔比例生成剪影，高山一眼就很不讲道理。</p>
      </div>
      <div className="flex h-44 max-w-full items-end gap-3 overflow-x-auto overscroll-x-contain pb-1">
        {ordered.map((mountain) => {
          const selected = mountain.id === selectedMountain.id;
          const height = Math.max(34, (mountain.altitude / maxAltitude) * 132);

          return (
            <button
              key={mountain.id}
              type="button"
              title={`${mountain.name} · ${mountain.province} · ${mountain.altitude}m · ${mountain.difficulty}`}
              onClick={() => onSelectMountain(mountain)}
              className={cn(
                "group flex w-24 shrink-0 flex-col items-center justify-end rounded-md border border-transparent px-2 pb-2 pt-1 transition hover:bg-white/[0.08]",
                selected && "border-trail/65 bg-trail/10 shadow-[0_0_22px_rgba(179,107,53,0.28)]"
              )}
            >
              <span className={cn("text-xs font-semibold", selected ? "text-trail" : "text-rice/58")}>
                {mountain.altitude}m
              </span>
              <div className="mt-1 flex items-end" style={{ height: `${height}px` }}>
                <MountainSilhouette
                  altitude={mountain.altitude}
                  maxAltitude={maxAltitude}
                  selected={selected}
                  size="medium"
                />
              </div>
              <span className={cn("mt-1 text-xs", selected ? "text-rice" : "text-rice/58")}>{mountain.name}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
