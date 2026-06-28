import { useEffect, useRef, useState } from "react";
import {
  Cartesian3,
  Color,
  EllipsoidTerrainProvider,
  ImageryLayer,
  Math as CesiumMath,
  ScreenSpaceEventHandler,
  ScreenSpaceEventType,
  UrlTemplateImageryProvider,
  Viewer,
} from "cesium";
import "cesium/Build/Cesium/Widgets/widgets.css";
import { cameraHeightForMountain, createMountainEntity } from "./MountainEntity";
import type { Mountain } from "../../types/mountain";

interface CesiumMountainMapProps {
  mountains: Mountain[];
  selectedMountain: Mountain;
  onSelectMountain: (mountain: Mountain) => void;
}

export function CesiumMountainMap({
  mountains,
  selectedMountain,
  onSelectMountain,
}: CesiumMountainMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const selectedRef = useRef(selectedMountain);
  const mountainsRef = useRef(mountains);
  const [hoveredMountain, setHoveredMountain] = useState<Mountain | null>(null);

  selectedRef.current = selectedMountain;
  mountainsRef.current = mountains;

  useEffect(() => {
    if (!containerRef.current || viewerRef.current) return;

    const imageryProvider = new UrlTemplateImageryProvider({
      url: "/cesium/Assets/Textures/NaturalEarthII/{z}/{x}/{reverseY}.jpg",
      credit: "Natural Earth II",
      maximumLevel: 2,
    });

    const viewer = new Viewer(containerRef.current, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: false,
      navigationHelpButton: false,
      sceneModePicker: false,
      selectionIndicator: false,
      timeline: false,
      scene3DOnly: true,
      shouldAnimate: false,
      baseLayer: new ImageryLayer(imageryProvider),
      terrainProvider: new EllipsoidTerrainProvider(),
      requestRenderMode: true,
      maximumRenderTimeChange: Number.POSITIVE_INFINITY,
      contextOptions: {
        webgl: {
          alpha: false,
          antialias: false,
          preserveDrawingBuffer: false,
          powerPreference: "low-power",
        },
      },
    });

    viewerRef.current = viewer;
    viewer.resolutionScale = Math.min(window.devicePixelRatio > 1 ? 0.75 : 1, 1);
    viewer.scene.globe.enableLighting = false;
    viewer.scene.globe.showGroundAtmosphere = false;
    viewer.scene.globe.baseColor = Color.fromCssColorString("#07100c");
    viewer.scene.highDynamicRange = false;
    viewer.scene.postProcessStages.fxaa.enabled = false;
    viewer.scene.fog.enabled = false;

    if (viewer.scene.skyAtmosphere) {
      viewer.scene.skyAtmosphere.hueShift = -0.12;
      viewer.scene.skyAtmosphere.saturationShift = -0.28;
      viewer.scene.skyAtmosphere.brightnessShift = -0.08;
    }

    viewer.camera.setView({
      destination: Cartesian3.fromDegrees(104.2, 34.5, 5200000),
      orientation: {
        heading: CesiumMath.toRadians(0),
        pitch: CesiumMath.toRadians(-48),
        roll: 0,
      },
    });

    const handler = new ScreenSpaceEventHandler(viewer.scene.canvas);

    handler.setInputAction((movement: ScreenSpaceEventHandler.PositionedEvent) => {
      const picked = viewer.scene.pick(movement.position);
      const id = picked?.id?.id;
      const mountain = mountainsRef.current.find((item) => item.id === id);
      if (mountain) {
        onSelectMountain(mountain);
        flyToMountain(viewer, mountain);
      }
    }, ScreenSpaceEventType.LEFT_CLICK);

    handler.setInputAction((movement: ScreenSpaceEventHandler.MotionEvent) => {
      const picked = viewer.scene.pick(movement.endPosition);
      const id = picked?.id?.id;
      const mountain = mountainsRef.current.find((item) => item.id === id) ?? null;
      setHoveredMountain(mountain);
      viewer.scene.canvas.style.cursor = mountain ? "pointer" : "grab";
    }, ScreenSpaceEventType.MOUSE_MOVE);

    return () => {
      handler.destroy();
      viewer.destroy();
      viewerRef.current = null;
    };
  }, [onSelectMountain]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.entities.removeAll();
    mountains.forEach((mountain) => {
      viewer.entities.add(createMountainEntity(mountain, mountain.id === selectedMountain.id));
    });
    viewer.scene.requestRender();
  }, [mountains, selectedMountain.id]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;
    flyToMountain(viewer, selectedMountain);
  }, [selectedMountain]);

  return (
    <div className="relative h-full min-h-[560px] overflow-hidden rounded-lg border border-white/12 bg-[#050b08] shadow-[0_24px_80px_rgba(0,0,0,0.42)]">
      <div ref={containerRef} className="cesium-mountain-map h-full w-full" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,transparent_0,rgba(5,11,8,0.10)_48%,rgba(5,11,8,0.72)_100%)]" />
      <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/12 bg-[#0b1510]/72 px-3 py-2 text-xs text-rice/70 backdrop-blur">
        拖拽旋转 · 滚轮缩放 · 右键/双指倾斜 · 点击山峰飞行
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-lg border border-trail/25 bg-[#0b1510]/74 px-4 py-3 text-rice shadow-xl backdrop-blur">
        <p className="text-xs uppercase tracking-[0.18em] text-trail">3D Mountain System</p>
        <p className="mt-1 font-serif text-xl">{selectedMountain.name}</p>
        <p className="mt-1 text-xs text-rice/58">
          {selectedMountain.province} · 海拔 {selectedMountain.altitude}m · {selectedMountain.difficulty}
        </p>
      </div>
      {hoveredMountain && (
        <div className="pointer-events-none absolute right-4 top-4 rounded-lg border border-white/12 bg-[#0b1510]/78 px-4 py-3 text-sm text-rice shadow-xl backdrop-blur">
          <p className="font-semibold">{hoveredMountain.name}</p>
          <p className="mt-1 text-xs text-rice/58">
            {hoveredMountain.province} · {hoveredMountain.altitude}m · {hoveredMountain.hiking.distanceKm}km
          </p>
        </div>
      )}
    </div>
  );
}

function flyToMountain(viewer: Viewer, mountain: Mountain) {
  const height = cameraHeightForMountain(mountain);
  const heading = CesiumMath.toRadians(mountain.camera?.heading ?? 18);
  const pitch = CesiumMath.toRadians(mountain.camera?.pitch ?? -46);

  viewer.camera.flyTo({
    destination: Cartesian3.fromDegrees(mountain.location.lng, mountain.location.lat, height),
    orientation: {
      heading,
      pitch,
      roll: 0,
    },
    duration: 1.25,
  });
}
