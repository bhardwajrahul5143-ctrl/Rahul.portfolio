"use client";

import dynamic from "next/dynamic";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { NebulaField } from "@/components/background/NebulaField";

const CosmicBackground = dynamic(
  () =>
    import("@/components/background/CosmicBackground").then((m) => m.CosmicBackground),
  { ssr: false }
);

export function BackgroundLayers() {
  return (
    <>
      <NebulaField />
      <CosmicBackground />
      <GrainOverlay />
    </>
  );
}
