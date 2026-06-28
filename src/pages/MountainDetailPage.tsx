import type React from "react";
import { ArrowLeft, CalendarDays, MapPin, Route, Star, Ticket, Triangle } from "lucide-react";
import { Link, Navigate, useParams } from "react-router-dom";
import { MountainMap } from "../components/MountainMap";
import { findMountain } from "../lib/mountains";
import { formatBoolean } from "../lib/utils";

export function MountainDetailPage() {
  const { id } = useParams();
  const mountain = findMountain(id);

  if (!mountain) {
    return <Navigate to="/mountains" replace />;
  }

  return (
    <div>
      <section className="relative overflow-hidden bg-forest-900 text-white">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(22,36,23,0.28),rgba(22,36,23,0.96)),repeating-linear-gradient(160deg,rgba(255,255,255,0.08)_0,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_22px)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <Link to="/mountains" className="mb-8 inline-flex items-center gap-2 text-sm text-white/75 hover:text-white">
            <ArrowLeft size={16} /> 返回图鉴
          </Link>
          <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
            <div>
              <p className="text-sm text-white/70">{mountain.province} · {mountain.city}{mountain.county ? ` · ${mountain.county}` : ""}</p>
              <h1 className="mt-2 font-serif text-5xl sm:text-6xl">{mountain.name}</h1>
              <p className="mt-3 text-white/70">别名：{mountain.alias.join(" / ")}</p>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78">{mountain.description}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {mountain.tags.map((tag) => (
                  <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-white/15 bg-white/10 p-5 backdrop-blur lg:self-start">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Metric icon={<Triangle size={16} />} label="海拔" value={`${mountain.altitude}m`} />
                <Metric icon={<Route size={16} />} label="距离" value={`${mountain.hiking.distanceKm}km`} />
                <Metric icon={<CalendarDays size={16} />} label="季节" value={mountain.recommendedSeason.join("、")} />
                <Metric icon={<Star size={16} />} label="推荐" value={`${mountain.recommendation}/100`} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="space-y-6">
          <Section title="基础信息">
            <InfoGrid
              items={[
                ["所在省市", `${mountain.province} · ${mountain.city}`],
                ["所在区县", mountain.county ?? "待补充"],
                ["经纬度", `${mountain.location.lat}, ${mountain.location.lng}`],
                ["山岳类型", mountain.type.join("、")],
                ["适合人群", mountain.suitableForBeginners ? "新手可尝试" : "建议有徒步经验"],
                ["徒步难度", mountain.difficulty],
                ["推荐季节", mountain.recommendedSeason.join("、")],
              ]}
            />
            {mountain.highlights && mountain.highlights.length > 0 && (
              <div>
                <p className="mb-2 text-xs text-stoneInk/50">代表看点</p>
                <div className="flex flex-wrap gap-2">
                  {mountain.highlights.map((highlight) => <span key={highlight} className="rounded-full bg-forest-50 px-3 py-1.5 text-sm text-forest-700">{highlight}</span>)}
                </div>
              </div>
            )}
          </Section>

          {mountain.martialArts && (
            <Section title="武侠门派">
              <InfoGrid items={[["所属门派", mountain.martialArts.sects.join("、")], ["内容属性", mountain.martialArts.nature ?? "文学意象"]]} />
              {mountain.martialArts.lore && mountain.martialArts.lore.length > 0 && <Advice title="门派辨识" items={mountain.martialArts.lore} />}
              <p className="rounded-lg bg-amber-50 p-5 text-sm leading-7 text-stoneInk/70">{mountain.martialArts.note}</p>
            </Section>
          )}

          <Section title="徒步路线">
            <div className="rounded-lg bg-rice p-4">
              <p className="text-sm text-stoneInk/55">推荐路线</p>
              <h2 className="mt-1 text-xl font-semibold">{mountain.hiking.mainRoute}</h2>
            </div>
            <InfoGrid
              items={[
                ["累计爬升", `${mountain.hiking.elevationGainM}m`],
                ["预计耗时", mountain.hiking.durationHours],
                ["起点", mountain.hiking.startPoint],
                ["终点", mountain.hiking.endPoint],
                ["是否环线", formatBoolean(mountain.hiking.isLoop)],
                ["需要门票", formatBoolean(mountain.hiking.ticketRequired)],
                ["需要预约", formatBoolean(mountain.hiking.reservationRequired)],
                ["补给点", mountain.hiking.supplyPoints.join("、")],
              ]}
            />
            <div className="grid items-start gap-4 md:grid-cols-2">
              <Advice title="风险提示" items={mountain.hiking.riskTips} tone="risk" />
              <Advice title="装备建议" items={mountain.hiking.gearTips} tone="gear" />
            </div>
            {mountain.visitNote && <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-7 text-amber-900"><span className="font-semibold">到访提示：</span>{mountain.visitNote}</p>}
          </Section>

          <Section title="文化信息">
            <p className="leading-8 text-stoneInk/75">{mountain.culture.summary}</p>
            {(mountain.culture.poems.length > 0 || mountain.culture.stories.length > 0 || mountain.culture.allusions.length > 0) && (
              <div className="grid gap-4 md:grid-cols-2">
                {mountain.culture.poems.map((poem) => (
                <figure key={`${poem.title}-${poem.author}`} className="rounded-lg border border-black/10 bg-rice p-5">
                  <blockquote className="font-serif text-xl leading-9">{poem.content}</blockquote>
                  <figcaption className="mt-4 text-sm text-stoneInk/60">
                    《{poem.title}》 · {poem.dynasty} · {poem.author}
                  </figcaption>
                  <p className="mt-3 text-sm leading-7 text-stoneInk/65">{poem.background}</p>
                </figure>
                ))}
                <div className="space-y-4">
                  {mountain.culture.stories.length > 0 && <Advice title="历史故事" items={mountain.culture.stories} />}
                  {mountain.culture.allusions.length > 0 && <Advice title="典故" items={mountain.culture.allusions} />}
                </div>
              </div>
            )}
            {mountain.culture.figures.length > 0 && <div className="grid gap-3 md:grid-cols-2">
              {mountain.culture.figures.map((figure) => (
                <div key={figure.name} className="rounded-lg border border-black/10 bg-white p-4">
                  <p className="font-semibold">{figure.name}</p>
                  <p className="mt-2 text-sm leading-7 text-stoneInk/65">{figure.relation}</p>
                </div>
              ))}
            </div>}
            <p className="rounded-lg bg-forest-50 p-5 text-sm leading-7 text-forest-700">
              <span className="font-semibold">文化意义：</span>{mountain.culture.significance}
            </p>
          </Section>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
          <Section title="地图定位">
            <MountainMap mountains={[mountain]} center={[mountain.location.lat, mountain.location.lng]} zoom={9} height="280px" />
          </Section>
          <Section title="路线轨迹">
            <div className="rounded-lg border border-dashed border-black/20 bg-rice p-4 text-sm leading-6 text-stoneInk/65">
              GPX/KML 轨迹暂未接入，当前预留路线展示区。后续可在数据结构中增加 trackUrl 或坐标数组。
            </div>
          </Section>
          <Section title="图片区域">
            <div className="aspect-[4/3] rounded-lg bg-[linear-gradient(135deg,rgba(22,36,23,0.88),rgba(179,107,53,0.35)),repeating-linear-gradient(160deg,rgba(255,255,255,0.14)_0,rgba(255,255,255,0.14)_1px,transparent_1px,transparent_18px)] p-5 text-white">
              <p className="text-sm text-white/70">占位图</p>
              <p className="mt-24 font-serif text-3xl">{mountain.name}</p>
            </div>
          </Section>
        </aside>
      </div>
    </div>
  );
}

function Metric({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="rounded-md bg-white/10 p-3">
      <dt className="flex items-center gap-2 text-xs text-white/60">{icon}{label}</dt>
      <dd className="mt-1 font-semibold">{value}</dd>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-black/10 bg-white p-4 shadow-sm sm:p-5">
      <h2 className="mb-3 font-serif text-2xl">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

function InfoGrid({ items }: { items: Array<[string, string]> }) {
  return (
    <dl className={`grid grid-cols-2 items-start gap-3 ${items.length > 6 ? "xl:grid-cols-4" : items.length > 4 ? "xl:grid-cols-3" : ""}`}>
      {items.map(([label, value]) => (
        <div key={label} className="min-w-0 rounded-lg bg-rice p-3 sm:p-4">
          <dt className="text-xs text-stoneInk/50">{label}</dt>
          <dd className="mt-1 break-words text-sm font-semibold leading-6">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Advice({ title, items, tone }: { title: string; items: string[]; tone?: "risk" | "gear" }) {
  return (
    <div className={tone === "risk" ? "rounded-lg bg-amber-50 p-4" : tone === "gear" ? "rounded-lg bg-forest-50 p-4" : "rounded-lg bg-rice p-4"}>
      <h3 className="mb-2 flex items-center gap-2 font-semibold">
        {tone === "risk" ? <Ticket size={17} /> : tone === "gear" ? <Route size={17} /> : <MapPin size={17} />}
        {title}
      </h3>
      <ul className="space-y-1 text-sm leading-6 text-stoneInk/70">
        {items.map((item) => (
          <li key={item}>· {item}</li>
        ))}
      </ul>
    </div>
  );
}
