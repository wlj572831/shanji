import {
  Cartesian3,
  Color,
  CylinderGraphics,
  Entity,
  LabelStyle,
  NearFarScalar,
  VerticalOrigin,
} from "cesium";
import type { Mountain } from "../../types/mountain";

const typeColorMap: Array<[string, Color]> = [
  ["雪山", Color.fromCssColorString("#9ed8ff")],
  ["五岳", Color.fromCssColorString("#f0b35e")],
  ["佛教名山", Color.fromCssColorString("#d9a657")],
  ["道教名山", Color.fromCssColorString("#63a66f")],
  ["文化名山", Color.fromCssColorString("#d8d2c4")],
];

export function getMountainColor(mountain: Mountain, selected: boolean) {
  if (selected) return Color.fromCssColorString("#ffd28c");
  return typeColorMap.find(([type]) => mountain.type.includes(type))?.[1] ?? Color.fromCssColorString("#b36b35");
}

export function createMountainEntity(mountain: Mountain, selected: boolean) {
  const color = getMountainColor(mountain, selected);
  const pointHeight = Math.max(1200, mountain.altitude * 1.8);
  const columnHeight = Math.max(1800, mountain.altitude * 1.35);

  return new Entity({
    id: mountain.id,
    name: mountain.name,
    position: Cartesian3.fromDegrees(mountain.location.lng, mountain.location.lat, pointHeight),
    point: {
      pixelSize: selected ? 18 : Math.max(10, Math.min(18, mountain.altitude / 360)),
      color,
      outlineColor: Color.WHITE.withAlpha(selected ? 0.96 : 0.72),
      outlineWidth: selected ? 3 : 2,
      scaleByDistance: new NearFarScalar(200000, 1.45, 6500000, 0.52),
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
    },
    label: {
      text: `${mountain.name}  ${mountain.altitude}m`,
      font: selected ? "600 15px sans-serif" : "500 13px sans-serif",
      fillColor: Color.fromCssColorString("#f7f3ea"),
      outlineColor: Color.BLACK.withAlpha(0.65),
      outlineWidth: 3,
      style: LabelStyle.FILL_AND_OUTLINE,
      pixelOffset: new Cartesian3(0, -26, 0),
      verticalOrigin: VerticalOrigin.BOTTOM,
      scaleByDistance: new NearFarScalar(300000, 1, 4200000, 0.35),
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
    },
    cylinder: new CylinderGraphics({
      length: columnHeight,
      topRadius: selected ? 4600 : 3300,
      bottomRadius: selected ? 1200 : 800,
      material: color.withAlpha(selected ? 0.48 : 0.28),
      outline: true,
      outlineColor: color.withAlpha(selected ? 0.9 : 0.45),
    }),
    properties: {
      mountainId: mountain.id,
    },
  });
}

export function cameraHeightForMountain(mountain: Mountain) {
  return mountain.camera?.height ?? Math.max(14000, mountain.altitude * 7);
}
