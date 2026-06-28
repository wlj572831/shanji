import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import { MountainMarker } from "./MountainMarker";
import type { Mountain } from "../../types/mountain";

interface HeroMapProps {
  mountains: Mountain[];
  selectedMountain: Mountain;
  onSelectMountain: (mountain: Mountain) => void;
}

function FlyToSelected({ mountain }: { mountain: Mountain }) {
  const map = useMap();

  useEffect(() => {
    map.flyTo([mountain.location.lat, mountain.location.lng], 7, {
      animate: true,
      duration: 1.1,
    });
  }, [map, mountain]);

  return null;
}

export function HeroMap({ mountains, selectedMountain, onSelectMountain }: HeroMapProps) {
  return (
    <div className="home-map relative h-full min-h-[560px] overflow-hidden rounded-lg border border-white/12 bg-[#111b16] shadow-[0_24px_80px_rgba(0,0,0,0.35)]">
      <MapContainer
        center={[34.4, 104.1]}
        zoom={4}
        minZoom={3}
        maxZoom={10}
        scrollWheelZoom
        dragging
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FlyToSelected mountain={selectedMountain} />
        {mountains.map((mountain) => (
          <MountainMarker
            key={mountain.id}
            mountain={mountain}
            selected={mountain.id === selectedMountain.id}
            onSelect={onSelectMountain}
          />
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_0,rgba(6,12,9,0.16)_48%,rgba(6,12,9,0.68)_100%)]" />
      <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/12 bg-[#111b16]/72 px-3 py-2 text-xs text-rice/70 backdrop-blur">
        拖拽地图 · 滚轮缩放 · 点击山峰
      </div>
    </div>
  );
}
