import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { ESCENAS, FPS, type Escena, type Segmento } from "./escenas";

const ChartIntro: React.FC = () => {
  const frame = useCurrentFrame();
  // La imagen del iceberg es larga (1920x8889): llena el ancho de la
  // pantalla y la cámara baja recorriéndola durante 12 s, con una
  // pausa breve al inicio y al final.
  const ALTO_IMAGEN = 8889;
  const y = interpolate(
    frame,
    [0, 0.6 * FPS, 11.2 * FPS, 12 * FPS],
    [0, 0, -(ALTO_IMAGEN - 1080), -(ALTO_IMAGEN - 1080)],
    { extrapolateRight: "clamp" }
  );
  const opacidad = interpolate(frame, [11.2 * FPS, 12 * FPS], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pop = spring({ frame: frame - 45, fps: FPS, config: { damping: 120 } });
  const escala = interpolate(pop, [0, 1], [0.6, 1]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#04101f", opacity: opacidad, overflow: "hidden" }}>
      <Img
        src={staticFile("iceberg-chart.png")}
        style={{
          width: 1920,
          height: ALTO_IMAGEN,
          position: "absolute",
          left: 0,
          top: y,
          objectFit: "cover",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(2,8,20,0.75) 0%, rgba(2,8,20,0) 30%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          right: 56,
          top: 44,
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <div
          style={{
            color: "#ffffff",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 60,
            fontWeight: 800,
            textShadow: "0 3px 14px rgba(0,0,0,0.8)",
            backgroundColor: "rgba(2,8,20,0.6)",
            borderRadius: 999,
            padding: "16px 44px",
            transform: `scale(${escala})`,
          }}
        >
          Hoy bajamos hasta el fondo
        </div>
      </div>
    </AbsoluteFill>
  );
};

const SplashNivel: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = Math.round(1.4 * FPS);
  if (frame > dur) return null;
  const entrada = spring({ frame, fps, config: { damping: 140 } });
  const escala = interpolate(entrada, [0, 1], [1.6, 1]);
  const opacidad = interpolate(frame, [dur - 10, dur], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "rgba(2,8,20,0.72)",
        justifyContent: "center",
        alignItems: "center",
        opacity: opacidad,
      }}
    >
      <div
        style={{
          transform: `scale(${escala})`,
          textAlign: "center",
          fontFamily: "Arial, Helvetica, sans-serif",
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: escena.color, letterSpacing: 8 }}>
          NIVEL {escena.nivel}
        </div>
        <div style={{ fontSize: 96, fontWeight: 900, color: "#ffffff", marginTop: 10 }}>
          {escena.nombre}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Ficha: React.FC<{ escena: Escena }> = ({ escena }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame: frame - Math.round(1.2 * FPS), fps, config: { damping: 200 } });
  const x = interpolate(entrada, [0, 1], [-700, 0]);
  const opacidad = interpolate(frame, [Math.round(1.2 * FPS), Math.round(1.6 * FPS)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 56,
        bottom: 150,
        transform: `translateX(${x}px)`,
        opacity: opacidad,
        backgroundColor: "rgba(6,14,28,0.85)",
        borderLeft: `10px solid ${escena.color}`,
        borderRadius: 18,
        padding: "22px 30px",
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
        maxWidth: 780,
      }}
    >
      <div style={{ fontSize: 30, fontWeight: 700, color: escena.color, letterSpacing: 2 }}>
        {escena.etiqueta}
      </div>
      <div style={{ fontSize: 52, fontWeight: 800, lineHeight: 1.05, marginTop: 4 }}>
        {escena.nombre}
      </div>
      <div style={{ fontSize: 26, marginTop: 8, color: "#dbeafe", lineHeight: 1.3 }}>
        {escena.dato}
      </div>
    </div>
  );
};

const Medidor: React.FC<{ nivel: number }> = ({ nivel }) => {
  const frame = useCurrentFrame();
  const progreso = interpolate(frame, [0, 24], [0, 1], { extrapolateRight: "clamp" });
  const alto = 760;
  const y = ((nivel - 1) / 8) * alto * progreso;
  return (
    <div style={{ position: "absolute", right: 48, top: 160, width: 26, height: alto }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 13,
          background:
            "linear-gradient(to bottom, #7dd3fc 0%, #38bdf8 18%, #2563eb 45%, #1e3a8a 70%, #020617 100%)",
          opacity: 0.9,
        }}
      />
      {Array.from({ length: 9 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: (i / 8) * alto - 3,
            left: -6,
            width: 38,
            height: 6,
            borderRadius: 3,
            backgroundColor: i + 1 === nivel ? "#ffffff" : "rgba(255,255,255,0.35)",
          }}
        />
      ))}
      <div
        style={{
          position: "absolute",
          top: y - 14,
          left: -11,
          width: 48,
          height: 28,
          borderRadius: 14,
          backgroundColor: "#ffffff",
          boxShadow: "0 0 18px rgba(255,255,255,0.8)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: y - 16,
          right: 44,
          color: "#ffffff",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 34,
          fontWeight: 800,
          textShadow: "0 2px 8px rgba(0,0,0,0.7)",
          whiteSpace: "nowrap",
        }}
      >
        NIVEL {nivel}
      </div>
    </div>
  );
};

const EtiquetaSegmento: React.FC<{ texto: string; color: string }> = ({ texto, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrada = spring({ frame, fps, config: { damping: 150 } });
  const escala = interpolate(entrada, [0, 1], [0.7, 1]);
  const opacidad = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        top: 54,
        left: 56,
        transform: `scale(${escala})`,
        transformOrigin: "left top",
        opacity: opacidad,
        backgroundColor: "rgba(6,14,28,0.85)",
        border: `3px solid ${color}`,
        borderRadius: 999,
        padding: "12px 30px",
        color: "#ffffff",
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 38,
        fontWeight: 800,
        letterSpacing: 1,
      }}
    >
      {texto}
    </div>
  );
};

const Subtitulos: React.FC<{ segmento: Segmento; color: string; desdeFrame?: number }> = ({
  segmento,
  color,
  desdeFrame = 0,
}) => {
  const frame = useCurrentFrame();
  if (frame < desdeFrame) return null;
  // Tiempos exactos por palabra medidos con Whisper sobre la narración.
  const palabras = segmento.palabras.map((p) => p.t);
  const t = frame / FPS;
  let indice = 0;
  for (let i = 0; i < segmento.palabras.length; i++) {
    if (segmento.palabras[i].inicio <= t) indice = i;
    else break;
  }
  const grupo = 5;
  const inicioGrupo = Math.floor(indice / grupo) * grupo;
  const visibles = palabras.slice(inicioGrupo, inicioGrupo + grupo);
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 42,
        display: "flex",
        justifyContent: "center",
        gap: 26,
        fontFamily: "Arial, Helvetica, sans-serif",
        fontSize: 52,
        fontWeight: 900,
        textShadow: "0 3px 0 rgba(0,0,0,0.9), 0 0 18px rgba(0,0,0,0.6)",
      }}
    >
      {visibles.map((p, i) => {
        const activa = inicioGrupo + i === indice;
        return (
          <span
            key={i}
            style={{
              color: activa ? color : "#ffffff",
              transform: activa ? "scale(1.05)" : "scale(1)",
              display: "inline-block",
            }}
          >
            {p}
          </span>
        );
      })}
    </div>
  );
};

const Toma: React.FC<{ segmento: Segmento; indice: number; nivel: number }> = ({
  segmento,
  indice,
  nivel,
}) => {
  const frame = useCurrentFrame();
  const duracionFrames = Math.max(1, Math.round(segmento.duracionSeg * FPS));
  const modo = indice % 4;
  const zoomIn = interpolate(frame, [0, duracionFrames], [1.02, 1.14]);
  const zoomOut = interpolate(frame, [0, duracionFrames], [1.14, 1.02]);
  const panX = interpolate(frame, [0, duracionFrames], [-30, 30]);
  const punch = interpolate(frame, [0, 10, duracionFrames], [1.18, 1.06, 1.1], {
    extrapolateRight: "clamp",
  });
  const escala = modo === 0 ? zoomIn : modo === 1 ? zoomOut : modo === 2 ? 1.1 : punch;
  const x = modo === 2 ? panX : 0;
  const tinte = 0.06 + nivel * 0.022;
  if (segmento.vertical) {
    // Clip vertical: se usa vertical y grande (altura completa, centrado),
    // sin fondo desenfocado ni estirarlo a horizontal.
    return (
      <AbsoluteFill style={{ backgroundColor: "#04101f", alignItems: "center" }}>
        <OffthreadVideo
          src={staticFile(`segmentos/${segmento.archivo}`)}
          muted
          style={{
            height: "100%",
            width: "auto",
            transform: `scale(${escala})`,
          }}
        />
        <AbsoluteFill style={{ backgroundColor: `rgba(8,30,70,${tinte})` }} />
        <AbsoluteFill
          style={{
            background:
              "linear-gradient(to top, rgba(2,8,20,0.6) 0%, rgba(2,8,20,0) 38%)",
          }}
        />
      </AbsoluteFill>
    );
  }
  return (
    <AbsoluteFill style={{ backgroundColor: "#04101f" }}>
      <OffthreadVideo
        src={staticFile(`segmentos/${segmento.archivo}`)}
        muted
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${escala}) translateX(${x}px)`,
        }}
      />
      <AbsoluteFill style={{ backgroundColor: `rgba(8,30,70,${tinte})` }} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to top, rgba(2,8,20,0.6) 0%, rgba(2,8,20,0) 38%)",
        }}
      />
    </AbsoluteFill>
  );
};

const EscenaComp: React.FC<{ escena: Escena }> = ({ escena }) => {
  let acumulado = 0;
  return (
    <AbsoluteFill>
      {escena.segmentos.map((seg, i) => {
        const desde = Math.round(acumulado * FPS);
        acumulado += seg.duracionSeg;
        const dur = Math.round(seg.duracionSeg * FPS);
        return (
          <Sequence key={i} from={desde} durationInFrames={dur}>
            <Toma segmento={seg} indice={i} nivel={escena.nivel} />
            {escena.nivel === 0 ? (
              <Sequence from={12 * FPS}>
                <EtiquetaSegmento texto={seg.etiqueta} color={escena.color} />
              </Sequence>
            ) : (
              <EtiquetaSegmento texto={seg.etiqueta} color={escena.color} />
            )}
            <Subtitulos
              segmento={seg}
              color={escena.color}
              desdeFrame={escena.nivel === 0 ? 12 * FPS : 0}
            />
          </Sequence>
        );
      })}
      {escena.nivel === 0 ? <ChartIntro /> : null}
      {escena.nivel > 0 ? <SplashNivel escena={escena} /> : null}
      {escena.nivel === 0 ? (
        <Sequence from={12 * FPS}>
          <Ficha escena={escena} />
        </Sequence>
      ) : (
        <Ficha escena={escena} />
      )}
      {escena.nivel > 0 ? <Medidor nivel={escena.nivel} /> : null}
    </AbsoluteFill>
  );
};

export const KpopIcebergSolistas: React.FC = () => {
  let acumulado = 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#04101f" }}>
      {ESCENAS.map((escena, i) => {
        const desde = acumulado;
        acumulado += escena.duracionSeg * FPS;
        return (
          <Sequence key={i} from={desde} durationInFrames={escena.duracionSeg * FPS}>
            <EscenaComp escena={escena} />
            {escena.nivel > 0 ? (
              <Audio src={staticFile("sfx/whoosh.mp3")} volume={0.5} />
            ) : null}
            {escena.nivel >= 7 ? (
              <Sequence from={6}>
                <Audio src={staticFile("sfx/impacto.mp3")} volume={0.55} />
              </Sequence>
            ) : null}
          </Sequence>
        );
      })}
      <Audio src={staticFile("audio/narracion.mp3")} />
    </AbsoluteFill>
  );
};
