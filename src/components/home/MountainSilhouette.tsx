import { cn } from "../../lib/utils";

interface MountainSilhouetteProps {
  altitude: number;
  maxAltitude?: number;
  selected?: boolean;
  size?: "small" | "medium" | "large";
  className?: string;
}

const sizeMap = {
  small: "h-12 w-20",
  medium: "h-20 w-32",
  large: "h-36 w-44",
};

export function MountainSilhouette({
  altitude,
  maxAltitude = 6500,
  selected = false,
  size = "medium",
  className,
}: MountainSilhouetteProps) {
  const peak = Math.max(18, 92 - (altitude / maxAltitude) * 72);
  const sidePeak = Math.min(82, peak + 22);

  return (
    <svg
      viewBox="0 0 120 100"
      aria-hidden="true"
      className={cn(sizeMap[size], "overflow-visible", className)}
    >
      <defs>
        <linearGradient id={`mountain-gradient-${altitude}-${size}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor={selected ? "#f0b35e" : "#d8d2c4"} stopOpacity="0.96" />
          <stop offset="100%" stopColor={selected ? "#b36b35" : "#55734c"} stopOpacity="0.88" />
        </linearGradient>
      </defs>
      <path
        d={`M4 96 L28 ${sidePeak} L43 ${sidePeak + 8} L64 ${peak} L84 ${sidePeak + 2} L100 ${sidePeak - 6} L116 96 Z`}
        fill={`url(#mountain-gradient-${altitude}-${size})`}
        stroke={selected ? "#ffd28c" : "rgba(255,255,255,0.42)"}
        strokeWidth={selected ? 2.4 : 1.4}
        className={selected ? "drop-shadow-[0_0_14px_rgba(240,179,94,0.58)]" : ""}
      />
      <path
        d={`M54 ${peak + 16} L64 ${peak} L74 ${peak + 18} L66 ${peak + 12} L60 ${peak + 20} Z`}
        fill="rgba(255,255,255,0.76)"
      />
    </svg>
  );
}
