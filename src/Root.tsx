import React from "react";
import { Composition } from "remotion";
import { KpopIcebergSolistas } from "./KpopIcebergSolistas";
import { DURACION_TOTAL_SEG, FPS } from "./escenas";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="KpopIcebergSolistas"
      component={KpopIcebergSolistas}
      durationInFrames={DURACION_TOTAL_SEG * FPS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
