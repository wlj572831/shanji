import { ArrowRight, MapPin, Route, Triangle } from "lucide-react";
import { Link } from "react-router-dom";
import type { Mountain } from "../types/mountain";

interface MountainCardProps {
  mountain: Mountain;
}

export function MountainCard({ mountain }: MountainCardProps) {
  return (
    <article className="group overflow-hidden rounded-lg border border-black/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
      <div className="relative h-44 overflow-hidden bg-forest-100">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(22,36,23,0.88),rgba(85,115,76,0.40)),repeating-linear-gradient(165deg,rgba(255,255,255,0.14)_0,rgba(255,255,255,0.14)_1px,transparent_1px,transparent_18px)]" />
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <p className="text-sm text-white/75">{mountain.province} · {mountain.city}{mountain.county ? ` · ${mountain.county}` : ""}</p>
          <h3 className="mt-1 font-serif text-3xl">{mountain.name}</h3>
        </div>
      </div>
      <div className="space-y-4 p-5">
        <div className="flex flex-wrap gap-2">
          {mountain.martialArts?.sects.map((sect) => (
            <span key={sect} className="rounded-full bg-trail/15 px-2.5 py-1 text-xs text-trail">门派 · {sect}</span>
          ))}
          {mountain.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="rounded-full bg-forest-50 px-2.5 py-1 text-xs text-forest-700">
              {tag}
            </span>
          ))}
        </div>
        <p className="line-clamp-3 text-sm leading-7 text-stoneInk/70">{mountain.description}</p>
        <dl className="grid grid-cols-3 gap-3 text-sm">
          <div className="rounded-md bg-rice p-3">
            <dt className="flex items-center gap-1 text-xs text-stoneInk/50"><Triangle size={13} />海拔</dt>
            <dd className="mt-1 font-semibold">{mountain.altitude}m</dd>
          </div>
          <div className="rounded-md bg-rice p-3">
            <dt className="flex items-center gap-1 text-xs text-stoneInk/50"><Route size={13} />距离</dt>
            <dd className="mt-1 font-semibold">{mountain.hiking.distanceKm}km</dd>
          </div>
          <div className="rounded-md bg-rice p-3">
            <dt className="flex items-center gap-1 text-xs text-stoneInk/50"><MapPin size={13} />难度</dt>
            <dd className="mt-1 font-semibold">{mountain.difficulty}</dd>
          </div>
        </dl>
        <p className="text-sm text-stoneInk/70">
          <span className="font-medium text-stoneInk">推荐路线：</span>{mountain.hiking.mainRoute}
        </p>
        <Link
          to={`/mountains/${mountain.id}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-forest-700 transition group-hover:gap-3"
        >
          查看详情 <ArrowRight size={16} />
        </Link>
      </div>
    </article>
  );
}
