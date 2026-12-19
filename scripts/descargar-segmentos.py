#!/usr/bin/env python3
"""Descarga los clips del plan: busca, puntúa candidatos y baja la ventana de 30 s.

Uso: descargar-segmentos.py [nivel ...]  (sin argumentos: todos)
Deja tmp/raw/seg-<nivel>-<clave>.mp4 y tmp/descargas.tsv con lo elegido.
"""
import csv
import json
import os
import re
import subprocess
import sys

ROOT = os.path.expanduser("~/workspace/kpop-iceberg-solistas")
YTDLP = os.path.expanduser("~/.local/bin/yt-dlp")
RAW = os.path.join(ROOT, "tmp/raw")
ENV = dict(os.environ, TMPDIR=os.path.join(ROOT, "tmp/ytdlp-tmp"))
os.makedirs(ENV["TMPDIR"], exist_ok=True)
os.makedirs(RAW, exist_ok=True)

OFICIALES = [
    "hybe labels", "yg entertainment", "smtown", "jyp entertainment", "1thek",
    "mnet k-pop", "kbs world", "sbs", "mbc", "edam entertainment", "officialpsy",
    "psyofficial", "blackpink", "bts", "bangtantv", "big hit", "bighit music",
    "theblacklabel", "lloud", "odd atelier", "blissoo", "rose", "jennierubyjane",
    "lalalalisa_m", "sooyaaa", "bbc news", "yonhap", "arirang", "p-nation",
    "more vision", "aomgofficial", "131online", "warner", "atlantic", "rca",
    "columbia", "starship", "fnc", "cube entertainment", "got7", "jungkook",
    "jimin", "v ", "taehyung", "iu official", "dlwlrma", "taeyeon", "baekhyun",
    "hwasa", "sunmi", "chungha", "g-dragon", "bigbang", "boa", "rain company",
    "lee hi", "jonghyun", "sulli", "goo hara", "jay park", "hyuna", "b.i",
    "seotaiji", "shannon", "juniel", "nc.a", "mnet", "show champion",
    "music bank", "inkigayo", "m countdown", "global citizen",
]

EVITAR = ["lyrics", "reaction", "cover", "teaser", "audio only", "sped up",
          "slowed", "karaoke", "instrumental", "fanmade", "fan made", "edit",
          "compilation", "moments", "fancam compilation", "tiktok"]


def buscar(query, n=6):
    cmd = [YTDLP, f"ytsearch{n}:{query}", "--flat-playlist",
           "--print", "%(id)s\t%(title)s\t%(channel)s\t%(duration)s",
           "--no-warnings"]
    r = subprocess.run(cmd, capture_output=True, text=True, env=ENV, timeout=120)
    out = []
    for line in r.stdout.strip().split("\n"):
        parts = line.split("\t")
        if len(parts) == 4:
            try:
                dur = int(float(parts[3]))
            except ValueError:
                dur = 0
            out.append({"id": parts[0], "title": parts[1], "channel": parts[2], "duration": dur})
    return out


def puntuar(cand, query):
    t = cand["title"].lower()
    c = cand["channel"].lower()
    score = 0
    if any(o in c for o in OFICIALES):
        score += 50
    if "official" in t or "m/v" in t or "mv" in t:
        score += 15
    if "live" in t or "performance" in t or "stage" in t:
        score += 8
    if "news" in t or "news" in c:
        score += 5
    palabras = [w for w in re.findall(r"[a-z0-9']+", query.lower()) if len(w) > 2]
    score += sum(4 for w in palabras if w in t)
    for e in EVITAR:
        if e in t:
            score -= 40
    d = cand["duration"]
    if 90 <= d <= 420:
        score += 10
    elif d < 45:
        score -= 30
    elif d > 900:
        score -= 10
    return score


def descargar(vid, ventana, destino):
    m = re.match(r"(\d+):(\d+)-(\d+):(\d+)", ventana)
    ini = int(m.group(1)) * 60 + int(m.group(2))
    fin = int(m.group(3)) * 60 + int(m.group(4))
    cmd = [YTDLP, "--download-sections", f"*{ini}-{fin}",
           "-f", "bv*[height<=1080]+ba/b[height<=1080]",
           "--merge-output-format", "mp4", "--no-warnings",
           "-o", destino, f"https://www.youtube.com/watch?v={vid}"]
    r = subprocess.run(cmd, capture_output=True, text=True, env=ENV, timeout=300)
    return r.returncode == 0 and os.path.exists(destino) and os.path.getsize(destino) > 50000


def main():
    niveles = sys.argv[1:] or None
    with open(os.path.join(ROOT, "segmentos.plan.tsv"), encoding="utf-8") as f:
        plan = list(csv.DictReader(f, delimiter="\t"))
    registro = []
    reg_path = os.path.join(ROOT, "tmp/descargas.tsv")
    if os.path.exists(reg_path):
        with open(reg_path, encoding="utf-8") as f:
            registro = list(csv.DictReader(f, delimiter="\t"))
    hechos = {r["clave"] for r in registro}
    for seg in plan:
        if niveles and seg["nivel"] not in niveles:
            continue
        if seg["clave"] in hechos:
            print(f"SKIP {seg['clave']} (ya descargado)")
            continue
        destino = os.path.join(RAW, f"seg-{seg['nivel']}-{seg['clave']}.mp4")
        cands = buscar(seg["busqueda_youtube"])
        if not cands:
            print(f"FALLO BUSQUEDA {seg['clave']}")
            continue
        cands.sort(key=lambda c: puntuar(c, seg["busqueda_youtube"]), reverse=True)
        ok = False
        for cand in cands[:3]:
            ventana = seg["ventana"]
            m = re.match(r"(\d+):(\d+)-(\d+):(\d+)", ventana)
            ini = int(m.group(1)) * 60 + int(m.group(2))
            if cand["duration"] and cand["duration"] < ini + 35:
                ini2 = max(0, cand["duration"] - 35)
                ventana = f"{ini2//60:02d}:{ini2%60:02d}-{(ini2+30)//60:02d}:{(ini2+30)%60:02d}"
            print(f"{seg['clave']}: intento {cand['id']} [{cand['channel']}] {cand['title'][:70]} ventana {ventana}")
            if descargar(cand["id"], ventana, destino):
                registro.append({
                    "nivel": seg["nivel"], "clave": seg["clave"], "id": cand["id"],
                    "titulo": cand["title"], "canal": cand["channel"],
                    "ventana": ventana, "archivo": os.path.basename(destino),
                })
                print(f"  OK -> {os.path.basename(destino)}")
                ok = True
                break
            else:
                print("  fallo descarga, siguiente candidato")
        if not ok:
            print(f"FALLO TOTAL {seg['clave']}")
        with open(reg_path, "w", encoding="utf-8", newline="") as f:
            w = csv.DictWriter(f, fieldnames=["nivel", "clave", "id", "titulo", "canal", "ventana", "archivo"], delimiter="\t")
            w.writeheader()
            w.writerows(registro)
    print(f"Descargados: {len(registro)}")


if __name__ == "__main__":
    main()
