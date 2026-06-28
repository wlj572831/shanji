import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Link } from "react-router-dom";
import type { Mountain } from "../types/mountain";

const icon = L.divIcon({
  className: "",
  html: '<span class="map-marker"></span>',
  iconSize: [20, 20],
  iconAnchor: [10, 10],
});

interface MountainMapProps {
  mountains: Mountain[];
  height?: string;
  center?: [number, number];
  zoom?: number;
}

export function MountainMap({
  mountains,
  height = "620px",
  center = [34.4, 104.1],
  zoom = 4,
}: MountainMapProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-black/10 shadow-soft" style={{ height }}>
      <MapContainer center={center} zoom={zoom} scrollWheelZoom className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {mountains.map((mountain) => (
          <Marker
            key={mountain.id}
            position={[mountain.location.lat, mountain.location.lng]}
            icon={icon}
          >
            <Popup>
              <div className="w-56 space-y-2">
                <div>
                  <p className="text-xs text-stoneInk/60">{mountain.province} · {mountain.city}</p>
                  <h3 className="text-lg font-semibold">{mountain.name}</h3>
                </div>
                <p className="text-sm">海拔 {mountain.altitude}m · 难度 {mountain.difficulty}</p>
                <Link to={`/mountains/${mountain.id}`} className="font-semibold text-forest-700">
                  查看详情
                </Link>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
