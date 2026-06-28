import { useEffect, useMemo, useRef, useState, type PointerEvent, type ReactNode, type WheelEvent } from "react";
import { LocateFixed, Minus, Plus } from "lucide-react";
import type { Mountain } from "../../types/mountain";

interface LightweightMountainMapProps {
  mountains: Mountain[];
  selectedMountain: Mountain;
  onSelectMountain: (mountain: Mountain) => void;
}

interface ViewState { x: number; y: number; scale: number }
type Position = [number, number];
type Rings = Position[][];
type ProvinceGeometry = { type: "Polygon"; coordinates: Rings } | { type: "MultiPolygon"; coordinates: Rings[] };
type ProvinceFeature = {
  properties: { name: string; center?: Position; centroid?: Position };
  geometry: ProvinceGeometry;
};
type ChinaGeoJson = { features: ProvinceFeature[] };

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 600;
const MIN_SCALE = 1;
const MAX_SCALE = 3.2;

function project([lng, lat]: Position) {
  return {
    x: 62 + ((lng - 73) / 62) * 876,
    y: 540 - ((lat - 18) / 36) * 470,
  };
}

function projectMountain(mountain: Mountain) {
  return project([mountain.location.lng, mountain.location.lat]);
}

function ringPath(ring: Position[]) {
  return ring.map((position, index) => {
    const point = project(position);
    return `${index === 0 ? "M" : "L"}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
  }).join(" ") + " Z";
}

function geometryPath(geometry: ProvinceGeometry) {
  const polygons = geometry.type === "Polygon" ? [geometry.coordinates] : geometry.coordinates;
  return polygons.flatMap((rings) => rings.map(ringPath)).join(" ");
}

function clampView(view: ViewState): ViewState {
  const scale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, view.scale));
  const limitX = ((scale - 1) * MAP_WIDTH) / 2;
  const limitY = ((scale - 1) * MAP_HEIGHT) / 2;
  return {
    scale,
    x: Math.min(limitX, Math.max(-limitX, view.x)),
    y: Math.min(limitY, Math.max(-limitY, view.y)),
  };
}

export function LightweightMountainMap({ mountains, selectedMountain, onSelectMountain }: LightweightMountainMapProps) {
  const [provinces, setProvinces] = useState<ProvinceFeature[]>([]);
  const [view, setView] = useState<ViewState>({ x: 0, y: 0, scale: 1 });
  const [hovered, setHovered] = useState<Mountain | null>(null);
  const dragRef = useRef<{ pointerId: number; x: number; y: number } | null>(null);
  const previousSelectionRef = useRef(selectedMountain.id);
  const representedProvinces = useMemo(() => new Set(mountains.map((mountain) => mountain.province)), [mountains]);

  useEffect(() => {
    fetch("/china-provinces.geojson")
      .then((response) => response.json() as Promise<ChinaGeoJson>)
      .then((data) => setProvinces(data.features.filter((feature) => feature.geometry && feature.properties?.name)))
      .catch(() => setProvinces([]));
  }, []);

  useEffect(() => {
    if (previousSelectionRef.current === selectedMountain.id) return;
    previousSelectionRef.current = selectedMountain.id;
    const point = projectMountain(selectedMountain);
    const scale = 1.55;
    setView(clampView({ scale, x: (MAP_WIDTH / 2 - point.x) * scale, y: (MAP_HEIGHT / 2 - point.y) * scale }));
  }, [selectedMountain]);

  function zoom(delta: number) {
    setView((current) => clampView({ ...current, scale: current.scale + delta }));
  }

  function handleWheel(event: WheelEvent<SVGSVGElement>) {
    event.preventDefault();
    zoom(event.deltaY > 0 ? -0.14 : 0.14);
  }

  function handlePointerDown(event: PointerEvent<SVGSVGElement>) {
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  }

  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const dx = ((event.clientX - drag.x) / rect.width) * MAP_WIDTH;
    const dy = ((event.clientY - drag.y) / rect.height) * MAP_HEIGHT;
    dragRef.current = { ...drag, x: event.clientX, y: event.clientY };
    setView((current) => clampView({ ...current, x: current.x + dx, y: current.y + dy }));
  }

  function handlePointerUp(event: PointerEvent<SVGSVGElement>) {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null;
  }

  return (
    <div className="relative h-[480px] min-w-0 overflow-hidden rounded-lg border border-white/12 bg-[#050b08] shadow-[0_24px_80px_rgba(0,0,0,0.42)] sm:h-[520px] xl:h-[560px]">
      <svg
        className="h-full w-full touch-none cursor-grab select-none active:cursor-grabbing"
        viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
        role="img"
        aria-label="标有省级边界与名山位置的中国地图"
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <defs>
          <linearGradient id="province-land" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#263b30" />
            <stop offset="1" stopColor="#101d17" />
          </linearGradient>
          <radialGradient id="map-glow">
            <stop offset="0" stopColor="#9db392" stopOpacity="0.18" />
            <stop offset="1" stopColor="#07100c" stopOpacity="0" />
          </radialGradient>
          <filter id="marker-glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        <rect width={MAP_WIDTH} height={MAP_HEIGHT} fill="#050b08" />
        <circle cx="520" cy="300" r="470" fill="url(#map-glow)" />
        <g transform={`translate(${view.x} ${view.y}) translate(500 300) scale(${view.scale}) translate(-500 -300)`}>
          {provinces.map((province) => {
            const active = province.properties.name === selectedMountain.province;
            return (
              <path
                key={province.properties.name}
                d={geometryPath(province.geometry)}
                fill={active ? "#5b6f4f" : "url(#province-land)"}
                fillRule="evenodd"
                stroke={active ? "#f0b35e" : "#789078"}
                strokeWidth={active ? 2.1 : 0.9}
                vectorEffect="non-scaling-stroke"
                opacity={active ? 1 : 0.9}
              />
            );
          })}

          {provinces.map((province) => {
            if (!representedProvinces.has(province.properties.name)) return null;
            const center = province.properties.centroid ?? province.properties.center;
            if (!center) return null;
            const point = project(center);
            return (
              <text key={`${province.properties.name}-label`} x={point.x} y={point.y} textAnchor="middle" fill="#bac9b4" fontSize="10" opacity="0.7" paintOrder="stroke" stroke="#07100c" strokeWidth="3">
                {province.properties.name.replace(/省|市|自治区|维吾尔|壮族|回族|特别行政区/g, "")}
              </text>
            );
          })}

          {mountains.map((mountain) => {
            const point = projectMountain(mountain);
            const selected = mountain.id === selectedMountain.id;
            return (
              <g
                key={mountain.id}
                className="cursor-pointer"
                transform={`translate(${point.x} ${point.y})`}
                onClick={(event) => { event.stopPropagation(); onSelectMountain(mountain); }}
                onPointerEnter={() => setHovered(mountain)}
                onPointerLeave={() => setHovered(null)}
                role="button"
                aria-label={`${mountain.name}，${mountain.province}${mountain.city}${mountain.county ?? ""}`}
              >
                <circle r={selected ? 13 : 8} fill={selected ? "#f0b35e" : "#a9c29e"} opacity="0.28" filter="url(#marker-glow)" />
                <path d="M0 -10 L7 4 L2 2 L0 7 L-2 2 L-7 4 Z" fill={selected ? "#ffd28c" : "#d9e5d3"} stroke="#07100c" strokeWidth="1.2" />
                {(selected || view.scale > 1.35) && (
                  <text y="20" textAnchor="middle" fill={selected ? "#ffd28c" : "#f7f3ea"} fontSize={selected ? 12 : 9} fontWeight={selected ? 700 : 500} paintOrder="stroke" stroke="#07100c" strokeWidth="3">
                    {mountain.name}
                  </text>
                )}
              </g>
            );
          })}
        </g>
      </svg>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050b08] to-transparent" />
      <div className="absolute right-4 top-4 flex flex-col gap-2">
        <MapButton label="放大地图" onClick={() => zoom(0.25)}><Plus size={16} /></MapButton>
        <MapButton label="缩小地图" onClick={() => zoom(-0.25)}><Minus size={16} /></MapButton>
        <MapButton label="复位地图" onClick={() => setView({ x: 0, y: 0, scale: 1 })}><LocateFixed size={16} /></MapButton>
      </div>

      <div className="pointer-events-none absolute left-4 top-4 max-w-[70%] rounded-md border border-white/10 bg-[#0b1510]/84 px-3 py-2 backdrop-blur">
        <p className="text-[10px] uppercase tracking-[0.18em] text-trail">Province · City · County</p>
        <p className="mt-1 text-xs text-rice/76">{selectedMountain.province} · {selectedMountain.city}{selectedMountain.county ? ` · ${selectedMountain.county}` : ""}</p>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-md border border-trail/25 bg-[#0b1510]/88 px-4 py-3 text-rice shadow-xl backdrop-blur">
        <p className="font-serif text-xl">{selectedMountain.name}</p>
        <p className="mt-1 text-xs text-rice/58">海拔 {selectedMountain.altitude}m · {selectedMountain.difficulty}</p>
        {selectedMountain.martialArts && <p className="mt-1 text-xs text-trail">所属门派 · {selectedMountain.martialArts.sects.join(" / ")}</p>}
      </div>
      {hovered && hovered.id !== selectedMountain.id && (
        <div className="pointer-events-none absolute bottom-4 right-4 rounded-md border border-white/12 bg-[#0b1510]/90 px-4 py-3 text-sm text-rice shadow-xl backdrop-blur">
          <p className="font-semibold">{hovered.name}</p>
          <p className="mt-1 text-xs text-rice/58">{hovered.province} · {hovered.city}{hovered.county ? ` · ${hovered.county}` : ""}</p>
        </div>
      )}
      {!hovered && (
        <div className="pointer-events-none absolute bottom-4 right-4 flex items-center gap-3 rounded-full border border-white/10 bg-[#0b1510]/82 px-3 py-2 text-[11px] text-rice/54 backdrop-blur">
          <span className="flex items-center gap-1.5"><i className="block h-2 w-2 rotate-45 bg-[#d9e5d3]" />名山点位</span>
          <span className="flex items-center gap-1.5"><i className="block h-2.5 w-4 rounded-sm border border-trail bg-trail/25" />选中省份</span>
        </div>
      )}
    </div>
  );
}

function MapButton({ label, onClick, children }: { label: string; onClick: () => void; children: ReactNode }) {
  return <button type="button" className="grid h-9 w-9 place-items-center rounded-md border border-white/12 bg-[#0b1510]/88 text-rice/75 backdrop-blur transition hover:text-rice" onClick={onClick} title={label} aria-label={label}>{children}</button>;
}
