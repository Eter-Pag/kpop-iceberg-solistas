#!/usr/bin/env python3
"""Escribe GUION.md, audio/textos/*.txt y audio/bloques.tsv del iceberg de solistas."""
import os

ROOT = os.path.expanduser("~/workspace/kpop-iceberg-solistas")

BLOQUES = [
    ("01-intro", "Intro", "Un solo nombre en el cartel. Un solo micrófono. Y estadios enteros cantando. Los solistas del K-pop mueven cifras que muchos grupos envidian, pero su historia es mucho más profunda que los récords. Hoy bajamos nivel por nivel: desde las estrellas que conoce todo el planeta hasta los nombres que la industria dejó en el fondo. Agárrate, porque el agua se pone fría."),
    ("02-nivel1", "Nivel 1 — La superficie", "Nivel uno: la superficie. PSY, el primer artista de la historia en superar los mil millones de vistas en YouTube, en diciembre de 2012, con Gangnam Style. Jungkook, cuyo Seven debutó en el número uno del Billboard Hot 100 y batió el récord Guinness de velocidad en Spotify; su álbum Golden llegó al número dos del Billboard 200. Lisa, que llena estadios en solitario con Rockstar. Y Jennie, la primera de BLACKPINK en debutar sola, en 2018, con SOLO. Esto es solo la punta."),
    ("03-nivel2", "Nivel 2 — Bajo la superficie", "Nivel dos: justo bajo la superficie. Jimin hizo historia en abril de 2023: Like Crazy fue la primera canción de un solista coreano en el número uno del Billboard Hot 100, superando el récord de PSY. Rosé, con APT. junto a Bruno Mars, llegó a mil millones en Spotify en 99 días, la canción de K-pop más rápida en lograrlo. V cambió el pop por el jazz en Layover, y Jisoo debutó con la elegancia de Flower. Estrellas mundiales que empezaron en grupos."),
    ("04-nivel3", "Nivel 3 — Lo que conocen los fans", "Nivel tres: lo que conocen los fans de verdad. IU, que debutó a los 15 años en 2008 y hoy es la reina de las listas coreanas, con 31 canciones en el número uno, más que ningún otro artista en Corea. Taeyeon, la voz de Girls' Generation, solista desde 2015 con I. Baekhyun, que en 2020 superó el millón de copias con Delight, el primer solista en 19 años. Hwasa, pura fuerza en Maria. Sunmi, la reina del baile con Gashina. Y Chungha, precisión total en Gotta Go. Si conoces este nivel, ya eres fandom."),
    ("05-nivel4", "Nivel 4 — Las leyendas", "Nivel cuatro: las leyendas. Seo Taiji cambió la música coreana en 1992 y triunfó en solitario tras disolver su propio grupo. BoA fue en 2002 la primera artista coreana en el número uno de Oricon en Japón, con un millón de copias. Rain, la superestrella asiática de It's Raining. Lee Hyori, la solista más grande de su época con 10 Minutes. Y G-Dragon, el primer idol autor total de su generación, que rompió todo con Heartbreaker. Sin ellos, nada de lo de arriba existiría."),
    ("06-nivel5", "Nivel 5 — El sistema", "Nivel cinco: el sistema. El debut solista funciona como una graduación, y la agencia decide quién la recibe y cuándo: Rosé lo vivió en 2021 con On The Ground. Los contratos deciden quién manda: en 2023, BLACKPINK renovó con YG solo como grupo y cada integrante creó su propio sello. La maldición de los siete años reparte a los grupos entre renovaciones parciales y salidas: GOT7 dejó su agencia en 2021 y se quedó con su nombre. Y frente a todos están los solistas puros, como IU, que nunca necesitaron un grupo."),
    ("07-nivel6", "Nivel 6 — El precio de ir solo", "Nivel seis: el precio de ir solo. El solista carga con todo: su nombre es la marca entera. Los fans akgae, que apoyan a un solo miembro, convierten cada lanzamiento en una guerra. Las ventas de la primera semana se publican como un examen: si no superas a tu grupo, el titular es fracaso. En el escenario nadie te cubre: una sola persona sostiene dos horas de concierto. Y la presión por la imagen y la perfección no descansa, con las sasaengs acosando en aeropuertos y casas a una persona que viaja con menos equipo que un grupo entero. Aquí el agua ya está fría."),
    ("08-nivel7", "Nivel 7 — Escándalos y caídas", "Nivel siete: escándalos y caídas. Seungri pasó de estrella de BIGBANG a cumplir 18 meses de prisión por el caso Burning Sun, con la condena confirmada en 2022. Jessica fue expulsada de Girls' Generation en 2014 y reconstruyó su carrera fuera de su agencia. Jay Park fue expulsado de 2PM en 2009 por mensajes viejos y renació como solista hasta fundar AOMG. HyunA perdió su agencia en 2018 por hacer pública su relación. Y B.I dejó iKON en 2019 en pleno escándalo. Ser solista también es caer solo."),
    ("09-nivel8", "Nivel 8 — El costo humano", "Nivel ocho: el costo humano. Este nivel se cuenta con respeto. Jonghyun construyó una carrera solista brillante con Base y She Is antes de morir en 2017. Sulli debutó en solitario con Goblin en 2019, el mismo año en que la perdimos. Goo Hara también se fue en 2019, tras años de acoso en redes. La industria empezó a hablar de salud mental y de pedir ayuda. IU escribió Love Poem como una carta de consuelo. Detrás de cada solista hay una persona sola frente a millones."),
    ("10-nivel9", "Nivel 9 — El fondo y cierre", "Nivel nueve: el fondo. Aquí vive el caso sin resolver de Kim Sung-jae: debutó como solista el 19 de noviembre de 1995 y apareció muerto al día siguiente; treinta años después, nadie ha respondido por su muerte. Juniel tuvo un éxito en 2012 y desapareció. Shannon Williams, una voz prodigio, vio su carrera detenerse. NC.A debutó con 17 años y hoy casi nadie recuerda su nombre. Y Lee Hi pasa años de hiato entre disco y disco. Solistas de un solo éxito que entrenaron años para una sola canción. Dime en los comentarios: ¿hasta qué nivel llegaste tú? Suscríbete, porque seguimos bajando."),
]

FUENTES = """## Fuentes de los datos

- PSY, primer vídeo con 1.000 millones de vistas en YouTube (21 de diciembre de 2012): Guinness World Records, https://www.guinnessworldrecords.com/news/2012/12/psys-gangnam-style-becomes-first-video-to-be-viewed-1-billion-times-on-youtube-46462
- Jungkook, «Seven»: debut en el n.º 1 del Billboard Hot 100 y canción más rápida a 1.000 millones en Spotify en su momento (récord Guinness; 107 días según Spotify Billions Club): https://consequence.net/artist/jungkook/ y https://people.com/spotify-billions-club-10-year-anniversary-12385978
- Jimin, «Like Crazy»: primer solista surcoreano en el n.º 1 del Billboard Hot 100 (abril de 2023), superando el n.º 2 de PSY: Yonhap, https://en.yna.co.kr/view/AEN20230404000252325
- Rosé y Bruno Mars, «APT.»: 1.000 millones en Spotify en 99 días (la más rápida del K-pop), n.º 3 del Hot 100: https://people.com/spotify-billions-club-10-year-anniversary-12385978 y https://www.mubutv.com/spotify-billions-club-10-years/
- IU: 31 canciones n.º 1 en la lista digital coreana (Gaon/Circle), récord absoluto: https://en.wikipedia.org/wiki/IU_(entertainer)
- Baekhyun, «Delight»: 1.018.746 copias al 30 de junio de 2020, primer solista en superar el millón en 19 años desde Kim Gun-mo (2001): Soompi, https://www.soompi.com/article/1410158wpp/exos-baekhyun-becomes-1st-million-seller-solo-artist-in-19-years-with-delight
- BoA, «Listen to My Heart» (13 de marzo de 2002): primer álbum de una artista coreana en el n.º 1 de Oricon y certificación de millón de la RIAJ: https://en.wikipedia.org/wiki/Listen_to_My_Heart_(BoA_album)
- BLACKPINK 2023: renovación con YG solo para actividades de grupo (6 de diciembre de 2023) y sellos propios (Jennie OA, Lisa LLOUD, Jisoo BLISSOO, Rosé The Black Label): Korea Herald Business, https://mbiz.heraldcorp.com/article/10939015?utm_source=chatgpt.com
- Seungri: 18 meses de prisión por nueve cargos del caso Burning Sun, confirmados por la Corte Suprema el 26 de mayo de 2022: Soompi, https://www.soompi.com/article/1527993wpp/seungri-receives-finalized-18-month-sentence-from-supreme-court
- Jessica: salida de Girls' Generation el 30 de septiembre de 2014 y debut solista con «With Love, J» en 2016: https://en.wikipedia.org/wiki/With_Love,_J
- Jay Park: salida de 2PM en 2009 tras la polémica de MySpace, redebut solista en 2010 y fundación de AOMG en 2013: https://en.wikipedia.org/wiki/Park_Jae-bum
- Kim Sung-jae: debut solista el 19 de noviembre de 1995, hallado muerto el 20 de noviembre de 1995; su novia fue condenada y luego absuelta (Corte Suprema, 1998); caso sin resolver: Korea JoongAng Daily, https://www.koreajoongangdaily.com/korea/misadventure-or-murder-death-of-a-korean-hiphop-icon-30-years-ago-remains-a-mysterynbsp/12511398
- Datos de contexto ampliamente documentados (años de debut solista de Jennie 2018, Taeyeon 2015, Rosé 2021; GOT7 dejó JYP en 2021 conservando su nombre; HyunA dejó Cube en 2018 tras anunciar su relación con Dawn; B.I dejó iKON en 2019; muertes de Jonghyun en 2017 y de Sulli y Goo Hara en 2019; Seo Taiji and Boys debutó en 1992 con «I Know»): prensa coreana e internacional de la época (Yonhap, Korea Times, Soompi, Billboard).
"""

def main():
    os.makedirs(os.path.join(ROOT, "audio/textos"), exist_ok=True)
    filas = []
    total_chars = 0
    total_words = 0
    guion = []
    guion.append("# El iceberg de los solistas del K-pop explicado — guion\n")
    guion.append("Formato: descenso por 9 niveles, mismo formato probado del iceberg del K-pop. Narración en español, voz Fernando Martínez (ElevenLabs web). Un clip por segmento hablado, el más cercano a lo que la narración dice. Límite duro de narración: 5.200 caracteres (créditos de voz).\n")
    for nombre, titulo, texto in BLOQUES:
        chars = len(texto)
        words = len(texto.split())
        total_chars += chars
        total_words += words
        filas.append((nombre, chars, total_chars, words))
        with open(os.path.join(ROOT, "audio/textos", nombre + ".txt"), "w", encoding="utf-8") as f:
            f.write(texto + "\n")
        guion.append(f"## {titulo}\n«{texto}»\n")
    guion.append(f"\nTotal de narración: {total_words} palabras, {total_chars} caracteres (límite 5.200).\n")
    guion.append(FUENTES)
    with open(os.path.join(ROOT, "GUION.md"), "w", encoding="utf-8") as f:
        f.write("\n".join(guion))
    with open(os.path.join(ROOT, "audio/bloques.tsv"), "w", encoding="utf-8") as f:
        f.write("bloque\tcaracteres\tacumulado\tpalabras\n")
        for nombre, chars, acum, words in filas:
            f.write(f"{nombre}\t{chars}\t{acum}\t{words}\n")
    for nombre, chars, acum, words in filas:
        print(f"{nombre}: {chars} caracteres, {words} palabras (acumulado {acum})")
    print(f"TOTAL: {total_chars} caracteres, {total_words} palabras")
    print("OK" if total_chars <= 5200 else "SOBRE EL LIMITE")

if __name__ == "__main__":
    main()
