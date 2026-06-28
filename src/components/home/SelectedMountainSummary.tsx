import type React from "react";
import { ArrowRight, Clock, MapPin, Route, TrendingUp, Triangle, Users } from "lucide-react";
import { Link } from "react-router-dom";
import type { Mountain } from "../../types/mountain";

interface SelectedMountainSummaryProps {
  mountain: Mountain;
}

export function SelectedMountainSummary({ mountain }: SelectedMountainSummaryProps) {
  const poem = mountain.culture.poems[0];
  const keywords = [
    mountain.culture.allusions[0],
    mountain.culture.figures[0]?.name,
    mountain.tags[0],
  ].filter(Boolean);

  return (
    <section className="min-w-0 overflow-hidden rounded-lg border border-white/12 bg-[#101812]/72 p-4 text-rice shadow-[0_20px_70px_rgba(0,0,0,0.22)] backdrop-blur-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-trail">Selected Mountain</p>
          <h2 className="mt-1 font-serif text-3xl">{mountain.name}</h2>
          <p className="mt-2 flex items-center gap-2 text-sm text-rice/60">
            <MapPin size={15} /> {mountain.province} · {mountain.city}{mountain.county ? ` · ${mountain.county}` : ""}
          </p>
          {mountain.martialArts && <p className="mt-2 text-sm text-trail">所属门派：{mountain.martialArts.sects.join(" / ")}<span className="ml-2 text-rice/38">· {mountain.martialArts.nature}</span></p>}
        </div>
        <Link to={`/mountains/${mountain.id}`} className="btn-primary shrink-0">
          查看详情 <ArrowRight size={17} />
        </Link>
      </div>

      {mountain.highlights && mountain.highlights.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-rice/40">看点</span>
          {mountain.highlights.map((highlight) => <span key={highlight} className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-xs text-rice/65">{highlight}</span>)}
        </div>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-3 xl:grid-cols-5">
        <Metric icon={<Triangle size={16} />} label="海拔" value={`${mountain.altitude}m`} />
        <Metric icon={<Route size={16} />} label="徒步距离" value={`${mountain.hiking.distanceKm}km`} />
        <Metric icon={<TrendingUp size={16} />} label="累计爬升" value={`${mountain.hiking.elevationGainM}m`} />
        <Metric icon={<Clock size={16} />} label="预计耗时" value={mountain.hiking.durationHours} />
        <Metric icon={<Users size={16} />} label="相关名人" value={mountain.culture.figures.map((figure) => figure.name).join(" · ")} />
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1fr_1.2fr]">
        <div className="min-w-0 break-words rounded-md bg-white/[0.06] p-3 text-sm leading-7 text-rice/68">
          <p><span className="text-rice/42">推荐路线：</span>{mountain.hiking.mainRoute}</p>
          <p className="mt-2"><span className="text-rice/42">文化典故：</span>{mountain.culture.allusions.join(" · ")}</p>
          <p className="mt-2"><span className="text-rice/42">故事摘要：</span>{mountain.culture.summary}</p>
          <p className="mt-2"><span className="text-rice/42">关键词：</span>{keywords.join(" · ")}</p>
          {mountain.martialArts && <p className="mt-2"><span className="text-rice/42">武侠注记：</span>{mountain.martialArts.note}</p>}
        </div>
        {poem && (
          <figure className="rounded-md border border-white/10 bg-black/18 p-3">
            <blockquote className="font-serif text-lg leading-8 text-rice">{poem.content}</blockquote>
            <figcaption className="mt-2 text-xs text-rice/48">
              《{poem.title}》 · {poem.dynasty} · {poem.author}
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="min-w-0 rounded-md bg-white/[0.06] p-3">
      <p className="flex items-center gap-2 text-xs text-rice/46">{icon}{label}</p>
      <p className="mt-1 truncate text-sm font-semibold text-rice">{value}</p>
    </div>
  );
}
