#!/usr/bin/env python3
"""Crea la imagen larga del iceberg de solistas (1920x8889) y la referencia de intro.

Fondo: parte superior del fondo ancho del iceberg anterior (cielo + superficie)
fundida con la textura submarina alta y oscurecimiento progresivo con la
profundidad. Texto clásico centrado, números grandes en color por nivel.
"""
import os

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = os.path.expanduser("~/workspace/kpop-iceberg-solistas")
PREV = os.path.expanduser("~/workspace/kpop-iceberg/tmp")
W, H = 1920, 8889

F_BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
F_REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

COLORES = {
    1: (56, 189, 248), 2: (14, 165, 233), 3: (59, 130, 246), 4: (99, 102, 241),
    5: (139, 92, 246), 6: (168, 85, 247), 7: (239, 68, 68), 8: (244, 63, 94),
    9: (250, 204, 21),
}

NIVELES = [
    (1, "LA SUPERFICIE", ["PSY · Jungkook · Lisa · Jennie", "Los solistas que conoce todo el planeta"]),
    (2, "BAJO LA SUPERFICIE", ["Jimin · Rosé · V · Jisoo", "Estrellas mundiales que empezaron en grupos"]),
    (3, "LO QUE CONOCEN LOS FANS", ["IU · Taeyeon · Baekhyun", "Hwasa · Sunmi · Chungha"]),
    (4, "LAS LEYENDAS", ["Seo Taiji · BoA · Rain", "Lee Hyori · G-Dragon"]),
    (5, "EL SISTEMA", ["El debut solista como graduación", "Contratos · Sellos propios · La maldición de los 7 años"]),
    (6, "EL PRECIO DE IR SOLO", ["Fans akgae · Ventas como examen", "La soledad del escenario · Sasaengs"]),
    (7, "ESCÁNDALOS Y CAÍDAS", ["Seungri · Jessica · Jay Park", "HyunA · B.I"]),
    (8, "EL COSTO HUMANO", ["Jonghyun · Sulli · Goo Hara", "Salud mental · Love Poem"]),
    (9, "EL FONDO", ["Kim Sung-jae, caso sin resolver", "Juniel · Shannon · NC.A · Lee Hi"]),
]


def fondo():
    ancho = Image.open(os.path.join(PREV, "media-generation-photorealistic-wide-cinematic-0-c2934d11-52c3-4130-8648-2b30057ed394.webp")).convert("RGB")
    bajo = Image.open(os.path.join(PREV, "media-generation-tall-vertical-underwater-photo-0-419cb393-e550-40e6-998e-f4df65eaf102.webp")).convert("RGB")
    # Parte superior: cielo + superficie del fondo ancho, a ancho completo
    top = ancho.resize((W, int(W * ancho.height / ancho.width)), Image.LANCZOS)
    top = top.crop((0, 0, W, 1500))
    # Parte submarina: textura alta escalada a ancho completo y estirada al resto
    resto = H - 1500
    under = bajo.resize((W, resto), Image.LANCZOS)
    canvas = Image.new("RGB", (W, H))
    canvas.paste(top, (0, 0))
    canvas.paste(under, (0, 1500))
    # Fundido en la unión (1500 ± 250)
    franja = canvas.crop((0, 1250, W, 1750)).filter(ImageFilter.GaussianBlur(30))
    mascara = Image.new("L", (W, 500), 0)
    md = ImageDraw.Draw(mascara)
    for y in range(500):
        md.line([(0, y), (W, y)], fill=int(255 * (y / 500)))
    canvas.paste(franja, (0, 1250), mascara)
    # Oscurecimiento progresivo con la profundidad + tinte azul profundo
    overlay = Image.new("RGB", (W, H), (2, 10, 26))
    alpha = Image.new("L", (W, H), 0)
    ad = ImageDraw.Draw(alpha)
    for y in range(H):
        t = max(0.0, (y - 1200) / (H - 1200))
        ad.line([(0, y), (W, y)], fill=int(210 * (t ** 1.4)))
    canvas = Image.composite(overlay, canvas, alpha)
    return canvas


def texto_centrado(draw, y, texto, fuente, color, sombra=True):
    bbox = draw.textbbox((0, 0), texto, font=fuente)
    tw = bbox[2] - bbox[0]
    x = (W - tw) // 2
    if sombra:
        draw.text((x + 4, y + 4), texto, font=fuente, fill=(0, 0, 0))
    draw.text((x, y), texto, font=fuente, fill=color)
    return bbox[3] - bbox[1]


def main():
    img = fondo()
    d = ImageDraw.Draw(img)
    f_titulo = ImageFont.truetype(F_BOLD, 150)
    f_sub = ImageFont.truetype(F_BOLD, 74)
    f_num = ImageFont.truetype(F_BOLD, 300)
    f_nombre = ImageFont.truetype(F_BOLD, 96)
    f_items = ImageFont.truetype(F_REG, 62)
    y = 240
    y += texto_centrado(d, y, "EL ICEBERG", f_titulo, (255, 255, 255)) + 30
    y += texto_centrado(d, y, "DE LOS SOLISTAS DEL K-POP", f_sub, (186, 230, 253)) + 40
    y += texto_centrado(d, y, "9 niveles · de PSY al fondo", f_items, (224, 242, 254)) + 160
    alto_nivel = (H - y - 260) // 9
    for num, nombre, items in NIVELES:
        color = COLORES[num]
        y_num = y + 20
        # Número grande a la izquierda del bloque centrado
        bbox = d.textbbox((0, 0), str(num), font=f_num)
        nw = bbox[2] - bbox[0]
        texto_centrado(d, y_num, str(num), f_num, color)
        y += 330
        y += texto_centrado(d, y, nombre, f_nombre, (255, 255, 255)) + 26
        for item in items:
            y += texto_centrado(d, y, item, f_items, (226, 232, 240)) + 16
        # línea separadora
        y += 30
        d.line([(W // 2 - 320, y), (W // 2 + 320, y)], fill=color, width=6)
        y = y_num + alto_nivel
    img.save(os.path.join(ROOT, "public/iceberg-chart.png"))
    print("public/iceberg-chart.png", img.size)

    # Referencia de intro: tres momentos del descenso (16:9)
    alto_vista = int(W * 9 / 16)
    momentos = [
        (0, "Segundo 1 · la superficie"),
        ((H - alto_vista) // 2, "Segundo 6 · bajando"),
        (H - alto_vista, "Segundo 11 · el fondo"),
    ]
    f_cap = ImageFont.truetype(F_BOLD, 54)
    ref = Image.new("RGB", (W, (alto_vista + 110) * 3), (4, 16, 31))
    rd = ImageDraw.Draw(ref)
    for i, (yy, cap) in enumerate(momentos):
        vista = img.crop((0, yy, W, yy + alto_vista))
        ref.paste(vista, (0, i * (alto_vista + 110)))
        rd.text((40, i * (alto_vista + 110) + alto_vista + 24), cap, font=f_cap, fill=(186, 230, 253))
    ref = ref.resize((1280, int(1280 * ref.height / ref.width)), Image.LANCZOS)
    ref.save(os.path.join(ROOT, "tmp/referencia-intro.jpg"), quality=88)
    print("tmp/referencia-intro.jpg", ref.size)


if __name__ == "__main__":
    main()
