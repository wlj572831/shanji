import L from "leaflet";
import { Marker, Tooltip } from "react-leaflet";
import type { Mountain } from "../../types/mountain";

interface MountainMarkerProps {
  mountain: Mountain;
  selected: boolean;
  onSelect: (mountain: Mountain) => void;
}

function markerKind(mountain: Mountain) {
  if (mountain.type.includes("雪山")) return "snow";
  if (mountain.type.includes("五岳")) return "wuyue";
  if (mountain.type.includes("佛教名山")) return "buddhist";
  if (mountain.type.includes("道教名山")) return "taoist";
  if (mountain.type.includes("文化名山")) return "culture";
  return "trail";
}

export function MountainMarker({ mountain, selected, onSelect }: MountainMarkerProps) {
  const kind = markerKind(mountain);
  const icon = L.divIcon({
    className: "",
    html: `<button class="home-mountain-marker marker-${kind} ${selected ? "is-selected" : ""}" aria-label="${mountain.name}"><span></span></button>`,
    iconSize: selected ? [42, 42] : [34, 34],
    iconAnchor: selected ? [21, 21] : [17, 17],
  });

  return (
    <Marker
      position={[mountain.location.lat, mountain.location.lng]}
      icon={icon}
      eventHandlers={{ click: () => onSelect(mountain) }}
    >
      <Tooltip direction="top" offset={[0, -12]} opacity={0.95}>
        <div className="space-y-1">
          <p className="font-semibold">{mountain.name}</p>
          <p>{mountain.province} · {mountain.altitude}m</p>
        </div>
      </Tooltip>
    </Marker>
  );
}
