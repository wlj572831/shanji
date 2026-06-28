import { MountainPreviewCard } from "./MountainPreviewCard";
import type { Mountain } from "../../types/mountain";

interface MountainPreviewPanelProps {
  mountains: Mountain[];
  selectedMountain: Mountain;
  onSelectMountain: (mountain: Mountain) => void;
}

export function MountainPreviewPanel({
  mountains,
  selectedMountain,
  onSelectMountain,
}: MountainPreviewPanelProps) {
  const maxAltitude = Math.max(...mountains.map((mountain) => mountain.altitude));

  return (
    <aside className="flex h-[480px] min-h-0 min-w-0 flex-col rounded-lg border border-white/12 bg-[#101812]/72 p-4 text-rice shadow-[0_20px_70px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:h-[520px] xl:h-[560px]">
      <div className="mb-4 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-trail">Mountain Index</p>
          <h2 className="mt-1 font-serif text-2xl">山岳缩影</h2>
        </div>
        <span className="rounded-full bg-white/8 px-3 py-1 text-xs text-rice/62">{mountains.length} 座</span>
      </div>
      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto pr-1">
        {mountains.map((mountain) => (
          <MountainPreviewCard
            key={mountain.id}
            mountain={mountain}
            selected={mountain.id === selectedMountain.id}
            maxAltitude={maxAltitude}
            onSelect={onSelectMountain}
          />
        ))}
      </div>
    </aside>
  );
}
