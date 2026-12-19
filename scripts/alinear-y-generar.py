#!/usr/bin/env python3
"""Alinea guion <-> Whisper (texto del guion como verdad, Whisper solo tiempos),
genera src/escenas.ts con tiempos exactos, el SRT y la lista de cortes de clips."""
import difflib
import json
import re
import unicodedata

DURACIONES_ESCENA = [24, 33, 32, 37, 34, 35, 37, 36, 34, 41]
TOTAL = sum(DURACIONES_ESCENA)  # 343
INICIOS_ESCENA = []
acc = 0
for d in DURACIONES_ESCENA:
    INICIOS_ESCENA.append(acc)
    acc += d

TEXTOS = [
    "audio/textos/01-intro.txt", "audio/textos/02-nivel1.txt", "audio/textos/03-nivel2.txt",
    "audio/textos/04-nivel3.txt", "audio/textos/05-nivel4.txt", "audio/textos/06-nivel5.txt",
    "audio/textos/07-nivel6.txt", "audio/textos/08-nivel7.txt", "audio/textos/09-nivel8.txt",
    "audio/textos/10-nivel9.txt",
]

# (archivo, etiqueta, ancla: primera palabra del tramo narrado; None = inicio de escena)
SEGMENTOS = {
    0: [("seg-intro-escenario-solista.mp4", "El iceberg de los solistas", None)],
    1: [("seg-n1-psy-gangnam.mp4", "PSY · Gangnam Style", None),
        ("seg-n1-jungkook-seven.mp4", "Jungkook · Seven", "Jungkook,"),
        ("seg-n1-lisa-rockstar.mp4", "Lisa · Rockstar", "Lisa,"),
        ("seg-n1-jennie-solo.mp4", "Jennie · SOLO", "Jennie,")],
    2: [("seg-n2-jimin-likecrazy.mp4", "Jimin · Like Crazy", None),
        ("seg-n2-rose-apt.mp4", "Rosé · APT.", "Rosé,"),
        ("seg-n2-v-slowdancing.mp4", "V · Layover", "V"),
        ("seg-n2-jisoo-flower.mp4", "Jisoo · Flower", "Jisoo")],
    3: [("seg-n3-iu-celebrity.mp4", "IU", None),
        ("seg-n3-taeyeon-i.mp4", "Taeyeon · I", "Taeyeon,"),
        ("seg-n3-baekhyun-candy.mp4", "Baekhyun · Delight", "Baekhyun,"),
        ("seg-n3-hwasa-maria.mp4", "Hwasa · Maria", "Hwasa,"),
        ("seg-n3-sunmi-gashina.mp4", "Sunmi · Gashina", "Sunmi,"),
        ("seg-n3-chungha-gottago.mp4", "Chungha · Gotta Go", "Chungha,")],
    4: [("seg-n4-seotaiji-iknow.mp4", "Seo Taiji · 1992", None),
        ("seg-n4-boa-japon.mp4", "BoA · Japón 2002", "BoA"),
        ("seg-n4-rain-itsraining.mp4", "Rain · It's Raining", "Rain,"),
        ("seg-n4-hyori-10minutes.mp4", "Lee Hyori · 10 Minutes", "Lee"),
        ("seg-n4-gdragon-heartbreaker.mp4", "G-Dragon · Heartbreaker", "G-Dragon,")],
    5: [("seg-n5-rose-ontheground.mp4", "Rosé · On The Ground", None),
        ("seg-n5-bp-contratos.mp4", "BLACKPINK y YG", "Los"),
        ("seg-n5-jennie-oa.mp4", "Jennie · Odd Atelier", "cada"),
        ("seg-n5-got7-encore.mp4", "GOT7 · Encore", "La"),
        ("seg-n5-iu-puro.mp4", "IU, solista pura", "frente")],
    6: [("seg-n6-akgae-guerra.mp4", "Fans akgae", None),
        ("seg-n6-ventas-examen.mp4", "Ventas de la semana 1", "Las"),
        ("seg-n6-comparacion-grupo.mp4", "Solista vs. grupo", "si"),
        ("seg-n6-escenario-solo.mp4", "Solo en el escenario", "En"),
        ("seg-n6-sasaengs-acoso.mp4", "Sasaengs", "presión")],
    7: [("seg-n7-seungri-burningsun.mp4", "Seungri · Burning Sun", None),
        ("seg-n7-jessica-fly.mp4", "Jessica · Fly", "Jessica"),
        ("seg-n7-jaypark-mommae.mp4", "Jay Park", "Jay"),
        ("seg-n7-hyuna-cube.mp4", "HyunA", "HyunA"),
        ("seg-n7-bi-waterfall.mp4", "B.I · Waterfall", "B.I")],
    8: [("seg-n8-jonghyun-sheis.mp4", "Jonghyun · She Is", None),
        ("seg-n8-sulli-goblin.mp4", "Sulli · Goblin", "Sulli"),
        ("seg-n8-goohara-chocochip.mp4", "Goo Hara", "Goo"),
        ("seg-n8-iu-lovepoem.mp4", "IU · Love Poem", "La")],
    9: [("seg-n9-kimsungjae-1995.mp4", "Kim Sung-jae · 1995", None),
        ("seg-n9-juniel-illailla.mp4", "Juniel · illa illa", "Juniel"),
        ("seg-n9-shannon-daybreakrain.mp4", "Shannon Williams", "Shannon"),
        ("seg-n9-nca-comingsoon.mp4", "NC.A", "NC.A"),
        ("seg-n9-leehi-breathe.mp4", "Lee Hi · Breathe", "Lee")],
}

ESCENAS_META = [
    (0, "EL ICEBERG DE LOS SOLISTAS", "De la superficie al fondo", "9 niveles · un solo nombre en el cartel", "#7dd3fc"),
    (1, "NIVEL 1", "La superficie", "PSY · Jungkook · Lisa · Jennie", "#38bdf8"),
    (2, "NIVEL 2", "Bajo la superficie", "Jimin · Rosé · V · Jisoo", "#0ea5e9"),
    (3, "NIVEL 3", "Lo que conocen los fans", "IU · Taeyeon · Baekhyun · Hwasa", "#3b82f6"),
    (4, "NIVEL 4", "Las leyendas", "Seo Taiji · BoA · Rain · G-Dragon", "#6366f1"),
    (5, "NIVEL 5", "El sistema", "Graduación · contratos · sellos propios", "#8b5cf6"),
    (6, "NIVEL 6", "El precio de ir solo", "Akgae · ventas · sasaengs", "#a855f7"),
    (7, "NIVEL 7", "Escándalos y caídas", "Burning Sun · salidas · renacimientos", "#ef4444"),
    (8, "NIVEL 8", "El costo humano", "Jonghyun · Sulli · Goo Hara", "#f43f5e"),
    (9, "NIVEL 9", "El fondo", "Casos sin resolver y nombres olvidados", "#facc15"),
]


def norm(w):
    w = unicodedata.normalize("NFD", w.lower())
    w = "".join(c for c in w if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]", "", w)


# Palabras del guion por escena
escenas_palabras = []
for ruta in TEXTOS:
    texto = open(ruta, encoding="utf-8").read().strip()
    escenas_palabras.append(texto.split())

guion = [w for e in escenas_palabras for w in e]
whisper = json.load(open("audio/whisper-palabras.json", encoding="utf-8"))["palabras"]
gw = [norm(w) for w in guion]
ww = [norm(p["t"]) for p in whisper]

sm = difflib.SequenceMatcher(a=gw, b=ww, autojunk=False)
tiempos = [None] * len(guion)  # (inicio, fin) por palabra del guion
iguales = reemplazos = 0
for tag, i1, i2, j1, j2 in sm.get_opcodes():
    if tag == "equal":
        for k in range(i2 - i1):
            tiempos[i1 + k] = (whisper[j1 + k]["inicio"], whisper[j1 + k]["fin"])
            iguales += 1
    elif tag == "replace":
        n = min(i2 - i1, j2 - j1)
        for k in range(n):
            tiempos[i1 + k] = (whisper[j1 + k]["inicio"], whisper[j1 + k]["fin"])
            reemplazos += 1
        # palabras del guion sin pareja: interpolar entre vecinos
        for k in range(n, i2 - i1):
            tiempos[i1 + k] = None
    elif tag == "delete":
        pass  # quedan None, se interpolan abajo

# Interpolar huecos
for i in range(len(tiempos)):
    if tiempos[i] is None:
        prev = next((tiempos[j][1] for j in range(i - 1, -1, -1) if tiempos[j]), 0.0)
        nxt = next((tiempos[j][0] for j in range(i + 1, len(tiempos)) if tiempos[j]), TOTAL)
        tiempos[i] = (prev, nxt)
        reemplazos += 0  # hueco interpolado, no cuenta como igual

# Forzar monotonía suave
for i in range(1, len(tiempos)):
    if tiempos[i][0] < tiempos[i - 1][0]:
        tiempos[i] = (tiempos[i - 1][0], max(tiempos[i][1], tiempos[i - 1][0] + 0.05))

print(f"guion {len(guion)} palabras | whisper {len(whisper)} | iguales {iguales} ({100*iguales/len(guion):.1f}%) | reemplazos {reemplazos}")

json.dump({"times": [{"t": guion[i], "inicio": tiempos[i][0], "fin": tiempos[i][1]} for i in range(len(guion))],
           "iguales": iguales, "total": len(guion)}, open("audio/alineacion.json", "w"), ensure_ascii=False, indent=1)

# Índices globales por escena
offsets = []
acc = 0
for e in escenas_palabras:
    offsets.append(acc)
    acc += len(e)

escenas_out = []
cortes = []
for nivel, etiqueta, nombre, dato, color in ESCENAS_META:
    palabras_escena = escenas_palabras[nivel]
    off = offsets[nivel]
    inicio_escena = float(INICIOS_ESCENA[nivel])
    fin_escena = float(INICIOS_ESCENA[nivel] + DURACIONES_ESCENA[nivel])
    segs = SEGMENTOS[nivel]
    # índices de palabra inicial de cada segmento
    idxs = []
    cursor = 0
    for archivo, etq, ancla in segs:
        if ancla is None:
            idxs.append(0)
            cursor = 1
        else:
            found = None
            for j in range(cursor, len(palabras_escena)):
                if palabras_escena[j] == ancla or norm(palabras_escena[j]) == norm(ancla):
                    found = j
                    break
            assert found is not None, f"ancla no encontrada nivel {nivel}: {ancla} en {palabras_escena[cursor:cursor+8]}"
            idxs.append(found)
            cursor = found + 1
    # tiempos absolutos de inicio
    inicios = []
    for k, idx in enumerate(idxs):
        if k == 0:
            inicios.append(inicio_escena)
        else:
            inicios.append(tiempos[off + idx][0])
    # duración mínima 1.5 s adelantando el inicio sin pisar la última palabra anterior (+0.35)
    for k in range(len(segs) - 1, 0, -1):
        fin_seg = inicios[k + 1] if k + 1 < len(segs) else fin_escena
        if fin_seg - inicios[k] < 1.5:
            suelo = tiempos[off + idxs[k] - 1][0] + 0.35
            inicios[k] = max(suelo, fin_seg - 1.5)
    segmentos_out = []
    for k, (archivo, etq, ancla) in enumerate(segs):
        ini = inicios[k]
        fin = inicios[k + 1] if k + 1 < len(segs) else fin_escena
        dur = fin - ini
        w_ini = idxs[k]
        w_fin = idxs[k + 1] if k + 1 < len(segs) else len(palabras_escena)
        pals = []
        for j in range(w_ini, w_fin):
            rel = max(0.0, tiempos[off + j][0] - ini)
            pals.append({"t": palabras_escena[j], "inicio": round(rel, 3)})
        segmentos_out.append({
            "archivo": archivo,
            "duracionSeg": round(dur, 3),
            "etiqueta": etq,
            "texto": " ".join(palabras_escena[w_ini:w_fin]),
            "palabras": pals,
            **({"vertical": True} if archivo == "seg-n6-sasaengs-acoso.mp4" else {}),
        })
        cortes.append((archivo, round(dur, 3)))
        print(f"N{nivel} {archivo} ini {ini:.2f} dur {dur:.2f} palabras {w_fin-w_ini}")
    escenas_out.append({
        "nivel": nivel, "etiqueta": etiqueta, "nombre": nombre, "dato": dato,
        "color": color, "duracionSeg": DURACIONES_ESCENA[nivel], "segmentos": segmentos_out,
    })

with open("tmp/cortes.tsv", "w") as f:
    for a, d in cortes:
        f.write(f"{a}\t{d}\n")

ts = """// Generado con tiempos exactos de Whisper (faster-whisper small) sobre la
// narración sin música. Texto del guion como verdad; Whisper solo aporta tiempos.
export const FPS = 30;
export const DURACION_TOTAL_SEG = %d;

export interface Palabra {
  t: string;
  inicio: number;
}

export interface Segmento {
  archivo: string;
  duracionSeg: number;
  etiqueta: string;
  texto: string;
  palabras: Palabra[];
  vertical?: boolean;
}

export interface Escena {
  nivel: number;
  etiqueta: string;
  nombre: string;
  dato: string;
  color: string;
  duracionSeg: number;
  segmentos: Segmento[];
}

export const ESCENAS: Escena[] = %s;
""" % (TOTAL, json.dumps(escenas_out, ensure_ascii=False, indent=2))
open("src/escenas.ts", "w", encoding="utf-8").write(ts)

# SRT: cues de <=7 palabras, corte en puntuación, sin solapes
def fmt(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

cues = []
cur = []
for i, w in enumerate(guion):
    cur.append(i)
    if len(cur) >= 7 or w.endswith((".", ",", ";", ":", "?", "!")) and len(cur) >= 3:
        cues.append(cur)
        cur = []
if cur:
    cues.append(cur)

lineas = []
for n, cue in enumerate(cues, 1):
    ini = tiempos[cue[0]][0]
    fin = tiempos[cue[-1]][1]
    if n < len(cues):
        fin = min(fin, tiempos[cues[n][0]][0])
    fin = max(fin, ini + 0.4)
    if n < len(cues):
        fin = min(fin, tiempos[cues[n][0]][0])
    texto = " ".join(guion[i] for i in cue)
    lineas.append(f"{n}\n{fmt(ini)} --> {fmt(fin)}\n{texto}\n")

srt = "\n".join(lineas)
open("/home/hatch/workspace/your_files/iceberg-solistas-subtitulos.srt", "w", encoding="utf-8").write(srt)
# verificar solapes
prev_fin = -1
errores = 0
for n, cue in enumerate(cues):
    ini = tiempos[cue[0]][0]
    if ini < prev_fin - 1e-9:
        errores += 1
    prev_fin = tiempos[cue[-1]][1] if n == len(cues) - 1 else min(tiempos[cue[-1]][1], tiempos[cues[n + 1][0]][0])
print(f"SRT: {len(cues)} cues, errores de solape: {errores}")
print("escenas.ts y cortes.tsv generados")
