// PROVISIONAL: generado desde segmentos.plan.tsv y los textos del guion.
// Duraciones estimadas a 2.52 palabras/s (ritmo medido en el iceberg anterior).
// Tras generar la voz se regenera con tiempos exactos de Whisper.
export const FPS = 30;
export const DURACION_TOTAL_SEG = 350;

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

export const ESCENAS: Escena[] = [
  {
    "nivel": 0,
    "etiqueta": "EL ICEBERG DE LOS SOLISTAS",
    "nombre": "De la superficie al fondo",
    "dato": "9 niveles · un solo nombre en el cartel",
    "color": "#7dd3fc",
    "duracionSeg": 25,
    "segmentos": [
      {
        "archivo": "seg-intro-escenario-solista.mp4",
        "duracionSeg": 25.0,
        "etiqueta": "El iceberg de los solistas",
        "texto": "Un solo nombre en el cartel. Un solo micrófono. Y estadios enteros cantando. Los solistas del K-pop mueven cifras que muchos grupos envidian, pero su historia es mucho más profunda que los récords. Hoy bajamos nivel por nivel: desde las estrellas que conoce todo el planeta hasta los nombres que la industria dejó en el fondo. Agárrate, porque el agua se pone fría.",
        "palabras": [
          {
            "t": "Un",
            "inicio": 0.0
          },
          {
            "t": "solo",
            "inicio": 0.4
          },
          {
            "t": "nombre",
            "inicio": 0.79
          },
          {
            "t": "en",
            "inicio": 1.19
          },
          {
            "t": "el",
            "inicio": 1.59
          },
          {
            "t": "cartel.",
            "inicio": 1.98
          },
          {
            "t": "Un",
            "inicio": 2.38
          },
          {
            "t": "solo",
            "inicio": 2.78
          },
          {
            "t": "micrófono.",
            "inicio": 3.17
          },
          {
            "t": "Y",
            "inicio": 3.57
          },
          {
            "t": "estadios",
            "inicio": 3.97
          },
          {
            "t": "enteros",
            "inicio": 4.37
          },
          {
            "t": "cantando.",
            "inicio": 4.76
          },
          {
            "t": "Los",
            "inicio": 5.16
          },
          {
            "t": "solistas",
            "inicio": 5.56
          },
          {
            "t": "del",
            "inicio": 5.95
          },
          {
            "t": "K-pop",
            "inicio": 6.35
          },
          {
            "t": "mueven",
            "inicio": 6.75
          },
          {
            "t": "cifras",
            "inicio": 7.14
          },
          {
            "t": "que",
            "inicio": 7.54
          },
          {
            "t": "muchos",
            "inicio": 7.94
          },
          {
            "t": "grupos",
            "inicio": 8.33
          },
          {
            "t": "envidian,",
            "inicio": 8.73
          },
          {
            "t": "pero",
            "inicio": 9.13
          },
          {
            "t": "su",
            "inicio": 9.52
          },
          {
            "t": "historia",
            "inicio": 9.92
          },
          {
            "t": "es",
            "inicio": 10.32
          },
          {
            "t": "mucho",
            "inicio": 10.71
          },
          {
            "t": "más",
            "inicio": 11.11
          },
          {
            "t": "profunda",
            "inicio": 11.51
          },
          {
            "t": "que",
            "inicio": 11.9
          },
          {
            "t": "los",
            "inicio": 12.3
          },
          {
            "t": "récords.",
            "inicio": 12.7
          },
          {
            "t": "Hoy",
            "inicio": 13.1
          },
          {
            "t": "bajamos",
            "inicio": 13.49
          },
          {
            "t": "nivel",
            "inicio": 13.89
          },
          {
            "t": "por",
            "inicio": 14.29
          },
          {
            "t": "nivel:",
            "inicio": 14.68
          },
          {
            "t": "desde",
            "inicio": 15.08
          },
          {
            "t": "las",
            "inicio": 15.48
          },
          {
            "t": "estrellas",
            "inicio": 15.87
          },
          {
            "t": "que",
            "inicio": 16.27
          },
          {
            "t": "conoce",
            "inicio": 16.67
          },
          {
            "t": "todo",
            "inicio": 17.06
          },
          {
            "t": "el",
            "inicio": 17.46
          },
          {
            "t": "planeta",
            "inicio": 17.86
          },
          {
            "t": "hasta",
            "inicio": 18.25
          },
          {
            "t": "los",
            "inicio": 18.65
          },
          {
            "t": "nombres",
            "inicio": 19.05
          },
          {
            "t": "que",
            "inicio": 19.44
          },
          {
            "t": "la",
            "inicio": 19.84
          },
          {
            "t": "industria",
            "inicio": 20.24
          },
          {
            "t": "dejó",
            "inicio": 20.63
          },
          {
            "t": "en",
            "inicio": 21.03
          },
          {
            "t": "el",
            "inicio": 21.43
          },
          {
            "t": "fondo.",
            "inicio": 21.83
          },
          {
            "t": "Agárrate,",
            "inicio": 22.22
          },
          {
            "t": "porque",
            "inicio": 22.62
          },
          {
            "t": "el",
            "inicio": 23.02
          },
          {
            "t": "agua",
            "inicio": 23.41
          },
          {
            "t": "se",
            "inicio": 23.81
          },
          {
            "t": "pone",
            "inicio": 24.21
          },
          {
            "t": "fría.",
            "inicio": 24.6
          }
        ]
      }
    ]
  },
  {
    "nivel": 1,
    "etiqueta": "NIVEL 1",
    "nombre": "La superficie",
    "dato": "PSY, Jungkook, Lisa y Jennie: los récords que conoce todo el planeta",
    "color": "#38bdf8",
    "duracionSeg": 33,
    "segmentos": [
      {
        "archivo": "seg-n1-psy-gangnam.mp4",
        "duracionSeg": 10.71,
        "etiqueta": "PSY",
        "texto": "Nivel uno: la superficie. PSY, el primer artista de la historia en superar los mil millones de vistas en YouTube, en diciembre de 2012, con Gangnam Style.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "uno:",
            "inicio": 0.4
          },
          {
            "t": "la",
            "inicio": 0.79
          },
          {
            "t": "superficie.",
            "inicio": 1.19
          },
          {
            "t": "PSY,",
            "inicio": 1.59
          },
          {
            "t": "el",
            "inicio": 1.98
          },
          {
            "t": "primer",
            "inicio": 2.38
          },
          {
            "t": "artista",
            "inicio": 2.78
          },
          {
            "t": "de",
            "inicio": 3.17
          },
          {
            "t": "la",
            "inicio": 3.57
          },
          {
            "t": "historia",
            "inicio": 3.97
          },
          {
            "t": "en",
            "inicio": 4.37
          },
          {
            "t": "superar",
            "inicio": 4.76
          },
          {
            "t": "los",
            "inicio": 5.16
          },
          {
            "t": "mil",
            "inicio": 5.56
          },
          {
            "t": "millones",
            "inicio": 5.95
          },
          {
            "t": "de",
            "inicio": 6.35
          },
          {
            "t": "vistas",
            "inicio": 6.75
          },
          {
            "t": "en",
            "inicio": 7.14
          },
          {
            "t": "YouTube,",
            "inicio": 7.54
          },
          {
            "t": "en",
            "inicio": 7.94
          },
          {
            "t": "diciembre",
            "inicio": 8.33
          },
          {
            "t": "de",
            "inicio": 8.73
          },
          {
            "t": "2012,",
            "inicio": 9.13
          },
          {
            "t": "con",
            "inicio": 9.52
          },
          {
            "t": "Gangnam",
            "inicio": 9.92
          },
          {
            "t": "Style.",
            "inicio": 10.32
          }
        ]
      },
      {
        "archivo": "seg-n1-jungkook-seven.mp4",
        "duracionSeg": 12.3,
        "etiqueta": "Jungkook",
        "texto": "Jungkook, cuyo Seven debutó en el número uno del Billboard Hot 100 y batió el récord Guinness de velocidad en Spotify; su álbum Golden llegó al número dos del Billboard 200.",
        "palabras": [
          {
            "t": "Jungkook,",
            "inicio": 0.0
          },
          {
            "t": "cuyo",
            "inicio": 0.4
          },
          {
            "t": "Seven",
            "inicio": 0.79
          },
          {
            "t": "debutó",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "el",
            "inicio": 1.98
          },
          {
            "t": "número",
            "inicio": 2.38
          },
          {
            "t": "uno",
            "inicio": 2.78
          },
          {
            "t": "del",
            "inicio": 3.17
          },
          {
            "t": "Billboard",
            "inicio": 3.57
          },
          {
            "t": "Hot",
            "inicio": 3.97
          },
          {
            "t": "100",
            "inicio": 4.37
          },
          {
            "t": "y",
            "inicio": 4.76
          },
          {
            "t": "batió",
            "inicio": 5.16
          },
          {
            "t": "el",
            "inicio": 5.56
          },
          {
            "t": "récord",
            "inicio": 5.95
          },
          {
            "t": "Guinness",
            "inicio": 6.35
          },
          {
            "t": "de",
            "inicio": 6.75
          },
          {
            "t": "velocidad",
            "inicio": 7.14
          },
          {
            "t": "en",
            "inicio": 7.54
          },
          {
            "t": "Spotify;",
            "inicio": 7.94
          },
          {
            "t": "su",
            "inicio": 8.33
          },
          {
            "t": "álbum",
            "inicio": 8.73
          },
          {
            "t": "Golden",
            "inicio": 9.13
          },
          {
            "t": "llegó",
            "inicio": 9.52
          },
          {
            "t": "al",
            "inicio": 9.92
          },
          {
            "t": "número",
            "inicio": 10.32
          },
          {
            "t": "dos",
            "inicio": 10.71
          },
          {
            "t": "del",
            "inicio": 11.11
          },
          {
            "t": "Billboard",
            "inicio": 11.51
          },
          {
            "t": "200.",
            "inicio": 11.9
          }
        ]
      },
      {
        "archivo": "seg-n1-lisa-rockstar.mp4",
        "duracionSeg": 3.57,
        "etiqueta": "Lisa",
        "texto": "Lisa, que llena estadios en solitario con Rockstar. Y",
        "palabras": [
          {
            "t": "Lisa,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.4
          },
          {
            "t": "llena",
            "inicio": 0.79
          },
          {
            "t": "estadios",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "solitario",
            "inicio": 1.98
          },
          {
            "t": "con",
            "inicio": 2.38
          },
          {
            "t": "Rockstar.",
            "inicio": 2.78
          },
          {
            "t": "Y",
            "inicio": 3.17
          }
        ]
      },
      {
        "archivo": "seg-n1-jennie-solo.mp4",
        "duracionSeg": 6.42,
        "etiqueta": "Jennie",
        "texto": "Jennie, la primera de BLACKPINK en debutar sola, en 2018, con SOLO. Esto es solo la punta.",
        "palabras": [
          {
            "t": "Jennie,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.4
          },
          {
            "t": "primera",
            "inicio": 0.79
          },
          {
            "t": "de",
            "inicio": 1.19
          },
          {
            "t": "BLACKPINK",
            "inicio": 1.59
          },
          {
            "t": "en",
            "inicio": 1.98
          },
          {
            "t": "debutar",
            "inicio": 2.38
          },
          {
            "t": "sola,",
            "inicio": 2.78
          },
          {
            "t": "en",
            "inicio": 3.17
          },
          {
            "t": "2018,",
            "inicio": 3.57
          },
          {
            "t": "con",
            "inicio": 3.97
          },
          {
            "t": "SOLO.",
            "inicio": 4.37
          },
          {
            "t": "Esto",
            "inicio": 4.76
          },
          {
            "t": "es",
            "inicio": 5.16
          },
          {
            "t": "solo",
            "inicio": 5.56
          },
          {
            "t": "la",
            "inicio": 5.95
          },
          {
            "t": "punta.",
            "inicio": 6.35
          }
        ]
      }
    ]
  },
  {
    "nivel": 2,
    "etiqueta": "NIVEL 2",
    "nombre": "Bajo la superficie",
    "dato": "Jimin, Rosé, V y Jisoo: estrellas mundiales que empezaron en grupos",
    "color": "#0ea5e9",
    "duracionSeg": 33,
    "segmentos": [
      {
        "archivo": "seg-n2-jimin-likecrazy.mp4",
        "duracionSeg": 14.29,
        "etiqueta": "Jimin",
        "texto": "Nivel dos: justo bajo la superficie. Jimin hizo historia en abril de 2023: Like Crazy fue la primera canción de un solista coreano en el número uno del Billboard Hot 100, superando el récord de PSY.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "dos:",
            "inicio": 0.4
          },
          {
            "t": "justo",
            "inicio": 0.79
          },
          {
            "t": "bajo",
            "inicio": 1.19
          },
          {
            "t": "la",
            "inicio": 1.59
          },
          {
            "t": "superficie.",
            "inicio": 1.98
          },
          {
            "t": "Jimin",
            "inicio": 2.38
          },
          {
            "t": "hizo",
            "inicio": 2.78
          },
          {
            "t": "historia",
            "inicio": 3.17
          },
          {
            "t": "en",
            "inicio": 3.57
          },
          {
            "t": "abril",
            "inicio": 3.97
          },
          {
            "t": "de",
            "inicio": 4.37
          },
          {
            "t": "2023:",
            "inicio": 4.76
          },
          {
            "t": "Like",
            "inicio": 5.16
          },
          {
            "t": "Crazy",
            "inicio": 5.56
          },
          {
            "t": "fue",
            "inicio": 5.95
          },
          {
            "t": "la",
            "inicio": 6.35
          },
          {
            "t": "primera",
            "inicio": 6.75
          },
          {
            "t": "canción",
            "inicio": 7.14
          },
          {
            "t": "de",
            "inicio": 7.54
          },
          {
            "t": "un",
            "inicio": 7.94
          },
          {
            "t": "solista",
            "inicio": 8.33
          },
          {
            "t": "coreano",
            "inicio": 8.73
          },
          {
            "t": "en",
            "inicio": 9.13
          },
          {
            "t": "el",
            "inicio": 9.52
          },
          {
            "t": "número",
            "inicio": 9.92
          },
          {
            "t": "uno",
            "inicio": 10.32
          },
          {
            "t": "del",
            "inicio": 10.71
          },
          {
            "t": "Billboard",
            "inicio": 11.11
          },
          {
            "t": "Hot",
            "inicio": 11.51
          },
          {
            "t": "100,",
            "inicio": 11.9
          },
          {
            "t": "superando",
            "inicio": 12.3
          },
          {
            "t": "el",
            "inicio": 12.7
          },
          {
            "t": "récord",
            "inicio": 13.1
          },
          {
            "t": "de",
            "inicio": 13.49
          },
          {
            "t": "PSY.",
            "inicio": 13.89
          }
        ]
      },
      {
        "archivo": "seg-n2-rose-apt.mp4",
        "duracionSeg": 9.52,
        "etiqueta": "Rosé",
        "texto": "Rosé, con APT. junto a Bruno Mars, llegó a mil millones en Spotify en 99 días, la canción de K-pop más rápida en lograrlo.",
        "palabras": [
          {
            "t": "Rosé,",
            "inicio": 0.0
          },
          {
            "t": "con",
            "inicio": 0.4
          },
          {
            "t": "APT.",
            "inicio": 0.79
          },
          {
            "t": "junto",
            "inicio": 1.19
          },
          {
            "t": "a",
            "inicio": 1.59
          },
          {
            "t": "Bruno",
            "inicio": 1.98
          },
          {
            "t": "Mars,",
            "inicio": 2.38
          },
          {
            "t": "llegó",
            "inicio": 2.78
          },
          {
            "t": "a",
            "inicio": 3.17
          },
          {
            "t": "mil",
            "inicio": 3.57
          },
          {
            "t": "millones",
            "inicio": 3.97
          },
          {
            "t": "en",
            "inicio": 4.37
          },
          {
            "t": "Spotify",
            "inicio": 4.76
          },
          {
            "t": "en",
            "inicio": 5.16
          },
          {
            "t": "99",
            "inicio": 5.56
          },
          {
            "t": "días,",
            "inicio": 5.95
          },
          {
            "t": "la",
            "inicio": 6.35
          },
          {
            "t": "canción",
            "inicio": 6.75
          },
          {
            "t": "de",
            "inicio": 7.14
          },
          {
            "t": "K-pop",
            "inicio": 7.54
          },
          {
            "t": "más",
            "inicio": 7.94
          },
          {
            "t": "rápida",
            "inicio": 8.33
          },
          {
            "t": "en",
            "inicio": 8.73
          },
          {
            "t": "lograrlo.",
            "inicio": 9.13
          }
        ]
      },
      {
        "archivo": "seg-n2-v-slowdancing.mp4",
        "duracionSeg": 3.97,
        "etiqueta": "V",
        "texto": "V cambió el pop por el jazz en Layover, y",
        "palabras": [
          {
            "t": "V",
            "inicio": 0.0
          },
          {
            "t": "cambió",
            "inicio": 0.4
          },
          {
            "t": "el",
            "inicio": 0.79
          },
          {
            "t": "pop",
            "inicio": 1.19
          },
          {
            "t": "por",
            "inicio": 1.59
          },
          {
            "t": "el",
            "inicio": 1.98
          },
          {
            "t": "jazz",
            "inicio": 2.38
          },
          {
            "t": "en",
            "inicio": 2.78
          },
          {
            "t": "Layover,",
            "inicio": 3.17
          },
          {
            "t": "y",
            "inicio": 3.57
          }
        ]
      },
      {
        "archivo": "seg-n2-jisoo-flower.mp4",
        "duracionSeg": 5.22,
        "etiqueta": "Jisoo",
        "texto": "Jisoo debutó con la elegancia de Flower. Estrellas mundiales que empezaron en grupos.",
        "palabras": [
          {
            "t": "Jisoo",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.4
          },
          {
            "t": "con",
            "inicio": 0.79
          },
          {
            "t": "la",
            "inicio": 1.19
          },
          {
            "t": "elegancia",
            "inicio": 1.59
          },
          {
            "t": "de",
            "inicio": 1.98
          },
          {
            "t": "Flower.",
            "inicio": 2.38
          },
          {
            "t": "Estrellas",
            "inicio": 2.78
          },
          {
            "t": "mundiales",
            "inicio": 3.17
          },
          {
            "t": "que",
            "inicio": 3.57
          },
          {
            "t": "empezaron",
            "inicio": 3.97
          },
          {
            "t": "en",
            "inicio": 4.37
          },
          {
            "t": "grupos.",
            "inicio": 4.76
          }
        ]
      }
    ]
  },
  {
    "nivel": 3,
    "etiqueta": "NIVEL 3",
    "nombre": "Lo que conocen los fans",
    "dato": "IU, Taeyeon, Baekhyun, Hwasa, Sunmi y Chungha",
    "color": "#3b82f6",
    "duracionSeg": 38,
    "segmentos": [
      {
        "archivo": "seg-n3-iu-celebrity.mp4",
        "duracionSeg": 16.27,
        "etiqueta": "IU",
        "texto": "Nivel tres: lo que conocen los fans de verdad. IU, que debutó a los 15 años en 2008 y hoy es la reina de las listas coreanas, con 31 canciones en el número uno, más que ningún otro artista en Corea.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "tres:",
            "inicio": 0.4
          },
          {
            "t": "lo",
            "inicio": 0.79
          },
          {
            "t": "que",
            "inicio": 1.19
          },
          {
            "t": "conocen",
            "inicio": 1.59
          },
          {
            "t": "los",
            "inicio": 1.98
          },
          {
            "t": "fans",
            "inicio": 2.38
          },
          {
            "t": "de",
            "inicio": 2.78
          },
          {
            "t": "verdad.",
            "inicio": 3.17
          },
          {
            "t": "IU,",
            "inicio": 3.57
          },
          {
            "t": "que",
            "inicio": 3.97
          },
          {
            "t": "debutó",
            "inicio": 4.37
          },
          {
            "t": "a",
            "inicio": 4.76
          },
          {
            "t": "los",
            "inicio": 5.16
          },
          {
            "t": "15",
            "inicio": 5.56
          },
          {
            "t": "años",
            "inicio": 5.95
          },
          {
            "t": "en",
            "inicio": 6.35
          },
          {
            "t": "2008",
            "inicio": 6.75
          },
          {
            "t": "y",
            "inicio": 7.14
          },
          {
            "t": "hoy",
            "inicio": 7.54
          },
          {
            "t": "es",
            "inicio": 7.94
          },
          {
            "t": "la",
            "inicio": 8.33
          },
          {
            "t": "reina",
            "inicio": 8.73
          },
          {
            "t": "de",
            "inicio": 9.13
          },
          {
            "t": "las",
            "inicio": 9.52
          },
          {
            "t": "listas",
            "inicio": 9.92
          },
          {
            "t": "coreanas,",
            "inicio": 10.32
          },
          {
            "t": "con",
            "inicio": 10.71
          },
          {
            "t": "31",
            "inicio": 11.11
          },
          {
            "t": "canciones",
            "inicio": 11.51
          },
          {
            "t": "en",
            "inicio": 11.9
          },
          {
            "t": "el",
            "inicio": 12.3
          },
          {
            "t": "número",
            "inicio": 12.7
          },
          {
            "t": "uno,",
            "inicio": 13.1
          },
          {
            "t": "más",
            "inicio": 13.49
          },
          {
            "t": "que",
            "inicio": 13.89
          },
          {
            "t": "ningún",
            "inicio": 14.29
          },
          {
            "t": "otro",
            "inicio": 14.68
          },
          {
            "t": "artista",
            "inicio": 15.08
          },
          {
            "t": "en",
            "inicio": 15.48
          },
          {
            "t": "Corea.",
            "inicio": 15.87
          }
        ]
      },
      {
        "archivo": "seg-n3-taeyeon-i.mp4",
        "duracionSeg": 4.37,
        "etiqueta": "Taeyeon",
        "texto": "Taeyeon, la voz de Girls' Generation, solista desde 2015 con I.",
        "palabras": [
          {
            "t": "Taeyeon,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.4
          },
          {
            "t": "voz",
            "inicio": 0.79
          },
          {
            "t": "de",
            "inicio": 1.19
          },
          {
            "t": "Girls'",
            "inicio": 1.59
          },
          {
            "t": "Generation,",
            "inicio": 1.98
          },
          {
            "t": "solista",
            "inicio": 2.38
          },
          {
            "t": "desde",
            "inicio": 2.78
          },
          {
            "t": "2015",
            "inicio": 3.17
          },
          {
            "t": "con",
            "inicio": 3.57
          },
          {
            "t": "I.",
            "inicio": 3.97
          }
        ]
      },
      {
        "archivo": "seg-n3-baekhyun-candy.mp4",
        "duracionSeg": 6.75,
        "etiqueta": "Baekhyun",
        "texto": "Baekhyun, que en 2020 superó el millón de copias con Delight, el primer solista en 19 años.",
        "palabras": [
          {
            "t": "Baekhyun,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.4
          },
          {
            "t": "en",
            "inicio": 0.79
          },
          {
            "t": "2020",
            "inicio": 1.19
          },
          {
            "t": "superó",
            "inicio": 1.59
          },
          {
            "t": "el",
            "inicio": 1.98
          },
          {
            "t": "millón",
            "inicio": 2.38
          },
          {
            "t": "de",
            "inicio": 2.78
          },
          {
            "t": "copias",
            "inicio": 3.17
          },
          {
            "t": "con",
            "inicio": 3.57
          },
          {
            "t": "Delight,",
            "inicio": 3.97
          },
          {
            "t": "el",
            "inicio": 4.37
          },
          {
            "t": "primer",
            "inicio": 4.76
          },
          {
            "t": "solista",
            "inicio": 5.16
          },
          {
            "t": "en",
            "inicio": 5.56
          },
          {
            "t": "19",
            "inicio": 5.95
          },
          {
            "t": "años.",
            "inicio": 6.35
          }
        ]
      },
      {
        "archivo": "seg-n3-hwasa-maria.mp4",
        "duracionSeg": 1.98,
        "etiqueta": "Hwasa",
        "texto": "Hwasa, pura fuerza en Maria.",
        "palabras": [
          {
            "t": "Hwasa,",
            "inicio": 0.0
          },
          {
            "t": "pura",
            "inicio": 0.4
          },
          {
            "t": "fuerza",
            "inicio": 0.79
          },
          {
            "t": "en",
            "inicio": 1.19
          },
          {
            "t": "Maria.",
            "inicio": 1.59
          }
        ]
      },
      {
        "archivo": "seg-n3-sunmi-gashina.mp4",
        "duracionSeg": 3.17,
        "etiqueta": "Sunmi",
        "texto": "Sunmi, la reina del baile con Gashina. Y",
        "palabras": [
          {
            "t": "Sunmi,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.4
          },
          {
            "t": "reina",
            "inicio": 0.79
          },
          {
            "t": "del",
            "inicio": 1.19
          },
          {
            "t": "baile",
            "inicio": 1.59
          },
          {
            "t": "con",
            "inicio": 1.98
          },
          {
            "t": "Gashina.",
            "inicio": 2.38
          },
          {
            "t": "Y",
            "inicio": 2.78
          }
        ]
      },
      {
        "archivo": "seg-n3-chungha-gottago.mp4",
        "duracionSeg": 5.46,
        "etiqueta": "Chungha",
        "texto": "Chungha, precisión total en Gotta Go. Si conoces este nivel, ya eres fandom.",
        "palabras": [
          {
            "t": "Chungha,",
            "inicio": 0.0
          },
          {
            "t": "precisión",
            "inicio": 0.4
          },
          {
            "t": "total",
            "inicio": 0.79
          },
          {
            "t": "en",
            "inicio": 1.19
          },
          {
            "t": "Gotta",
            "inicio": 1.59
          },
          {
            "t": "Go.",
            "inicio": 1.98
          },
          {
            "t": "Si",
            "inicio": 2.38
          },
          {
            "t": "conoces",
            "inicio": 2.78
          },
          {
            "t": "este",
            "inicio": 3.17
          },
          {
            "t": "nivel,",
            "inicio": 3.57
          },
          {
            "t": "ya",
            "inicio": 3.97
          },
          {
            "t": "eres",
            "inicio": 4.37
          },
          {
            "t": "fandom.",
            "inicio": 4.76
          }
        ]
      }
    ]
  },
  {
    "nivel": 4,
    "etiqueta": "NIVEL 4",
    "nombre": "Las leyendas",
    "dato": "Seo Taiji, BoA, Rain, Lee Hyori y G-Dragon",
    "color": "#6366f1",
    "duracionSeg": 33,
    "segmentos": [
      {
        "archivo": "seg-n4-seotaiji-iknow.mp4",
        "duracionSeg": 8.33,
        "etiqueta": "Seo Taiji",
        "texto": "Nivel cuatro: las leyendas. Seo Taiji cambió la música coreana en 1992 y triunfó en solitario tras disolver su propio grupo.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "cuatro:",
            "inicio": 0.4
          },
          {
            "t": "las",
            "inicio": 0.79
          },
          {
            "t": "leyendas.",
            "inicio": 1.19
          },
          {
            "t": "Seo",
            "inicio": 1.59
          },
          {
            "t": "Taiji",
            "inicio": 1.98
          },
          {
            "t": "cambió",
            "inicio": 2.38
          },
          {
            "t": "la",
            "inicio": 2.78
          },
          {
            "t": "música",
            "inicio": 3.17
          },
          {
            "t": "coreana",
            "inicio": 3.57
          },
          {
            "t": "en",
            "inicio": 3.97
          },
          {
            "t": "1992",
            "inicio": 4.37
          },
          {
            "t": "y",
            "inicio": 4.76
          },
          {
            "t": "triunfó",
            "inicio": 5.16
          },
          {
            "t": "en",
            "inicio": 5.56
          },
          {
            "t": "solitario",
            "inicio": 5.95
          },
          {
            "t": "tras",
            "inicio": 6.35
          },
          {
            "t": "disolver",
            "inicio": 6.75
          },
          {
            "t": "su",
            "inicio": 7.14
          },
          {
            "t": "propio",
            "inicio": 7.54
          },
          {
            "t": "grupo.",
            "inicio": 7.94
          }
        ]
      },
      {
        "archivo": "seg-n4-boa-japon.mp4",
        "duracionSeg": 8.33,
        "etiqueta": "BoA",
        "texto": "BoA fue en 2002 la primera artista coreana en el número uno de Oricon en Japón, con un millón de copias.",
        "palabras": [
          {
            "t": "BoA",
            "inicio": 0.0
          },
          {
            "t": "fue",
            "inicio": 0.4
          },
          {
            "t": "en",
            "inicio": 0.79
          },
          {
            "t": "2002",
            "inicio": 1.19
          },
          {
            "t": "la",
            "inicio": 1.59
          },
          {
            "t": "primera",
            "inicio": 1.98
          },
          {
            "t": "artista",
            "inicio": 2.38
          },
          {
            "t": "coreana",
            "inicio": 2.78
          },
          {
            "t": "en",
            "inicio": 3.17
          },
          {
            "t": "el",
            "inicio": 3.57
          },
          {
            "t": "número",
            "inicio": 3.97
          },
          {
            "t": "uno",
            "inicio": 4.37
          },
          {
            "t": "de",
            "inicio": 4.76
          },
          {
            "t": "Oricon",
            "inicio": 5.16
          },
          {
            "t": "en",
            "inicio": 5.56
          },
          {
            "t": "Japón,",
            "inicio": 5.95
          },
          {
            "t": "con",
            "inicio": 6.35
          },
          {
            "t": "un",
            "inicio": 6.75
          },
          {
            "t": "millón",
            "inicio": 7.14
          },
          {
            "t": "de",
            "inicio": 7.54
          },
          {
            "t": "copias.",
            "inicio": 7.94
          }
        ]
      },
      {
        "archivo": "seg-n4-rain-itsraining.mp4",
        "duracionSeg": 3.17,
        "etiqueta": "Rain",
        "texto": "Rain, la superestrella asiática de It's Raining. Lee",
        "palabras": [
          {
            "t": "Rain,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.4
          },
          {
            "t": "superestrella",
            "inicio": 0.79
          },
          {
            "t": "asiática",
            "inicio": 1.19
          },
          {
            "t": "de",
            "inicio": 1.59
          },
          {
            "t": "It's",
            "inicio": 1.98
          },
          {
            "t": "Raining.",
            "inicio": 2.38
          },
          {
            "t": "Lee",
            "inicio": 2.78
          }
        ]
      },
      {
        "archivo": "seg-n4-hyori-10minutes.mp4",
        "duracionSeg": 4.76,
        "etiqueta": "Lee Hyori",
        "texto": "Hyori, la solista más grande de su época con 10 Minutes. Y",
        "palabras": [
          {
            "t": "Hyori,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.4
          },
          {
            "t": "solista",
            "inicio": 0.79
          },
          {
            "t": "más",
            "inicio": 1.19
          },
          {
            "t": "grande",
            "inicio": 1.59
          },
          {
            "t": "de",
            "inicio": 1.98
          },
          {
            "t": "su",
            "inicio": 2.38
          },
          {
            "t": "época",
            "inicio": 2.78
          },
          {
            "t": "con",
            "inicio": 3.17
          },
          {
            "t": "10",
            "inicio": 3.57
          },
          {
            "t": "Minutes.",
            "inicio": 3.97
          },
          {
            "t": "Y",
            "inicio": 4.37
          }
        ]
      },
      {
        "archivo": "seg-n4-gdragon-heartbreaker.mp4",
        "duracionSeg": 8.41,
        "etiqueta": "G-Dragon",
        "texto": "G-Dragon, el primer idol autor total de su generación, que rompió todo con Heartbreaker. Sin ellos, nada de lo de arriba existiría.",
        "palabras": [
          {
            "t": "G-Dragon,",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.4
          },
          {
            "t": "primer",
            "inicio": 0.79
          },
          {
            "t": "idol",
            "inicio": 1.19
          },
          {
            "t": "autor",
            "inicio": 1.59
          },
          {
            "t": "total",
            "inicio": 1.98
          },
          {
            "t": "de",
            "inicio": 2.38
          },
          {
            "t": "su",
            "inicio": 2.78
          },
          {
            "t": "generación,",
            "inicio": 3.17
          },
          {
            "t": "que",
            "inicio": 3.57
          },
          {
            "t": "rompió",
            "inicio": 3.97
          },
          {
            "t": "todo",
            "inicio": 4.37
          },
          {
            "t": "con",
            "inicio": 4.76
          },
          {
            "t": "Heartbreaker.",
            "inicio": 5.16
          },
          {
            "t": "Sin",
            "inicio": 5.56
          },
          {
            "t": "ellos,",
            "inicio": 5.95
          },
          {
            "t": "nada",
            "inicio": 6.35
          },
          {
            "t": "de",
            "inicio": 6.75
          },
          {
            "t": "lo",
            "inicio": 7.14
          },
          {
            "t": "de",
            "inicio": 7.54
          },
          {
            "t": "arriba",
            "inicio": 7.94
          },
          {
            "t": "existiría.",
            "inicio": 8.33
          }
        ]
      }
    ]
  },
  {
    "nivel": 5,
    "etiqueta": "NIVEL 5",
    "nombre": "El sistema",
    "dato": "Contratos, graduaciones y sellos propios",
    "color": "#8b5cf6",
    "duracionSeg": 36,
    "segmentos": [
      {
        "archivo": "seg-n5-rose-ontheground.mp4",
        "duracionSeg": 11.9,
        "etiqueta": "El debut solista",
        "texto": "Nivel cinco: el sistema. El debut solista funciona como una graduación, y la agencia decide quién la recibe y cuándo: Rosé lo vivió en 2021 con On The Ground. Los",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "cinco:",
            "inicio": 0.4
          },
          {
            "t": "el",
            "inicio": 0.79
          },
          {
            "t": "sistema.",
            "inicio": 1.19
          },
          {
            "t": "El",
            "inicio": 1.59
          },
          {
            "t": "debut",
            "inicio": 1.98
          },
          {
            "t": "solista",
            "inicio": 2.38
          },
          {
            "t": "funciona",
            "inicio": 2.78
          },
          {
            "t": "como",
            "inicio": 3.17
          },
          {
            "t": "una",
            "inicio": 3.57
          },
          {
            "t": "graduación,",
            "inicio": 3.97
          },
          {
            "t": "y",
            "inicio": 4.37
          },
          {
            "t": "la",
            "inicio": 4.76
          },
          {
            "t": "agencia",
            "inicio": 5.16
          },
          {
            "t": "decide",
            "inicio": 5.56
          },
          {
            "t": "quién",
            "inicio": 5.95
          },
          {
            "t": "la",
            "inicio": 6.35
          },
          {
            "t": "recibe",
            "inicio": 6.75
          },
          {
            "t": "y",
            "inicio": 7.14
          },
          {
            "t": "cuándo:",
            "inicio": 7.54
          },
          {
            "t": "Rosé",
            "inicio": 7.94
          },
          {
            "t": "lo",
            "inicio": 8.33
          },
          {
            "t": "vivió",
            "inicio": 8.73
          },
          {
            "t": "en",
            "inicio": 9.13
          },
          {
            "t": "2021",
            "inicio": 9.52
          },
          {
            "t": "con",
            "inicio": 9.92
          },
          {
            "t": "On",
            "inicio": 10.32
          },
          {
            "t": "The",
            "inicio": 10.71
          },
          {
            "t": "Ground.",
            "inicio": 11.11
          },
          {
            "t": "Los",
            "inicio": 11.51
          }
        ]
      },
      {
        "archivo": "seg-n5-bp-contratos.mp4",
        "duracionSeg": 5.56,
        "etiqueta": "Los contratos",
        "texto": "contratos deciden quién manda: en 2023, BLACKPINK renovó con YG solo como grupo y",
        "palabras": [
          {
            "t": "contratos",
            "inicio": 0.0
          },
          {
            "t": "deciden",
            "inicio": 0.4
          },
          {
            "t": "quién",
            "inicio": 0.79
          },
          {
            "t": "manda:",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "2023,",
            "inicio": 1.98
          },
          {
            "t": "BLACKPINK",
            "inicio": 2.38
          },
          {
            "t": "renovó",
            "inicio": 2.78
          },
          {
            "t": "con",
            "inicio": 3.17
          },
          {
            "t": "YG",
            "inicio": 3.57
          },
          {
            "t": "solo",
            "inicio": 3.97
          },
          {
            "t": "como",
            "inicio": 4.37
          },
          {
            "t": "grupo",
            "inicio": 4.76
          },
          {
            "t": "y",
            "inicio": 5.16
          }
        ]
      },
      {
        "archivo": "seg-n5-jennie-oa.mp4",
        "duracionSeg": 8.33,
        "etiqueta": "Sellos propios",
        "texto": "cada integrante creó su propio sello. La maldición de los siete años reparte a los grupos entre renovaciones parciales y salidas:",
        "palabras": [
          {
            "t": "cada",
            "inicio": 0.0
          },
          {
            "t": "integrante",
            "inicio": 0.4
          },
          {
            "t": "creó",
            "inicio": 0.79
          },
          {
            "t": "su",
            "inicio": 1.19
          },
          {
            "t": "propio",
            "inicio": 1.59
          },
          {
            "t": "sello.",
            "inicio": 1.98
          },
          {
            "t": "La",
            "inicio": 2.38
          },
          {
            "t": "maldición",
            "inicio": 2.78
          },
          {
            "t": "de",
            "inicio": 3.17
          },
          {
            "t": "los",
            "inicio": 3.57
          },
          {
            "t": "siete",
            "inicio": 3.97
          },
          {
            "t": "años",
            "inicio": 4.37
          },
          {
            "t": "reparte",
            "inicio": 4.76
          },
          {
            "t": "a",
            "inicio": 5.16
          },
          {
            "t": "los",
            "inicio": 5.56
          },
          {
            "t": "grupos",
            "inicio": 5.95
          },
          {
            "t": "entre",
            "inicio": 6.35
          },
          {
            "t": "renovaciones",
            "inicio": 6.75
          },
          {
            "t": "parciales",
            "inicio": 7.14
          },
          {
            "t": "y",
            "inicio": 7.54
          },
          {
            "t": "salidas:",
            "inicio": 7.94
          }
        ]
      },
      {
        "archivo": "seg-n5-got7-encore.mp4",
        "duracionSeg": 7.14,
        "etiqueta": "GOT7",
        "texto": "GOT7 dejó su agencia en 2021 y se quedó con su nombre. Y frente a todos están los",
        "palabras": [
          {
            "t": "GOT7",
            "inicio": 0.0
          },
          {
            "t": "dejó",
            "inicio": 0.4
          },
          {
            "t": "su",
            "inicio": 0.79
          },
          {
            "t": "agencia",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "2021",
            "inicio": 1.98
          },
          {
            "t": "y",
            "inicio": 2.38
          },
          {
            "t": "se",
            "inicio": 2.78
          },
          {
            "t": "quedó",
            "inicio": 3.17
          },
          {
            "t": "con",
            "inicio": 3.57
          },
          {
            "t": "su",
            "inicio": 3.97
          },
          {
            "t": "nombre.",
            "inicio": 4.37
          },
          {
            "t": "Y",
            "inicio": 4.76
          },
          {
            "t": "frente",
            "inicio": 5.16
          },
          {
            "t": "a",
            "inicio": 5.56
          },
          {
            "t": "todos",
            "inicio": 5.95
          },
          {
            "t": "están",
            "inicio": 6.35
          },
          {
            "t": "los",
            "inicio": 6.75
          }
        ]
      },
      {
        "archivo": "seg-n5-iu-puro.mp4",
        "duracionSeg": 3.07,
        "etiqueta": "Solistas puros",
        "texto": "solistas puros, como IU, que nunca necesitaron un grupo.",
        "palabras": [
          {
            "t": "solistas",
            "inicio": 0.0
          },
          {
            "t": "puros,",
            "inicio": 0.4
          },
          {
            "t": "como",
            "inicio": 0.79
          },
          {
            "t": "IU,",
            "inicio": 1.19
          },
          {
            "t": "que",
            "inicio": 1.59
          },
          {
            "t": "nunca",
            "inicio": 1.98
          },
          {
            "t": "necesitaron",
            "inicio": 2.38
          },
          {
            "t": "un",
            "inicio": 2.78
          },
          {
            "t": "grupo.",
            "inicio": 3.17
          }
        ]
      }
    ]
  },
  {
    "nivel": 6,
    "etiqueta": "NIVEL 6",
    "nombre": "El precio de ir solo",
    "dato": "Akgae, ventas como examen y escenarios en solitario",
    "color": "#a855f7",
    "duracionSeg": 42,
    "segmentos": [
      {
        "archivo": "seg-n6-akgae-guerra.mp4",
        "duracionSeg": 13.49,
        "etiqueta": "Fans akgae",
        "texto": "Nivel seis: el precio de ir solo. El solista carga con todo: su nombre es la marca entera. Los fans akgae, que apoyan a un solo miembro, convierten cada lanzamiento en una guerra. Las",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "seis:",
            "inicio": 0.4
          },
          {
            "t": "el",
            "inicio": 0.79
          },
          {
            "t": "precio",
            "inicio": 1.19
          },
          {
            "t": "de",
            "inicio": 1.59
          },
          {
            "t": "ir",
            "inicio": 1.98
          },
          {
            "t": "solo.",
            "inicio": 2.38
          },
          {
            "t": "El",
            "inicio": 2.78
          },
          {
            "t": "solista",
            "inicio": 3.17
          },
          {
            "t": "carga",
            "inicio": 3.57
          },
          {
            "t": "con",
            "inicio": 3.97
          },
          {
            "t": "todo:",
            "inicio": 4.37
          },
          {
            "t": "su",
            "inicio": 4.76
          },
          {
            "t": "nombre",
            "inicio": 5.16
          },
          {
            "t": "es",
            "inicio": 5.56
          },
          {
            "t": "la",
            "inicio": 5.95
          },
          {
            "t": "marca",
            "inicio": 6.35
          },
          {
            "t": "entera.",
            "inicio": 6.75
          },
          {
            "t": "Los",
            "inicio": 7.14
          },
          {
            "t": "fans",
            "inicio": 7.54
          },
          {
            "t": "akgae,",
            "inicio": 7.94
          },
          {
            "t": "que",
            "inicio": 8.33
          },
          {
            "t": "apoyan",
            "inicio": 8.73
          },
          {
            "t": "a",
            "inicio": 9.13
          },
          {
            "t": "un",
            "inicio": 9.52
          },
          {
            "t": "solo",
            "inicio": 9.92
          },
          {
            "t": "miembro,",
            "inicio": 10.32
          },
          {
            "t": "convierten",
            "inicio": 10.71
          },
          {
            "t": "cada",
            "inicio": 11.11
          },
          {
            "t": "lanzamiento",
            "inicio": 11.51
          },
          {
            "t": "en",
            "inicio": 11.9
          },
          {
            "t": "una",
            "inicio": 12.3
          },
          {
            "t": "guerra.",
            "inicio": 12.7
          },
          {
            "t": "Las",
            "inicio": 13.1
          }
        ]
      },
      {
        "archivo": "seg-n6-ventas-examen.mp4",
        "duracionSeg": 3.97,
        "etiqueta": "Ventas: el examen",
        "texto": "ventas de la primera semana se publican como un examen:",
        "palabras": [
          {
            "t": "ventas",
            "inicio": 0.0
          },
          {
            "t": "de",
            "inicio": 0.4
          },
          {
            "t": "la",
            "inicio": 0.79
          },
          {
            "t": "primera",
            "inicio": 1.19
          },
          {
            "t": "semana",
            "inicio": 1.59
          },
          {
            "t": "se",
            "inicio": 1.98
          },
          {
            "t": "publican",
            "inicio": 2.38
          },
          {
            "t": "como",
            "inicio": 2.78
          },
          {
            "t": "un",
            "inicio": 3.17
          },
          {
            "t": "examen:",
            "inicio": 3.57
          }
        ]
      },
      {
        "archivo": "seg-n6-comparacion-grupo.mp4",
        "duracionSeg": 3.97,
        "etiqueta": "Contra tu propio grupo",
        "texto": "si no superas a tu grupo, el titular es fracaso.",
        "palabras": [
          {
            "t": "si",
            "inicio": 0.0
          },
          {
            "t": "no",
            "inicio": 0.4
          },
          {
            "t": "superas",
            "inicio": 0.79
          },
          {
            "t": "a",
            "inicio": 1.19
          },
          {
            "t": "tu",
            "inicio": 1.59
          },
          {
            "t": "grupo,",
            "inicio": 1.98
          },
          {
            "t": "el",
            "inicio": 2.38
          },
          {
            "t": "titular",
            "inicio": 2.78
          },
          {
            "t": "es",
            "inicio": 3.17
          },
          {
            "t": "fracaso.",
            "inicio": 3.57
          }
        ]
      },
      {
        "archivo": "seg-n6-escenario-solo.mp4",
        "duracionSeg": 10.71,
        "etiqueta": "Solo en el escenario",
        "texto": "En el escenario nadie te cubre: una sola persona sostiene dos horas de concierto. Y la presión por la imagen y la perfección no descansa, con las",
        "palabras": [
          {
            "t": "En",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.4
          },
          {
            "t": "escenario",
            "inicio": 0.79
          },
          {
            "t": "nadie",
            "inicio": 1.19
          },
          {
            "t": "te",
            "inicio": 1.59
          },
          {
            "t": "cubre:",
            "inicio": 1.98
          },
          {
            "t": "una",
            "inicio": 2.38
          },
          {
            "t": "sola",
            "inicio": 2.78
          },
          {
            "t": "persona",
            "inicio": 3.17
          },
          {
            "t": "sostiene",
            "inicio": 3.57
          },
          {
            "t": "dos",
            "inicio": 3.97
          },
          {
            "t": "horas",
            "inicio": 4.37
          },
          {
            "t": "de",
            "inicio": 4.76
          },
          {
            "t": "concierto.",
            "inicio": 5.16
          },
          {
            "t": "Y",
            "inicio": 5.56
          },
          {
            "t": "la",
            "inicio": 5.95
          },
          {
            "t": "presión",
            "inicio": 6.35
          },
          {
            "t": "por",
            "inicio": 6.75
          },
          {
            "t": "la",
            "inicio": 7.14
          },
          {
            "t": "imagen",
            "inicio": 7.54
          },
          {
            "t": "y",
            "inicio": 7.94
          },
          {
            "t": "la",
            "inicio": 8.33
          },
          {
            "t": "perfección",
            "inicio": 8.73
          },
          {
            "t": "no",
            "inicio": 9.13
          },
          {
            "t": "descansa,",
            "inicio": 9.52
          },
          {
            "t": "con",
            "inicio": 9.92
          },
          {
            "t": "las",
            "inicio": 10.32
          }
        ]
      },
      {
        "archivo": "seg-n6-sasaengs-acoso.mp4",
        "duracionSeg": 9.86,
        "etiqueta": "Sasaengs",
        "texto": "sasaengs acosando en aeropuertos y casas a una persona que viaja con menos equipo que un grupo entero. Aquí el agua ya está fría.",
        "palabras": [
          {
            "t": "sasaengs",
            "inicio": 0.0
          },
          {
            "t": "acosando",
            "inicio": 0.4
          },
          {
            "t": "en",
            "inicio": 0.79
          },
          {
            "t": "aeropuertos",
            "inicio": 1.19
          },
          {
            "t": "y",
            "inicio": 1.59
          },
          {
            "t": "casas",
            "inicio": 1.98
          },
          {
            "t": "a",
            "inicio": 2.38
          },
          {
            "t": "una",
            "inicio": 2.78
          },
          {
            "t": "persona",
            "inicio": 3.17
          },
          {
            "t": "que",
            "inicio": 3.57
          },
          {
            "t": "viaja",
            "inicio": 3.97
          },
          {
            "t": "con",
            "inicio": 4.37
          },
          {
            "t": "menos",
            "inicio": 4.76
          },
          {
            "t": "equipo",
            "inicio": 5.16
          },
          {
            "t": "que",
            "inicio": 5.56
          },
          {
            "t": "un",
            "inicio": 5.95
          },
          {
            "t": "grupo",
            "inicio": 6.35
          },
          {
            "t": "entero.",
            "inicio": 6.75
          },
          {
            "t": "Aquí",
            "inicio": 7.14
          },
          {
            "t": "el",
            "inicio": 7.54
          },
          {
            "t": "agua",
            "inicio": 7.94
          },
          {
            "t": "ya",
            "inicio": 8.33
          },
          {
            "t": "está",
            "inicio": 8.73
          },
          {
            "t": "fría.",
            "inicio": 9.13
          }
        ]
      }
    ]
  },
  {
    "nivel": 7,
    "etiqueta": "NIVEL 7",
    "nombre": "Escándalos y caídas",
    "dato": "Seungri, Jessica, Jay Park, HyunA y B.I",
    "color": "#ef4444",
    "duracionSeg": 35,
    "segmentos": [
      {
        "archivo": "seg-n7-seungri-burningsun.mp4",
        "duracionSeg": 11.11,
        "etiqueta": "Seungri",
        "texto": "Nivel siete: escándalos y caídas. Seungri pasó de estrella de BIGBANG a cumplir 18 meses de prisión por el caso Burning Sun, con la condena confirmada en 2022.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "siete:",
            "inicio": 0.4
          },
          {
            "t": "escándalos",
            "inicio": 0.79
          },
          {
            "t": "y",
            "inicio": 1.19
          },
          {
            "t": "caídas.",
            "inicio": 1.59
          },
          {
            "t": "Seungri",
            "inicio": 1.98
          },
          {
            "t": "pasó",
            "inicio": 2.38
          },
          {
            "t": "de",
            "inicio": 2.78
          },
          {
            "t": "estrella",
            "inicio": 3.17
          },
          {
            "t": "de",
            "inicio": 3.57
          },
          {
            "t": "BIGBANG",
            "inicio": 3.97
          },
          {
            "t": "a",
            "inicio": 4.37
          },
          {
            "t": "cumplir",
            "inicio": 4.76
          },
          {
            "t": "18",
            "inicio": 5.16
          },
          {
            "t": "meses",
            "inicio": 5.56
          },
          {
            "t": "de",
            "inicio": 5.95
          },
          {
            "t": "prisión",
            "inicio": 6.35
          },
          {
            "t": "por",
            "inicio": 6.75
          },
          {
            "t": "el",
            "inicio": 7.14
          },
          {
            "t": "caso",
            "inicio": 7.54
          },
          {
            "t": "Burning",
            "inicio": 7.94
          },
          {
            "t": "Sun,",
            "inicio": 8.33
          },
          {
            "t": "con",
            "inicio": 8.73
          },
          {
            "t": "la",
            "inicio": 9.13
          },
          {
            "t": "condena",
            "inicio": 9.52
          },
          {
            "t": "confirmada",
            "inicio": 9.92
          },
          {
            "t": "en",
            "inicio": 10.32
          },
          {
            "t": "2022.",
            "inicio": 10.71
          }
        ]
      },
      {
        "archivo": "seg-n7-jessica-fly.mp4",
        "duracionSeg": 6.35,
        "etiqueta": "Jessica",
        "texto": "Jessica fue expulsada de Girls' Generation en 2014 y reconstruyó su carrera fuera de su agencia.",
        "palabras": [
          {
            "t": "Jessica",
            "inicio": 0.0
          },
          {
            "t": "fue",
            "inicio": 0.4
          },
          {
            "t": "expulsada",
            "inicio": 0.79
          },
          {
            "t": "de",
            "inicio": 1.19
          },
          {
            "t": "Girls'",
            "inicio": 1.59
          },
          {
            "t": "Generation",
            "inicio": 1.98
          },
          {
            "t": "en",
            "inicio": 2.38
          },
          {
            "t": "2014",
            "inicio": 2.78
          },
          {
            "t": "y",
            "inicio": 3.17
          },
          {
            "t": "reconstruyó",
            "inicio": 3.57
          },
          {
            "t": "su",
            "inicio": 3.97
          },
          {
            "t": "carrera",
            "inicio": 4.37
          },
          {
            "t": "fuera",
            "inicio": 4.76
          },
          {
            "t": "de",
            "inicio": 5.16
          },
          {
            "t": "su",
            "inicio": 5.56
          },
          {
            "t": "agencia.",
            "inicio": 5.95
          }
        ]
      },
      {
        "archivo": "seg-n7-jaypark-mommae.mp4",
        "duracionSeg": 7.14,
        "etiqueta": "Jay Park",
        "texto": "Jay Park fue expulsado de 2PM en 2009 por mensajes viejos y renació como solista hasta fundar AOMG.",
        "palabras": [
          {
            "t": "Jay",
            "inicio": 0.0
          },
          {
            "t": "Park",
            "inicio": 0.4
          },
          {
            "t": "fue",
            "inicio": 0.79
          },
          {
            "t": "expulsado",
            "inicio": 1.19
          },
          {
            "t": "de",
            "inicio": 1.59
          },
          {
            "t": "2PM",
            "inicio": 1.98
          },
          {
            "t": "en",
            "inicio": 2.38
          },
          {
            "t": "2009",
            "inicio": 2.78
          },
          {
            "t": "por",
            "inicio": 3.17
          },
          {
            "t": "mensajes",
            "inicio": 3.57
          },
          {
            "t": "viejos",
            "inicio": 3.97
          },
          {
            "t": "y",
            "inicio": 4.37
          },
          {
            "t": "renació",
            "inicio": 4.76
          },
          {
            "t": "como",
            "inicio": 5.16
          },
          {
            "t": "solista",
            "inicio": 5.56
          },
          {
            "t": "hasta",
            "inicio": 5.95
          },
          {
            "t": "fundar",
            "inicio": 6.35
          },
          {
            "t": "AOMG.",
            "inicio": 6.75
          }
        ]
      },
      {
        "archivo": "seg-n7-hyuna-cube.mp4",
        "duracionSeg": 4.76,
        "etiqueta": "HyunA",
        "texto": "HyunA perdió su agencia en 2018 por hacer pública su relación. Y",
        "palabras": [
          {
            "t": "HyunA",
            "inicio": 0.0
          },
          {
            "t": "perdió",
            "inicio": 0.4
          },
          {
            "t": "su",
            "inicio": 0.79
          },
          {
            "t": "agencia",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "2018",
            "inicio": 1.98
          },
          {
            "t": "por",
            "inicio": 2.38
          },
          {
            "t": "hacer",
            "inicio": 2.78
          },
          {
            "t": "pública",
            "inicio": 3.17
          },
          {
            "t": "su",
            "inicio": 3.57
          },
          {
            "t": "relación.",
            "inicio": 3.97
          },
          {
            "t": "Y",
            "inicio": 4.37
          }
        ]
      },
      {
        "archivo": "seg-n7-bi-waterfall.mp4",
        "duracionSeg": 5.64,
        "etiqueta": "B.I",
        "texto": "B.I dejó iKON en 2019 en pleno escándalo. Ser solista también es caer solo.",
        "palabras": [
          {
            "t": "B.I",
            "inicio": 0.0
          },
          {
            "t": "dejó",
            "inicio": 0.4
          },
          {
            "t": "iKON",
            "inicio": 0.79
          },
          {
            "t": "en",
            "inicio": 1.19
          },
          {
            "t": "2019",
            "inicio": 1.59
          },
          {
            "t": "en",
            "inicio": 1.98
          },
          {
            "t": "pleno",
            "inicio": 2.38
          },
          {
            "t": "escándalo.",
            "inicio": 2.78
          },
          {
            "t": "Ser",
            "inicio": 3.17
          },
          {
            "t": "solista",
            "inicio": 3.57
          },
          {
            "t": "también",
            "inicio": 3.97
          },
          {
            "t": "es",
            "inicio": 4.37
          },
          {
            "t": "caer",
            "inicio": 4.76
          },
          {
            "t": "solo.",
            "inicio": 5.16
          }
        ]
      }
    ]
  },
  {
    "nivel": 8,
    "etiqueta": "NIVEL 8",
    "nombre": "El costo humano",
    "dato": "Jonghyun, Sulli y Goo Hara, contados con respeto",
    "color": "#f43f5e",
    "duracionSeg": 35,
    "segmentos": [
      {
        "archivo": "seg-n8-jonghyun-sheis.mp4",
        "duracionSeg": 10.71,
        "etiqueta": "Jonghyun",
        "texto": "Nivel ocho: el costo humano. Este nivel se cuenta con respeto. Jonghyun construyó una carrera solista brillante con Base y She Is antes de morir en 2017.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "ocho:",
            "inicio": 0.4
          },
          {
            "t": "el",
            "inicio": 0.79
          },
          {
            "t": "costo",
            "inicio": 1.19
          },
          {
            "t": "humano.",
            "inicio": 1.59
          },
          {
            "t": "Este",
            "inicio": 1.98
          },
          {
            "t": "nivel",
            "inicio": 2.38
          },
          {
            "t": "se",
            "inicio": 2.78
          },
          {
            "t": "cuenta",
            "inicio": 3.17
          },
          {
            "t": "con",
            "inicio": 3.57
          },
          {
            "t": "respeto.",
            "inicio": 3.97
          },
          {
            "t": "Jonghyun",
            "inicio": 4.37
          },
          {
            "t": "construyó",
            "inicio": 4.76
          },
          {
            "t": "una",
            "inicio": 5.16
          },
          {
            "t": "carrera",
            "inicio": 5.56
          },
          {
            "t": "solista",
            "inicio": 5.95
          },
          {
            "t": "brillante",
            "inicio": 6.35
          },
          {
            "t": "con",
            "inicio": 6.75
          },
          {
            "t": "Base",
            "inicio": 7.14
          },
          {
            "t": "y",
            "inicio": 7.54
          },
          {
            "t": "She",
            "inicio": 7.94
          },
          {
            "t": "Is",
            "inicio": 8.33
          },
          {
            "t": "antes",
            "inicio": 8.73
          },
          {
            "t": "de",
            "inicio": 9.13
          },
          {
            "t": "morir",
            "inicio": 9.52
          },
          {
            "t": "en",
            "inicio": 9.92
          },
          {
            "t": "2017.",
            "inicio": 10.32
          }
        ]
      },
      {
        "archivo": "seg-n8-sulli-goblin.mp4",
        "duracionSeg": 5.95,
        "etiqueta": "Sulli",
        "texto": "Sulli debutó en solitario con Goblin en 2019, el mismo año en que la perdimos.",
        "palabras": [
          {
            "t": "Sulli",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.4
          },
          {
            "t": "en",
            "inicio": 0.79
          },
          {
            "t": "solitario",
            "inicio": 1.19
          },
          {
            "t": "con",
            "inicio": 1.59
          },
          {
            "t": "Goblin",
            "inicio": 1.98
          },
          {
            "t": "en",
            "inicio": 2.38
          },
          {
            "t": "2019,",
            "inicio": 2.78
          },
          {
            "t": "el",
            "inicio": 3.17
          },
          {
            "t": "mismo",
            "inicio": 3.57
          },
          {
            "t": "año",
            "inicio": 3.97
          },
          {
            "t": "en",
            "inicio": 4.37
          },
          {
            "t": "que",
            "inicio": 4.76
          },
          {
            "t": "la",
            "inicio": 5.16
          },
          {
            "t": "perdimos.",
            "inicio": 5.56
          }
        ]
      },
      {
        "archivo": "seg-n8-goohara-chocochip.mp4",
        "duracionSeg": 9.92,
        "etiqueta": "Goo Hara",
        "texto": "Goo Hara también se fue en 2019, tras años de acoso en redes. La industria empezó a hablar de salud mental y de pedir ayuda.",
        "palabras": [
          {
            "t": "Goo",
            "inicio": 0.0
          },
          {
            "t": "Hara",
            "inicio": 0.4
          },
          {
            "t": "también",
            "inicio": 0.79
          },
          {
            "t": "se",
            "inicio": 1.19
          },
          {
            "t": "fue",
            "inicio": 1.59
          },
          {
            "t": "en",
            "inicio": 1.98
          },
          {
            "t": "2019,",
            "inicio": 2.38
          },
          {
            "t": "tras",
            "inicio": 2.78
          },
          {
            "t": "años",
            "inicio": 3.17
          },
          {
            "t": "de",
            "inicio": 3.57
          },
          {
            "t": "acoso",
            "inicio": 3.97
          },
          {
            "t": "en",
            "inicio": 4.37
          },
          {
            "t": "redes.",
            "inicio": 4.76
          },
          {
            "t": "La",
            "inicio": 5.16
          },
          {
            "t": "industria",
            "inicio": 5.56
          },
          {
            "t": "empezó",
            "inicio": 5.95
          },
          {
            "t": "a",
            "inicio": 6.35
          },
          {
            "t": "hablar",
            "inicio": 6.75
          },
          {
            "t": "de",
            "inicio": 7.14
          },
          {
            "t": "salud",
            "inicio": 7.54
          },
          {
            "t": "mental",
            "inicio": 7.94
          },
          {
            "t": "y",
            "inicio": 8.33
          },
          {
            "t": "de",
            "inicio": 8.73
          },
          {
            "t": "pedir",
            "inicio": 9.13
          },
          {
            "t": "ayuda.",
            "inicio": 9.52
          }
        ]
      },
      {
        "archivo": "seg-n8-iu-lovepoem.mp4",
        "duracionSeg": 8.42,
        "etiqueta": "IU · Love Poem",
        "texto": "IU escribió Love Poem como una carta de consuelo. Detrás de cada solista hay una persona sola frente a millones.",
        "palabras": [
          {
            "t": "IU",
            "inicio": 0.0
          },
          {
            "t": "escribió",
            "inicio": 0.4
          },
          {
            "t": "Love",
            "inicio": 0.79
          },
          {
            "t": "Poem",
            "inicio": 1.19
          },
          {
            "t": "como",
            "inicio": 1.59
          },
          {
            "t": "una",
            "inicio": 1.98
          },
          {
            "t": "carta",
            "inicio": 2.38
          },
          {
            "t": "de",
            "inicio": 2.78
          },
          {
            "t": "consuelo.",
            "inicio": 3.17
          },
          {
            "t": "Detrás",
            "inicio": 3.57
          },
          {
            "t": "de",
            "inicio": 3.97
          },
          {
            "t": "cada",
            "inicio": 4.37
          },
          {
            "t": "solista",
            "inicio": 4.76
          },
          {
            "t": "hay",
            "inicio": 5.16
          },
          {
            "t": "una",
            "inicio": 5.56
          },
          {
            "t": "persona",
            "inicio": 5.95
          },
          {
            "t": "sola",
            "inicio": 6.35
          },
          {
            "t": "frente",
            "inicio": 6.75
          },
          {
            "t": "a",
            "inicio": 7.14
          },
          {
            "t": "millones.",
            "inicio": 7.54
          }
        ]
      }
    ]
  },
  {
    "nivel": 9,
    "etiqueta": "NIVEL 9",
    "nombre": "El fondo",
    "dato": "Kim Sung-jae y los solistas que la industria dejó atrás",
    "color": "#facc15",
    "duracionSeg": 40,
    "segmentos": [
      {
        "archivo": "seg-n9-kimsungjae-1995.mp4",
        "duracionSeg": 14.68,
        "etiqueta": "Kim Sung-jae",
        "texto": "Nivel nueve: el fondo. Aquí vive el caso sin resolver de Kim Sung-jae: debutó como solista el 19 de noviembre de 1995 y apareció muerto al día siguiente; treinta años después, nadie ha respondido por su muerte.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "nueve:",
            "inicio": 0.4
          },
          {
            "t": "el",
            "inicio": 0.79
          },
          {
            "t": "fondo.",
            "inicio": 1.19
          },
          {
            "t": "Aquí",
            "inicio": 1.59
          },
          {
            "t": "vive",
            "inicio": 1.98
          },
          {
            "t": "el",
            "inicio": 2.38
          },
          {
            "t": "caso",
            "inicio": 2.78
          },
          {
            "t": "sin",
            "inicio": 3.17
          },
          {
            "t": "resolver",
            "inicio": 3.57
          },
          {
            "t": "de",
            "inicio": 3.97
          },
          {
            "t": "Kim",
            "inicio": 4.37
          },
          {
            "t": "Sung-jae:",
            "inicio": 4.76
          },
          {
            "t": "debutó",
            "inicio": 5.16
          },
          {
            "t": "como",
            "inicio": 5.56
          },
          {
            "t": "solista",
            "inicio": 5.95
          },
          {
            "t": "el",
            "inicio": 6.35
          },
          {
            "t": "19",
            "inicio": 6.75
          },
          {
            "t": "de",
            "inicio": 7.14
          },
          {
            "t": "noviembre",
            "inicio": 7.54
          },
          {
            "t": "de",
            "inicio": 7.94
          },
          {
            "t": "1995",
            "inicio": 8.33
          },
          {
            "t": "y",
            "inicio": 8.73
          },
          {
            "t": "apareció",
            "inicio": 9.13
          },
          {
            "t": "muerto",
            "inicio": 9.52
          },
          {
            "t": "al",
            "inicio": 9.92
          },
          {
            "t": "día",
            "inicio": 10.32
          },
          {
            "t": "siguiente;",
            "inicio": 10.71
          },
          {
            "t": "treinta",
            "inicio": 11.11
          },
          {
            "t": "años",
            "inicio": 11.51
          },
          {
            "t": "después,",
            "inicio": 11.9
          },
          {
            "t": "nadie",
            "inicio": 12.3
          },
          {
            "t": "ha",
            "inicio": 12.7
          },
          {
            "t": "respondido",
            "inicio": 13.1
          },
          {
            "t": "por",
            "inicio": 13.49
          },
          {
            "t": "su",
            "inicio": 13.89
          },
          {
            "t": "muerte.",
            "inicio": 14.29
          }
        ]
      },
      {
        "archivo": "seg-n9-juniel-illailla.mp4",
        "duracionSeg": 3.17,
        "etiqueta": "Juniel",
        "texto": "Juniel tuvo un éxito en 2012 y desapareció.",
        "palabras": [
          {
            "t": "Juniel",
            "inicio": 0.0
          },
          {
            "t": "tuvo",
            "inicio": 0.4
          },
          {
            "t": "un",
            "inicio": 0.79
          },
          {
            "t": "éxito",
            "inicio": 1.19
          },
          {
            "t": "en",
            "inicio": 1.59
          },
          {
            "t": "2012",
            "inicio": 1.98
          },
          {
            "t": "y",
            "inicio": 2.38
          },
          {
            "t": "desapareció.",
            "inicio": 2.78
          }
        ]
      },
      {
        "archivo": "seg-n9-shannon-daybreakrain.mp4",
        "duracionSeg": 3.57,
        "etiqueta": "Shannon",
        "texto": "Shannon Williams, una voz prodigio, vio su carrera detenerse.",
        "palabras": [
          {
            "t": "Shannon",
            "inicio": 0.0
          },
          {
            "t": "Williams,",
            "inicio": 0.4
          },
          {
            "t": "una",
            "inicio": 0.79
          },
          {
            "t": "voz",
            "inicio": 1.19
          },
          {
            "t": "prodigio,",
            "inicio": 1.59
          },
          {
            "t": "vio",
            "inicio": 1.98
          },
          {
            "t": "su",
            "inicio": 2.38
          },
          {
            "t": "carrera",
            "inicio": 2.78
          },
          {
            "t": "detenerse.",
            "inicio": 3.17
          }
        ]
      },
      {
        "archivo": "seg-n9-nca-comingsoon.mp4",
        "duracionSeg": 5.16,
        "etiqueta": "NC.A",
        "texto": "NC.A debutó con 17 años y hoy casi nadie recuerda su nombre. Y",
        "palabras": [
          {
            "t": "NC.A",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.4
          },
          {
            "t": "con",
            "inicio": 0.79
          },
          {
            "t": "17",
            "inicio": 1.19
          },
          {
            "t": "años",
            "inicio": 1.59
          },
          {
            "t": "y",
            "inicio": 1.98
          },
          {
            "t": "hoy",
            "inicio": 2.38
          },
          {
            "t": "casi",
            "inicio": 2.78
          },
          {
            "t": "nadie",
            "inicio": 3.17
          },
          {
            "t": "recuerda",
            "inicio": 3.57
          },
          {
            "t": "su",
            "inicio": 3.97
          },
          {
            "t": "nombre.",
            "inicio": 4.37
          },
          {
            "t": "Y",
            "inicio": 4.76
          }
        ]
      },
      {
        "archivo": "seg-n9-leehi-breathe.mp4",
        "duracionSeg": 13.42,
        "etiqueta": "Lee Hi",
        "texto": "Lee Hi pasa años de hiato entre disco y disco. Solistas de un solo éxito que entrenaron años para una sola canción. Dime en los comentarios: ¿hasta qué nivel llegaste tú? Suscríbete, porque seguimos bajando.",
        "palabras": [
          {
            "t": "Lee",
            "inicio": 0.0
          },
          {
            "t": "Hi",
            "inicio": 0.4
          },
          {
            "t": "pasa",
            "inicio": 0.79
          },
          {
            "t": "años",
            "inicio": 1.19
          },
          {
            "t": "de",
            "inicio": 1.59
          },
          {
            "t": "hiato",
            "inicio": 1.98
          },
          {
            "t": "entre",
            "inicio": 2.38
          },
          {
            "t": "disco",
            "inicio": 2.78
          },
          {
            "t": "y",
            "inicio": 3.17
          },
          {
            "t": "disco.",
            "inicio": 3.57
          },
          {
            "t": "Solistas",
            "inicio": 3.97
          },
          {
            "t": "de",
            "inicio": 4.37
          },
          {
            "t": "un",
            "inicio": 4.76
          },
          {
            "t": "solo",
            "inicio": 5.16
          },
          {
            "t": "éxito",
            "inicio": 5.56
          },
          {
            "t": "que",
            "inicio": 5.95
          },
          {
            "t": "entrenaron",
            "inicio": 6.35
          },
          {
            "t": "años",
            "inicio": 6.75
          },
          {
            "t": "para",
            "inicio": 7.14
          },
          {
            "t": "una",
            "inicio": 7.54
          },
          {
            "t": "sola",
            "inicio": 7.94
          },
          {
            "t": "canción.",
            "inicio": 8.33
          },
          {
            "t": "Dime",
            "inicio": 8.73
          },
          {
            "t": "en",
            "inicio": 9.13
          },
          {
            "t": "los",
            "inicio": 9.52
          },
          {
            "t": "comentarios:",
            "inicio": 9.92
          },
          {
            "t": "¿hasta",
            "inicio": 10.32
          },
          {
            "t": "qué",
            "inicio": 10.71
          },
          {
            "t": "nivel",
            "inicio": 11.11
          },
          {
            "t": "llegaste",
            "inicio": 11.51
          },
          {
            "t": "tú?",
            "inicio": 11.9
          },
          {
            "t": "Suscríbete,",
            "inicio": 12.3
          },
          {
            "t": "porque",
            "inicio": 12.7
          },
          {
            "t": "seguimos",
            "inicio": 13.1
          },
          {
            "t": "bajando.",
            "inicio": 13.49
          }
        ]
      }
    ]
  }
];
