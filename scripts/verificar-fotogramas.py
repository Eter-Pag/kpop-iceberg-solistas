#!/usr/bin/env python3
"""Extrae 3 fotogramas por clip (2 s, 15 s, 28 s) y arma una hoja por nivel.

Uso: verificar-fotogramas.py [nivel ...]
Hojas en tmp/hoja-<nivel>.jpg con etiqueta de clave sobre cada fila.
"""
import csv
import os
import subprocess
import sys

from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.expanduser("~/workspace/kpop-iceberg-solistas")
RAW = os.path.join(ROOT, "tmp/raw")
FRAMES = os.path.join(ROOT, "tmp/frames")
os.makedirs(FRAMES, exist_ok=True)
F_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def fotograma(video, seg, salida):
    r = subprocess.run(
        ["ffmpeg", "-y", "-ss", str(seg), "-i", video, "-frames:v", "1",
         "-vf", "scale=480:-1", "-q:v", "4", salida],
        capture_output=True, timeout=60)
    return r.returncode == 0 and os.path.exists(salida)


def main():
    niveles = sys.argv[1:] or None
    with open(os.path.join(ROOT, "tmp/descargas.tsv"), encoding="utf-8") as f:
        regs = list(csv.DictReader(f, delimiter="\t"))
    por_nivel = {}
    for r in regs:
        if niveles and r["nivel"] not in niveles:
            continue
        por_nivel.setdefault(r["nivel"], []).append(r)
    fuente = ImageFont.truetype(F_BOLD, 30)
    for nivel, lista in por_nivel.items():
        filas = []
        for r in lista:
            video = os.path.join(RAW, r["archivo"])
            imgs = []
            for seg in (2, 15, 28):
                salida = os.path.join(FRAMES, f"{r['clave']}-{seg}.jpg")
                if fotograma(video, seg, salida):
                    imgs.append(Image.open(salida))
            if imgs:
                filas.append((r["clave"], imgs))
        if not filas:
            continue
        fw = max(im.width for _, imgs in filas for im in imgs)
        fh = max(im.height for _, imgs in filas for im in imgs)
        hoja = Image.new("RGB", (fw * 3, (fh + 44) * len(filas)), (10, 10, 16))
        d = ImageDraw.Draw(hoja)
        for i, (clave, imgs) in enumerate(filas):
            y = i * (fh + 44)
            d.text((8, y + 6), clave, font=fuente, fill=(250, 204, 21))
            for j, im in enumerate(imgs):
                hoja.paste(im, (j * fw, y + 44))
        salida = os.path.join(ROOT, "tmp", f"hoja-{nivel}.jpg")
        hoja.save(salida, quality=85)
        print(salida, hoja.size, f"{len(filas)} clips")


if __name__ == "__main__":
    main()
