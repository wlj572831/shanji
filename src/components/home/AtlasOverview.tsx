import { Landmark, MapPinned, Mountain, Swords } from "lucide-react";
import type { Mountain as MountainType } from "../../types/mountain";

export function AtlasOverview({ mountains }: { mountains: MountainType[] }) {
  const stats = [
    { label: "收录名山", value: mountains.length, suffix: "座", icon: Mountain },
    { label: "覆盖省级地区", value: new Set(mountains.map((item) => item.province)).size, suffix: "个", icon: MapPinned },
    { label: "武侠名山", value: mountains.filter((item) => item.martialArts).length, suffix: "座", icon: Swords },
    { label: "世界遗产", value: mountains.filter((item) => item.type.includes("世界遗产")).length, suffix: "座", icon: Landmark },
  ];

  return (
    <div className="mb-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
      {stats.map(({ label, value, suffix, icon: Icon }) => (
        <div key={label} className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.045] px-3 py-2.5 backdrop-blur">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-trail/15 text-trail"><Icon size={15} /></span>
          <div>
            <p className="text-[11px] text-rice/42">{label}</p>
            <p className="mt-0.5 font-serif text-lg text-rice">{value}<span className="ml-1 text-xs text-rice/45">{suffix}</span></p>
          </div>
        </div>
      ))}
    </div>
  );
}
