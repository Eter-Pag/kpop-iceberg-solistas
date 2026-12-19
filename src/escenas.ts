// Generado con tiempos exactos de Whisper (faster-whisper small) sobre la
// narración sin música. Texto del guion como verdad; Whisper solo aporta tiempos.
export const FPS = 30;
export const DURACION_TOTAL_SEG = 343;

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

export const ESCENAS: Escena[] = [
  {
    "nivel": 0,
    "etiqueta": "EL ICEBERG DE LOS SOLISTAS",
    "nombre": "De la superficie al fondo",
    "dato": "9 niveles · un solo nombre en el cartel",
    "color": "#7dd3fc",
    "duracionSeg": 24,
    "segmentos": [
      {
        "archivo": "seg-intro-escenario-solista.mp4",
        "duracionSeg": 24.0,
        "etiqueta": "El iceberg de los solistas",
        "texto": "Un solo nombre en el cartel. Un solo micrófono. Y estadios enteros cantando. Los solistas del K-pop mueven cifras que muchos grupos envidian, pero su historia es mucho más profunda que los récords. Hoy bajamos nivel por nivel: desde las estrellas que conoce todo el planeta hasta los nombres que la industria dejó en el fondo. Agárrate, porque el agua se pone fría.",
        "palabras": [
          {
            "t": "Un",
            "inicio": 0.0
          },
          {
            "t": "solo",
            "inicio": 0.22
          },
          {
            "t": "nombre",
            "inicio": 0.46
          },
          {
            "t": "en",
            "inicio": 0.86
          },
          {
            "t": "el",
            "inicio": 1.06
          },
          {
            "t": "cartel.",
            "inicio": 1.16
          },
          {
            "t": "Un",
            "inicio": 2.1
          },
          {
            "t": "solo",
            "inicio": 2.38
          },
          {
            "t": "micrófono.",
            "inicio": 2.74
          },
          {
            "t": "Y",
            "inicio": 3.36
          },
          {
            "t": "estadios",
            "inicio": 3.98
          },
          {
            "t": "enteros",
            "inicio": 4.46
          },
          {
            "t": "cantando.",
            "inicio": 5.22
          },
          {
            "t": "Los",
            "inicio": 6.3
          },
          {
            "t": "solistas",
            "inicio": 6.48
          },
          {
            "t": "del",
            "inicio": 6.86
          },
          {
            "t": "K-pop",
            "inicio": 7.1
          },
          {
            "t": "mueven",
            "inicio": 7.52
          },
          {
            "t": "cifras",
            "inicio": 7.94
          },
          {
            "t": "que",
            "inicio": 8.3
          },
          {
            "t": "muchos",
            "inicio": 8.52
          },
          {
            "t": "grupos",
            "inicio": 8.9
          },
          {
            "t": "envidian,",
            "inicio": 9.26
          },
          {
            "t": "pero",
            "inicio": 10.2
          },
          {
            "t": "su",
            "inicio": 10.34
          },
          {
            "t": "historia",
            "inicio": 10.5
          },
          {
            "t": "es",
            "inicio": 10.88
          },
          {
            "t": "mucho",
            "inicio": 11.18
          },
          {
            "t": "más",
            "inicio": 11.58
          },
          {
            "t": "profunda",
            "inicio": 11.82
          },
          {
            "t": "que",
            "inicio": 12.32
          },
          {
            "t": "los",
            "inicio": 12.46
          },
          {
            "t": "récords.",
            "inicio": 12.64
          },
          {
            "t": "Hoy",
            "inicio": 13.52
          },
          {
            "t": "bajamos",
            "inicio": 13.72
          },
          {
            "t": "nivel",
            "inicio": 14.26
          },
          {
            "t": "por",
            "inicio": 14.68
          },
          {
            "t": "nivel:",
            "inicio": 14.96
          },
          {
            "t": "desde",
            "inicio": 15.68
          },
          {
            "t": "las",
            "inicio": 15.86
          },
          {
            "t": "estrellas",
            "inicio": 16.08
          },
          {
            "t": "que",
            "inicio": 16.54
          },
          {
            "t": "conoce",
            "inicio": 16.68
          },
          {
            "t": "todo",
            "inicio": 17.06
          },
          {
            "t": "el",
            "inicio": 17.42
          },
          {
            "t": "planeta",
            "inicio": 17.58
          },
          {
            "t": "hasta",
            "inicio": 18.0
          },
          {
            "t": "los",
            "inicio": 18.54
          },
          {
            "t": "nombres",
            "inicio": 18.74
          },
          {
            "t": "que",
            "inicio": 19.0
          },
          {
            "t": "la",
            "inicio": 19.18
          },
          {
            "t": "industria",
            "inicio": 19.3
          },
          {
            "t": "dejó",
            "inicio": 19.74
          },
          {
            "t": "en",
            "inicio": 20.14
          },
          {
            "t": "el",
            "inicio": 20.26
          },
          {
            "t": "fondo.",
            "inicio": 20.36
          },
          {
            "t": "Agárrate,",
            "inicio": 21.1
          },
          {
            "t": "porque",
            "inicio": 22.12
          },
          {
            "t": "el",
            "inicio": 22.32
          },
          {
            "t": "agua",
            "inicio": 22.52
          },
          {
            "t": "se",
            "inicio": 22.74
          },
          {
            "t": "pone",
            "inicio": 23.0
          },
          {
            "t": "fría.",
            "inicio": 23.4
          }
        ]
      }
    ]
  },
  {
    "nivel": 1,
    "etiqueta": "NIVEL 1",
    "nombre": "La superficie",
    "dato": "PSY · Jungkook · Lisa · Jennie",
    "color": "#38bdf8",
    "duracionSeg": 33,
    "segmentos": [
      {
        "archivo": "seg-n1-psy-gangnam.mp4",
        "duracionSeg": 10.92,
        "etiqueta": "PSY · Gangnam Style",
        "texto": "Nivel uno: la superficie. PSY, el primer artista de la historia en superar los mil millones de vistas en YouTube, en diciembre de 2012, con Gangnam Style.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.12
          },
          {
            "t": "uno:",
            "inicio": 0.38
          },
          {
            "t": "la",
            "inicio": 1.14
          },
          {
            "t": "superficie.",
            "inicio": 1.32
          },
          {
            "t": "PSY,",
            "inicio": 2.52
          },
          {
            "t": "el",
            "inicio": 3.32
          },
          {
            "t": "primer",
            "inicio": 3.48
          },
          {
            "t": "artista",
            "inicio": 3.7
          },
          {
            "t": "de",
            "inicio": 4.18
          },
          {
            "t": "la",
            "inicio": 4.32
          },
          {
            "t": "historia",
            "inicio": 4.4
          },
          {
            "t": "en",
            "inicio": 4.74
          },
          {
            "t": "superar",
            "inicio": 4.94
          },
          {
            "t": "los",
            "inicio": 5.34
          },
          {
            "t": "mil",
            "inicio": 5.5
          },
          {
            "t": "millones",
            "inicio": 5.84
          },
          {
            "t": "de",
            "inicio": 6.22
          },
          {
            "t": "vistas",
            "inicio": 6.5
          },
          {
            "t": "en",
            "inicio": 6.8
          },
          {
            "t": "YouTube,",
            "inicio": 7.04
          },
          {
            "t": "en",
            "inicio": 7.72
          },
          {
            "t": "diciembre",
            "inicio": 7.82
          },
          {
            "t": "de",
            "inicio": 8.22
          },
          {
            "t": "2012,",
            "inicio": 8.38
          },
          {
            "t": "con",
            "inicio": 9.36
          },
          {
            "t": "Gangnam",
            "inicio": 9.52
          },
          {
            "t": "Style.",
            "inicio": 9.94
          }
        ]
      },
      {
        "archivo": "seg-n1-jungkook-seven.mp4",
        "duracionSeg": 11.08,
        "etiqueta": "Jungkook · Seven",
        "texto": "Jungkook, cuyo Seven debutó en el número uno del Billboard Hot 100 y batió el récord Guinness de velocidad en Spotify; su álbum Golden llegó al número dos del Billboard 200.",
        "palabras": [
          {
            "t": "Jungkook,",
            "inicio": 0.0
          },
          {
            "t": "cuyo",
            "inicio": 0.78
          },
          {
            "t": "Seven",
            "inicio": 1.06
          },
          {
            "t": "debutó",
            "inicio": 1.4
          },
          {
            "t": "en",
            "inicio": 2.04
          },
          {
            "t": "el",
            "inicio": 2.12
          },
          {
            "t": "número",
            "inicio": 2.22
          },
          {
            "t": "uno",
            "inicio": 2.46
          },
          {
            "t": "del",
            "inicio": 2.76
          },
          {
            "t": "Billboard",
            "inicio": 2.94
          },
          {
            "t": "Hot",
            "inicio": 3.32
          },
          {
            "t": "100",
            "inicio": 3.68
          },
          {
            "t": "y",
            "inicio": 3.96
          },
          {
            "t": "batió",
            "inicio": 4.36
          },
          {
            "t": "el",
            "inicio": 4.66
          },
          {
            "t": "récord",
            "inicio": 4.78
          },
          {
            "t": "Guinness",
            "inicio": 5.1
          },
          {
            "t": "de",
            "inicio": 5.5
          },
          {
            "t": "velocidad",
            "inicio": 5.62
          },
          {
            "t": "en",
            "inicio": 5.94
          },
          {
            "t": "Spotify;",
            "inicio": 6.22
          },
          {
            "t": "su",
            "inicio": 7.18
          },
          {
            "t": "álbum",
            "inicio": 7.34
          },
          {
            "t": "Golden",
            "inicio": 7.6
          },
          {
            "t": "llegó",
            "inicio": 8.1
          },
          {
            "t": "al",
            "inicio": 8.48
          },
          {
            "t": "número",
            "inicio": 8.68
          },
          {
            "t": "dos",
            "inicio": 8.92
          },
          {
            "t": "del",
            "inicio": 9.24
          },
          {
            "t": "Billboard",
            "inicio": 9.44
          },
          {
            "t": "200.",
            "inicio": 9.88
          }
        ]
      },
      {
        "archivo": "seg-n1-lisa-rockstar.mp4",
        "duracionSeg": 3.72,
        "etiqueta": "Lisa · Rockstar",
        "texto": "Lisa, que llena estadios en solitario con Rockstar. Y",
        "palabras": [
          {
            "t": "Lisa,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.74
          },
          {
            "t": "llena",
            "inicio": 0.8
          },
          {
            "t": "estadios",
            "inicio": 1.06
          },
          {
            "t": "en",
            "inicio": 1.58
          },
          {
            "t": "solitario",
            "inicio": 1.74
          },
          {
            "t": "con",
            "inicio": 2.34
          },
          {
            "t": "Rockstar.",
            "inicio": 2.52
          },
          {
            "t": "Y",
            "inicio": 3.54
          }
        ]
      },
      {
        "archivo": "seg-n1-jennie-solo.mp4",
        "duracionSeg": 7.28,
        "etiqueta": "Jennie · SOLO",
        "texto": "Jennie, la primera de BLACKPINK en debutar sola, en 2018, con SOLO. Esto es solo la punta.",
        "palabras": [
          {
            "t": "Jennie,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.7
          },
          {
            "t": "primera",
            "inicio": 0.76
          },
          {
            "t": "de",
            "inicio": 1.04
          },
          {
            "t": "BLACKPINK",
            "inicio": 1.26
          },
          {
            "t": "en",
            "inicio": 1.8
          },
          {
            "t": "debutar",
            "inicio": 2.02
          },
          {
            "t": "sola,",
            "inicio": 2.48
          },
          {
            "t": "en",
            "inicio": 3.08
          },
          {
            "t": "2018,",
            "inicio": 3.24
          },
          {
            "t": "con",
            "inicio": 3.88
          },
          {
            "t": "SOLO.",
            "inicio": 4.52
          },
          {
            "t": "Esto",
            "inicio": 4.88
          },
          {
            "t": "es",
            "inicio": 5.74
          },
          {
            "t": "solo",
            "inicio": 6.1
          },
          {
            "t": "la",
            "inicio": 6.4
          },
          {
            "t": "punta.",
            "inicio": 6.6
          }
        ]
      }
    ]
  },
  {
    "nivel": 2,
    "etiqueta": "NIVEL 2",
    "nombre": "Bajo la superficie",
    "dato": "Jimin · Rosé · V · Jisoo",
    "color": "#0ea5e9",
    "duracionSeg": 32,
    "segmentos": [
      {
        "archivo": "seg-n2-jimin-likecrazy.mp4",
        "duracionSeg": 13.98,
        "etiqueta": "Jimin · Like Crazy",
        "texto": "Nivel dos: justo bajo la superficie. Jimin hizo historia en abril de 2023: Like Crazy fue la primera canción de un solista coreano en el número uno del Billboard Hot 100, superando el récord de PSY.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.08
          },
          {
            "t": "dos:",
            "inicio": 0.34
          },
          {
            "t": "justo",
            "inicio": 1.16
          },
          {
            "t": "bajo",
            "inicio": 1.72
          },
          {
            "t": "la",
            "inicio": 1.86
          },
          {
            "t": "superficie.",
            "inicio": 2.04
          },
          {
            "t": "Jimin",
            "inicio": 3.28
          },
          {
            "t": "hizo",
            "inicio": 3.62
          },
          {
            "t": "historia",
            "inicio": 3.9
          },
          {
            "t": "en",
            "inicio": 4.3
          },
          {
            "t": "abril",
            "inicio": 4.5
          },
          {
            "t": "de",
            "inicio": 4.8
          },
          {
            "t": "2023:",
            "inicio": 4.92
          },
          {
            "t": "Like",
            "inicio": 6.28
          },
          {
            "t": "Crazy",
            "inicio": 6.56
          },
          {
            "t": "fue",
            "inicio": 7.0
          },
          {
            "t": "la",
            "inicio": 7.48
          },
          {
            "t": "primera",
            "inicio": 7.6
          },
          {
            "t": "canción",
            "inicio": 8.0
          },
          {
            "t": "de",
            "inicio": 8.4
          },
          {
            "t": "un",
            "inicio": 8.62
          },
          {
            "t": "solista",
            "inicio": 8.72
          },
          {
            "t": "coreano",
            "inicio": 9.08
          },
          {
            "t": "en",
            "inicio": 9.54
          },
          {
            "t": "el",
            "inicio": 9.78
          },
          {
            "t": "número",
            "inicio": 9.92
          },
          {
            "t": "uno",
            "inicio": 10.22
          },
          {
            "t": "del",
            "inicio": 10.56
          },
          {
            "t": "Billboard",
            "inicio": 10.74
          },
          {
            "t": "Hot",
            "inicio": 11.08
          },
          {
            "t": "100,",
            "inicio": 11.42
          },
          {
            "t": "superando",
            "inicio": 12.04
          },
          {
            "t": "el",
            "inicio": 12.62
          },
          {
            "t": "récord",
            "inicio": 12.76
          },
          {
            "t": "de",
            "inicio": 13.1
          },
          {
            "t": "PSY.",
            "inicio": 13.26
          }
        ]
      },
      {
        "archivo": "seg-n2-rose-apt.mp4",
        "duracionSeg": 9.64,
        "etiqueta": "Rosé · APT.",
        "texto": "Rosé, con APT. junto a Bruno Mars, llegó a mil millones en Spotify en 99 días, la canción de K-pop más rápida en lograrlo.",
        "palabras": [
          {
            "t": "Rosé,",
            "inicio": 0.0
          },
          {
            "t": "con",
            "inicio": 0.8
          },
          {
            "t": "APT.",
            "inicio": 0.9
          },
          {
            "t": "junto",
            "inicio": 1.54
          },
          {
            "t": "a",
            "inicio": 1.78
          },
          {
            "t": "Bruno",
            "inicio": 1.98
          },
          {
            "t": "Mars,",
            "inicio": 2.14
          },
          {
            "t": "llegó",
            "inicio": 2.84
          },
          {
            "t": "a",
            "inicio": 3.0
          },
          {
            "t": "mil",
            "inicio": 3.2
          },
          {
            "t": "millones",
            "inicio": 3.44
          },
          {
            "t": "en",
            "inicio": 3.82
          },
          {
            "t": "Spotify",
            "inicio": 4.06
          },
          {
            "t": "en",
            "inicio": 4.54
          },
          {
            "t": "99",
            "inicio": 4.92
          },
          {
            "t": "días,",
            "inicio": 5.72
          },
          {
            "t": "la",
            "inicio": 6.62
          },
          {
            "t": "canción",
            "inicio": 6.74
          },
          {
            "t": "de",
            "inicio": 7.06
          },
          {
            "t": "K-pop",
            "inicio": 7.22
          },
          {
            "t": "más",
            "inicio": 7.62
          },
          {
            "t": "rápida",
            "inicio": 8.08
          },
          {
            "t": "en",
            "inicio": 8.6
          },
          {
            "t": "lograrlo.",
            "inicio": 8.68
          }
        ]
      },
      {
        "archivo": "seg-n2-v-slowdancing.mp4",
        "duracionSeg": 2.98,
        "etiqueta": "V · Layover",
        "texto": "V cambió el pop por el jazz en Layover, y",
        "palabras": [
          {
            "t": "V",
            "inicio": 0.0
          },
          {
            "t": "cambió",
            "inicio": 0.24
          },
          {
            "t": "el",
            "inicio": 0.78
          },
          {
            "t": "pop",
            "inicio": 0.92
          },
          {
            "t": "por",
            "inicio": 1.08
          },
          {
            "t": "el",
            "inicio": 1.38
          },
          {
            "t": "jazz",
            "inicio": 1.48
          },
          {
            "t": "en",
            "inicio": 1.74
          },
          {
            "t": "Layover,",
            "inicio": 1.96
          },
          {
            "t": "y",
            "inicio": 2.5
          }
        ]
      },
      {
        "archivo": "seg-n2-jisoo-flower.mp4",
        "duracionSeg": 5.4,
        "etiqueta": "Jisoo · Flower",
        "texto": "Jisoo debutó con la elegancia de Flower. Estrellas mundiales que empezaron en grupos.",
        "palabras": [
          {
            "t": "Jisoo",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.52
          },
          {
            "t": "con",
            "inicio": 0.9
          },
          {
            "t": "la",
            "inicio": 1.02
          },
          {
            "t": "elegancia",
            "inicio": 1.14
          },
          {
            "t": "de",
            "inicio": 1.68
          },
          {
            "t": "Flower.",
            "inicio": 1.84
          },
          {
            "t": "Estrellas",
            "inicio": 2.74
          },
          {
            "t": "mundiales",
            "inicio": 3.3
          },
          {
            "t": "que",
            "inicio": 3.96
          },
          {
            "t": "empezaron",
            "inicio": 4.08
          },
          {
            "t": "en",
            "inicio": 4.62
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
    "dato": "IU · Taeyeon · Baekhyun · Hwasa",
    "color": "#3b82f6",
    "duracionSeg": 37,
    "segmentos": [
      {
        "archivo": "seg-n3-iu-celebrity.mp4",
        "duracionSeg": 13.86,
        "etiqueta": "IU",
        "texto": "Nivel tres: lo que conocen los fans de verdad. IU, que debutó a los 15 años en 2008 y hoy es la reina de las listas coreanas, con 31 canciones en el número uno, más que ningún otro artista en Corea.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.06
          },
          {
            "t": "tres:",
            "inicio": 0.34
          },
          {
            "t": "lo",
            "inicio": 1.2
          },
          {
            "t": "que",
            "inicio": 1.38
          },
          {
            "t": "conocen",
            "inicio": 1.5
          },
          {
            "t": "los",
            "inicio": 1.96
          },
          {
            "t": "fans",
            "inicio": 2.12
          },
          {
            "t": "de",
            "inicio": 2.46
          },
          {
            "t": "verdad.",
            "inicio": 2.64
          },
          {
            "t": "IU,",
            "inicio": 3.56
          },
          {
            "t": "que",
            "inicio": 4.34
          },
          {
            "t": "debutó",
            "inicio": 4.42
          },
          {
            "t": "a",
            "inicio": 4.82
          },
          {
            "t": "los",
            "inicio": 4.9
          },
          {
            "t": "15",
            "inicio": 5.02
          },
          {
            "t": "años",
            "inicio": 5.3
          },
          {
            "t": "en",
            "inicio": 5.64
          },
          {
            "t": "2008",
            "inicio": 5.84
          },
          {
            "t": "y",
            "inicio": 6.38
          },
          {
            "t": "hoy",
            "inicio": 6.84
          },
          {
            "t": "es",
            "inicio": 6.96
          },
          {
            "t": "la",
            "inicio": 7.1
          },
          {
            "t": "reina",
            "inicio": 7.22
          },
          {
            "t": "de",
            "inicio": 7.6
          },
          {
            "t": "las",
            "inicio": 7.74
          },
          {
            "t": "listas",
            "inicio": 7.86
          },
          {
            "t": "coreanas,",
            "inicio": 8.2
          },
          {
            "t": "con",
            "inicio": 8.94
          },
          {
            "t": "31",
            "inicio": 9.16
          },
          {
            "t": "canciones",
            "inicio": 9.6
          },
          {
            "t": "en",
            "inicio": 10.2
          },
          {
            "t": "el",
            "inicio": 10.42
          },
          {
            "t": "número",
            "inicio": 10.56
          },
          {
            "t": "uno,",
            "inicio": 10.76
          },
          {
            "t": "más",
            "inicio": 11.38
          },
          {
            "t": "que",
            "inicio": 11.6
          },
          {
            "t": "ningún",
            "inicio": 11.74
          },
          {
            "t": "otro",
            "inicio": 12.1
          },
          {
            "t": "artista",
            "inicio": 12.38
          },
          {
            "t": "en",
            "inicio": 12.84
          },
          {
            "t": "Corea.",
            "inicio": 12.96
          }
        ]
      },
      {
        "archivo": "seg-n3-taeyeon-i.mp4",
        "duracionSeg": 5.06,
        "etiqueta": "Taeyeon · I",
        "texto": "Taeyeon, la voz de Girls' Generation, solista desde 2015 con I.",
        "palabras": [
          {
            "t": "Taeyeon,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.88
          },
          {
            "t": "voz",
            "inicio": 0.96
          },
          {
            "t": "de",
            "inicio": 1.14
          },
          {
            "t": "Girls'",
            "inicio": 1.32
          },
          {
            "t": "Generation,",
            "inicio": 1.56
          },
          {
            "t": "solista",
            "inicio": 2.5
          },
          {
            "t": "desde",
            "inicio": 2.92
          },
          {
            "t": "2015",
            "inicio": 3.14
          },
          {
            "t": "con",
            "inicio": 3.72
          },
          {
            "t": "I.",
            "inicio": 4.2
          }
        ]
      },
      {
        "archivo": "seg-n3-baekhyun-candy.mp4",
        "duracionSeg": 6.66,
        "etiqueta": "Baekhyun · Delight",
        "texto": "Baekhyun, que en 2020 superó el millón de copias con Delight, el primer solista en 19 años.",
        "palabras": [
          {
            "t": "Baekhyun,",
            "inicio": 0.0
          },
          {
            "t": "que",
            "inicio": 0.98
          },
          {
            "t": "en",
            "inicio": 1.04
          },
          {
            "t": "2020",
            "inicio": 1.18
          },
          {
            "t": "superó",
            "inicio": 1.64
          },
          {
            "t": "el",
            "inicio": 2.16
          },
          {
            "t": "millón",
            "inicio": 2.26
          },
          {
            "t": "de",
            "inicio": 2.66
          },
          {
            "t": "copias",
            "inicio": 2.8
          },
          {
            "t": "con",
            "inicio": 3.14
          },
          {
            "t": "Delight,",
            "inicio": 3.36
          },
          {
            "t": "el",
            "inicio": 3.76
          },
          {
            "t": "primer",
            "inicio": 4.16
          },
          {
            "t": "solista",
            "inicio": 4.46
          },
          {
            "t": "en",
            "inicio": 4.98
          },
          {
            "t": "19",
            "inicio": 5.1
          },
          {
            "t": "años.",
            "inicio": 5.7
          }
        ]
      },
      {
        "archivo": "seg-n3-hwasa-maria.mp4",
        "duracionSeg": 2.64,
        "etiqueta": "Hwasa · Maria",
        "texto": "Hwasa, pura fuerza en Maria.",
        "palabras": [
          {
            "t": "Hwasa,",
            "inicio": 0.0
          },
          {
            "t": "pura",
            "inicio": 0.82
          },
          {
            "t": "fuerza",
            "inicio": 1.18
          },
          {
            "t": "en",
            "inicio": 1.56
          },
          {
            "t": "Maria.",
            "inicio": 1.74
          }
        ]
      },
      {
        "archivo": "seg-n3-sunmi-gashina.mp4",
        "duracionSeg": 3.48,
        "etiqueta": "Sunmi · Gashina",
        "texto": "Sunmi, la reina del baile con Gashina. Y",
        "palabras": [
          {
            "t": "Sunmi,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.8
          },
          {
            "t": "reina",
            "inicio": 0.9
          },
          {
            "t": "del",
            "inicio": 1.24
          },
          {
            "t": "baile",
            "inicio": 1.44
          },
          {
            "t": "con",
            "inicio": 1.74
          },
          {
            "t": "Gashina.",
            "inicio": 2.0
          },
          {
            "t": "Y",
            "inicio": 2.96
          }
        ]
      },
      {
        "archivo": "seg-n3-chungha-gottago.mp4",
        "duracionSeg": 5.3,
        "etiqueta": "Chungha · Gotta Go",
        "texto": "Chungha, precisión total en Gotta Go. Si conoces este nivel, ya eres fandom.",
        "palabras": [
          {
            "t": "Chungha,",
            "inicio": 0.0
          },
          {
            "t": "precisión",
            "inicio": 0.28
          },
          {
            "t": "total",
            "inicio": 0.84
          },
          {
            "t": "en",
            "inicio": 1.3
          },
          {
            "t": "Gotta",
            "inicio": 1.56
          },
          {
            "t": "Go.",
            "inicio": 1.84
          },
          {
            "t": "Si",
            "inicio": 2.6
          },
          {
            "t": "conoces",
            "inicio": 2.8
          },
          {
            "t": "este",
            "inicio": 3.2
          },
          {
            "t": "nivel,",
            "inicio": 3.44
          },
          {
            "t": "ya",
            "inicio": 4.12
          },
          {
            "t": "eres",
            "inicio": 4.26
          },
          {
            "t": "fandom.",
            "inicio": 4.56
          }
        ]
      }
    ]
  },
  {
    "nivel": 4,
    "etiqueta": "NIVEL 4",
    "nombre": "Las leyendas",
    "dato": "Seo Taiji · BoA · Rain · G-Dragon",
    "color": "#6366f1",
    "duracionSeg": 34,
    "segmentos": [
      {
        "archivo": "seg-n4-seotaiji-iknow.mp4",
        "duracionSeg": 10.22,
        "etiqueta": "Seo Taiji · 1992",
        "texto": "Nivel cuatro: las leyendas. Seo Taiji cambió la música coreana en 1992 y triunfó en solitario tras disolver su propio grupo.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.1
          },
          {
            "t": "cuatro:",
            "inicio": 0.3
          },
          {
            "t": "las",
            "inicio": 1.4
          },
          {
            "t": "leyendas.",
            "inicio": 1.58
          },
          {
            "t": "Seo",
            "inicio": 2.8
          },
          {
            "t": "Taiji",
            "inicio": 3.1
          },
          {
            "t": "cambió",
            "inicio": 3.56
          },
          {
            "t": "la",
            "inicio": 4.02
          },
          {
            "t": "música",
            "inicio": 4.14
          },
          {
            "t": "coreana",
            "inicio": 4.44
          },
          {
            "t": "en",
            "inicio": 4.92
          },
          {
            "t": "1992",
            "inicio": 5.1
          },
          {
            "t": "y",
            "inicio": 6.7
          },
          {
            "t": "triunfó",
            "inicio": 7.04
          },
          {
            "t": "en",
            "inicio": 7.4
          },
          {
            "t": "solitario",
            "inicio": 7.54
          },
          {
            "t": "tras",
            "inicio": 8.1
          },
          {
            "t": "disolver",
            "inicio": 8.3
          },
          {
            "t": "su",
            "inicio": 8.76
          },
          {
            "t": "propio",
            "inicio": 9.02
          },
          {
            "t": "grupo.",
            "inicio": 9.34
          }
        ]
      },
      {
        "archivo": "seg-n4-boa-japon.mp4",
        "duracionSeg": 7.08,
        "etiqueta": "BoA · Japón 2002",
        "texto": "BoA fue en 2002 la primera artista coreana en el número uno de Oricon en Japón, con un millón de copias.",
        "palabras": [
          {
            "t": "BoA",
            "inicio": 0.0
          },
          {
            "t": "fue",
            "inicio": 0.46
          },
          {
            "t": "en",
            "inicio": 0.74
          },
          {
            "t": "2002",
            "inicio": 0.9
          },
          {
            "t": "la",
            "inicio": 1.44
          },
          {
            "t": "primera",
            "inicio": 1.72
          },
          {
            "t": "artista",
            "inicio": 2.04
          },
          {
            "t": "coreana",
            "inicio": 2.54
          },
          {
            "t": "en",
            "inicio": 3.0
          },
          {
            "t": "el",
            "inicio": 3.16
          },
          {
            "t": "número",
            "inicio": 3.28
          },
          {
            "t": "uno",
            "inicio": 3.5
          },
          {
            "t": "de",
            "inicio": 3.8
          },
          {
            "t": "Oricon",
            "inicio": 4.0
          },
          {
            "t": "en",
            "inicio": 4.48
          },
          {
            "t": "Japón,",
            "inicio": 4.6
          },
          {
            "t": "con",
            "inicio": 5.02
          },
          {
            "t": "un",
            "inicio": 5.34
          },
          {
            "t": "millón",
            "inicio": 5.6
          },
          {
            "t": "de",
            "inicio": 6.04
          },
          {
            "t": "copias.",
            "inicio": 6.2
          }
        ]
      },
      {
        "archivo": "seg-n4-rain-itsraining.mp4",
        "duracionSeg": 3.62,
        "etiqueta": "Rain · It's Raining",
        "texto": "Rain, la superestrella asiática de It's Raining.",
        "palabras": [
          {
            "t": "Rain,",
            "inicio": 0.0
          },
          {
            "t": "la",
            "inicio": 0.74
          },
          {
            "t": "superestrella",
            "inicio": 0.82
          },
          {
            "t": "asiática",
            "inicio": 1.54
          },
          {
            "t": "de",
            "inicio": 2.06
          },
          {
            "t": "It's",
            "inicio": 2.3
          },
          {
            "t": "Raining.",
            "inicio": 2.68
          }
        ]
      },
      {
        "archivo": "seg-n4-hyori-10minutes.mp4",
        "duracionSeg": 4.3,
        "etiqueta": "Lee Hyori · 10 Minutes",
        "texto": "Lee Hyori, la solista más grande de su época con 10 Minutes. Y",
        "palabras": [
          {
            "t": "Lee",
            "inicio": 0.0
          },
          {
            "t": "Hyori,",
            "inicio": 0.16
          },
          {
            "t": "la",
            "inicio": 0.88
          },
          {
            "t": "solista",
            "inicio": 0.96
          },
          {
            "t": "más",
            "inicio": 1.34
          },
          {
            "t": "grande",
            "inicio": 1.68
          },
          {
            "t": "de",
            "inicio": 2.04
          },
          {
            "t": "su",
            "inicio": 2.2
          },
          {
            "t": "época",
            "inicio": 2.36
          },
          {
            "t": "con",
            "inicio": 2.68
          },
          {
            "t": "10",
            "inicio": 3.0
          },
          {
            "t": "Minutes.",
            "inicio": 3.3
          },
          {
            "t": "Y",
            "inicio": 4.12
          }
        ]
      },
      {
        "archivo": "seg-n4-gdragon-heartbreaker.mp4",
        "duracionSeg": 8.78,
        "etiqueta": "G-Dragon · Heartbreaker",
        "texto": "G-Dragon, el primer idol autor total de su generación, que rompió todo con Heartbreaker. Sin ellos, nada de lo de arriba existiría.",
        "palabras": [
          {
            "t": "G-Dragon,",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.96
          },
          {
            "t": "primer",
            "inicio": 1.06
          },
          {
            "t": "idol",
            "inicio": 1.34
          },
          {
            "t": "autor",
            "inicio": 1.62
          },
          {
            "t": "total",
            "inicio": 2.02
          },
          {
            "t": "de",
            "inicio": 2.5
          },
          {
            "t": "su",
            "inicio": 2.68
          },
          {
            "t": "generación,",
            "inicio": 2.8
          },
          {
            "t": "que",
            "inicio": 3.6
          },
          {
            "t": "rompió",
            "inicio": 3.68
          },
          {
            "t": "todo",
            "inicio": 4.06
          },
          {
            "t": "con",
            "inicio": 4.38
          },
          {
            "t": "Heartbreaker.",
            "inicio": 4.7
          },
          {
            "t": "Sin",
            "inicio": 5.8
          },
          {
            "t": "ellos,",
            "inicio": 5.98
          },
          {
            "t": "nada",
            "inicio": 6.7
          },
          {
            "t": "de",
            "inicio": 7.02
          },
          {
            "t": "lo",
            "inicio": 7.22
          },
          {
            "t": "de",
            "inicio": 7.32
          },
          {
            "t": "arriba",
            "inicio": 7.44
          },
          {
            "t": "existiría.",
            "inicio": 7.72
          }
        ]
      }
    ]
  },
  {
    "nivel": 5,
    "etiqueta": "NIVEL 5",
    "nombre": "El sistema",
    "dato": "Graduación · contratos · sellos propios",
    "color": "#8b5cf6",
    "duracionSeg": 35,
    "segmentos": [
      {
        "archivo": "seg-n5-rose-ontheground.mp4",
        "duracionSeg": 11.46,
        "etiqueta": "Rosé · On The Ground",
        "texto": "Nivel cinco: el sistema. El debut solista funciona como una graduación, y la agencia decide quién la recibe y cuándo: Rosé lo vivió en 2021 con On The Ground.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.08
          },
          {
            "t": "cinco:",
            "inicio": 0.3
          },
          {
            "t": "el",
            "inicio": 1.28
          },
          {
            "t": "sistema.",
            "inicio": 1.4
          },
          {
            "t": "El",
            "inicio": 2.52
          },
          {
            "t": "debut",
            "inicio": 2.68
          },
          {
            "t": "solista",
            "inicio": 2.86
          },
          {
            "t": "funciona",
            "inicio": 3.34
          },
          {
            "t": "como",
            "inicio": 3.74
          },
          {
            "t": "una",
            "inicio": 4.06
          },
          {
            "t": "graduación,",
            "inicio": 4.28
          },
          {
            "t": "y",
            "inicio": 4.9
          },
          {
            "t": "la",
            "inicio": 5.34
          },
          {
            "t": "agencia",
            "inicio": 5.46
          },
          {
            "t": "decide",
            "inicio": 5.82
          },
          {
            "t": "quién",
            "inicio": 6.18
          },
          {
            "t": "la",
            "inicio": 6.56
          },
          {
            "t": "recibe",
            "inicio": 6.72
          },
          {
            "t": "y",
            "inicio": 7.14
          },
          {
            "t": "cuándo:",
            "inicio": 7.38
          },
          {
            "t": "Rosé",
            "inicio": 7.8
          },
          {
            "t": "lo",
            "inicio": 8.56
          },
          {
            "t": "vivió",
            "inicio": 8.72
          },
          {
            "t": "en",
            "inicio": 9.02
          },
          {
            "t": "2021",
            "inicio": 9.12
          },
          {
            "t": "con",
            "inicio": 9.72
          },
          {
            "t": "On",
            "inicio": 10.14
          },
          {
            "t": "The",
            "inicio": 10.48
          },
          {
            "t": "Ground.",
            "inicio": 10.62
          }
        ]
      },
      {
        "archivo": "seg-n5-bp-contratos.mp4",
        "duracionSeg": 6.34,
        "etiqueta": "BLACKPINK y YG",
        "texto": "Los contratos deciden quién manda: en 2023, BLACKPINK renovó con YG solo como grupo y",
        "palabras": [
          {
            "t": "Los",
            "inicio": 0.0
          },
          {
            "t": "contratos",
            "inicio": 0.18
          },
          {
            "t": "deciden",
            "inicio": 0.64
          },
          {
            "t": "quién",
            "inicio": 1.1
          },
          {
            "t": "manda:",
            "inicio": 1.42
          },
          {
            "t": "en",
            "inicio": 2.24
          },
          {
            "t": "2023,",
            "inicio": 2.38
          },
          {
            "t": "BLACKPINK",
            "inicio": 3.52
          },
          {
            "t": "renovó",
            "inicio": 3.98
          },
          {
            "t": "con",
            "inicio": 4.44
          },
          {
            "t": "YG",
            "inicio": 4.62
          },
          {
            "t": "solo",
            "inicio": 5.1
          },
          {
            "t": "como",
            "inicio": 5.42
          },
          {
            "t": "grupo",
            "inicio": 5.68
          },
          {
            "t": "y",
            "inicio": 5.96
          }
        ]
      },
      {
        "archivo": "seg-n5-jennie-oa.mp4",
        "duracionSeg": 2.54,
        "etiqueta": "Jennie · Odd Atelier",
        "texto": "cada integrante creó su propio sello.",
        "palabras": [
          {
            "t": "cada",
            "inicio": 0.0
          },
          {
            "t": "integrante",
            "inicio": 0.26
          },
          {
            "t": "creó",
            "inicio": 0.8
          },
          {
            "t": "su",
            "inicio": 1.16
          },
          {
            "t": "propio",
            "inicio": 1.34
          },
          {
            "t": "sello.",
            "inicio": 1.64
          }
        ]
      },
      {
        "archivo": "seg-n5-got7-encore.mp4",
        "duracionSeg": 9.34,
        "etiqueta": "GOT7 · Encore",
        "texto": "La maldición de los siete años reparte a los grupos entre renovaciones parciales y salidas: GOT7 dejó su agencia en 2021 y se quedó con su nombre. Y",
        "palabras": [
          {
            "t": "La",
            "inicio": 0.0
          },
          {
            "t": "maldición",
            "inicio": 0.18
          },
          {
            "t": "de",
            "inicio": 0.58
          },
          {
            "t": "los",
            "inicio": 0.76
          },
          {
            "t": "siete",
            "inicio": 0.86
          },
          {
            "t": "años",
            "inicio": 1.06
          },
          {
            "t": "reparte",
            "inicio": 1.48
          },
          {
            "t": "a",
            "inicio": 2.06
          },
          {
            "t": "los",
            "inicio": 2.18
          },
          {
            "t": "grupos",
            "inicio": 2.3
          },
          {
            "t": "entre",
            "inicio": 2.56
          },
          {
            "t": "renovaciones",
            "inicio": 2.9
          },
          {
            "t": "parciales",
            "inicio": 3.46
          },
          {
            "t": "y",
            "inicio": 4.24
          },
          {
            "t": "salidas:",
            "inicio": 4.4
          },
          {
            "t": "GOT7",
            "inicio": 5.38
          },
          {
            "t": "dejó",
            "inicio": 5.76
          },
          {
            "t": "su",
            "inicio": 6.22
          },
          {
            "t": "agencia",
            "inicio": 6.34
          },
          {
            "t": "en",
            "inicio": 6.68
          },
          {
            "t": "2021",
            "inicio": 6.84
          },
          {
            "t": "y",
            "inicio": 7.4
          },
          {
            "t": "se",
            "inicio": 7.88
          },
          {
            "t": "quedó",
            "inicio": 7.98
          },
          {
            "t": "con",
            "inicio": 8.26
          },
          {
            "t": "su",
            "inicio": 8.42
          },
          {
            "t": "nombre.",
            "inicio": 8.56
          },
          {
            "t": "Y",
            "inicio": 9.24
          }
        ]
      },
      {
        "archivo": "seg-n5-iu-puro.mp4",
        "duracionSeg": 5.32,
        "etiqueta": "IU, solista pura",
        "texto": "frente a todos están los solistas puros, como IU, que nunca necesitaron un grupo.",
        "palabras": [
          {
            "t": "frente",
            "inicio": 0.0
          },
          {
            "t": "a",
            "inicio": 0.2
          },
          {
            "t": "todos",
            "inicio": 0.42
          },
          {
            "t": "están",
            "inicio": 0.68
          },
          {
            "t": "los",
            "inicio": 1.08
          },
          {
            "t": "solistas",
            "inicio": 1.28
          },
          {
            "t": "puros,",
            "inicio": 1.7
          },
          {
            "t": "como",
            "inicio": 2.42
          },
          {
            "t": "IU,",
            "inicio": 2.7
          },
          {
            "t": "que",
            "inicio": 3.4
          },
          {
            "t": "nunca",
            "inicio": 3.44
          },
          {
            "t": "necesitaron",
            "inicio": 3.7
          },
          {
            "t": "un",
            "inicio": 4.48
          },
          {
            "t": "grupo.",
            "inicio": 4.66
          }
        ]
      }
    ]
  },
  {
    "nivel": 6,
    "etiqueta": "NIVEL 6",
    "nombre": "El precio de ir solo",
    "dato": "Akgae · ventas · sasaengs",
    "color": "#a855f7",
    "duracionSeg": 37,
    "segmentos": [
      {
        "archivo": "seg-n6-akgae-guerra.mp4",
        "duracionSeg": 12.8,
        "etiqueta": "Fans akgae",
        "texto": "Nivel seis: el precio de ir solo. El solista carga con todo: su nombre es la marca entera. Los fans akgae, que apoyan a un solo miembro, convierten cada lanzamiento en una guerra.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.06
          },
          {
            "t": "seis:",
            "inicio": 0.3
          },
          {
            "t": "el",
            "inicio": 0.7
          },
          {
            "t": "precio",
            "inicio": 1.44
          },
          {
            "t": "de",
            "inicio": 1.8
          },
          {
            "t": "ir",
            "inicio": 2.08
          },
          {
            "t": "solo.",
            "inicio": 2.26
          },
          {
            "t": "El",
            "inicio": 3.12
          },
          {
            "t": "solista",
            "inicio": 3.34
          },
          {
            "t": "carga",
            "inicio": 3.76
          },
          {
            "t": "con",
            "inicio": 4.12
          },
          {
            "t": "todo:",
            "inicio": 4.46
          },
          {
            "t": "su",
            "inicio": 5.26
          },
          {
            "t": "nombre",
            "inicio": 5.42
          },
          {
            "t": "es",
            "inicio": 5.76
          },
          {
            "t": "la",
            "inicio": 6.08
          },
          {
            "t": "marca",
            "inicio": 6.2
          },
          {
            "t": "entera.",
            "inicio": 6.58
          },
          {
            "t": "Los",
            "inicio": 7.46
          },
          {
            "t": "fans",
            "inicio": 7.62
          },
          {
            "t": "akgae,",
            "inicio": 7.86
          },
          {
            "t": "que",
            "inicio": 8.62
          },
          {
            "t": "apoyan",
            "inicio": 8.7
          },
          {
            "t": "a",
            "inicio": 9.14
          },
          {
            "t": "un",
            "inicio": 9.24
          },
          {
            "t": "solo",
            "inicio": 9.38
          },
          {
            "t": "miembro,",
            "inicio": 9.56
          },
          {
            "t": "convierten",
            "inicio": 10.12
          },
          {
            "t": "cada",
            "inicio": 10.58
          },
          {
            "t": "lanzamiento",
            "inicio": 10.96
          },
          {
            "t": "en",
            "inicio": 11.6
          },
          {
            "t": "una",
            "inicio": 11.82
          },
          {
            "t": "guerra.",
            "inicio": 12.0
          }
        ]
      },
      {
        "archivo": "seg-n6-ventas-examen.mp4",
        "duracionSeg": 3.34,
        "etiqueta": "Ventas de la semana 1",
        "texto": "Las ventas de la primera semana se publican como un examen:",
        "palabras": [
          {
            "t": "Las",
            "inicio": 0.0
          },
          {
            "t": "ventas",
            "inicio": 0.14
          },
          {
            "t": "de",
            "inicio": 0.46
          },
          {
            "t": "la",
            "inicio": 0.58
          },
          {
            "t": "primera",
            "inicio": 0.68
          },
          {
            "t": "semana",
            "inicio": 0.9
          },
          {
            "t": "se",
            "inicio": 1.38
          },
          {
            "t": "publican",
            "inicio": 1.56
          },
          {
            "t": "como",
            "inicio": 2.04
          },
          {
            "t": "un",
            "inicio": 2.28
          },
          {
            "t": "examen:",
            "inicio": 2.5
          }
        ]
      },
      {
        "archivo": "seg-n6-comparacion-grupo.mp4",
        "duracionSeg": 3.52,
        "etiqueta": "Solista vs. grupo",
        "texto": "si no superas a tu grupo, el titular es fracaso.",
        "palabras": [
          {
            "t": "si",
            "inicio": 0.0
          },
          {
            "t": "no",
            "inicio": 0.1
          },
          {
            "t": "superas",
            "inicio": 0.28
          },
          {
            "t": "a",
            "inicio": 0.7
          },
          {
            "t": "tu",
            "inicio": 0.82
          },
          {
            "t": "grupo,",
            "inicio": 0.92
          },
          {
            "t": "el",
            "inicio": 1.56
          },
          {
            "t": "titular",
            "inicio": 1.66
          },
          {
            "t": "es",
            "inicio": 2.06
          },
          {
            "t": "fracaso.",
            "inicio": 2.48
          }
        ]
      },
      {
        "archivo": "seg-n6-escenario-solo.mp4",
        "duracionSeg": 5.52,
        "etiqueta": "Solo en el escenario",
        "texto": "En el escenario nadie te cubre: una sola persona sostiene dos horas de concierto. Y la",
        "palabras": [
          {
            "t": "En",
            "inicio": 0.0
          },
          {
            "t": "el",
            "inicio": 0.14
          },
          {
            "t": "escenario",
            "inicio": 0.24
          },
          {
            "t": "nadie",
            "inicio": 1.02
          },
          {
            "t": "te",
            "inicio": 1.22
          },
          {
            "t": "cubre:",
            "inicio": 1.44
          },
          {
            "t": "una",
            "inicio": 2.12
          },
          {
            "t": "sola",
            "inicio": 2.36
          },
          {
            "t": "persona",
            "inicio": 2.58
          },
          {
            "t": "sostiene",
            "inicio": 3.06
          },
          {
            "t": "dos",
            "inicio": 3.56
          },
          {
            "t": "horas",
            "inicio": 3.86
          },
          {
            "t": "de",
            "inicio": 4.22
          },
          {
            "t": "concierto.",
            "inicio": 4.38
          },
          {
            "t": "Y",
            "inicio": 5.24
          },
          {
            "t": "la",
            "inicio": 5.42
          }
        ]
      },
      {
        "archivo": "seg-n6-sasaengs-acoso.mp4",
        "duracionSeg": 11.82,
        "etiqueta": "Sasaengs",
        "texto": "presión por la imagen y la perfección no descansa, con las sasaengs acosando en aeropuertos y casas a una persona que viaja con menos equipo que un grupo entero. Aquí el agua ya está fría.",
        "palabras": [
          {
            "t": "presión",
            "inicio": 0.0
          },
          {
            "t": "por",
            "inicio": 0.36
          },
          {
            "t": "la",
            "inicio": 0.58
          },
          {
            "t": "imagen",
            "inicio": 0.7
          },
          {
            "t": "y",
            "inicio": 1.04
          },
          {
            "t": "la",
            "inicio": 1.2
          },
          {
            "t": "perfección",
            "inicio": 1.3
          },
          {
            "t": "no",
            "inicio": 1.86
          },
          {
            "t": "descansa,",
            "inicio": 2.26
          },
          {
            "t": "con",
            "inicio": 2.8
          },
          {
            "t": "las",
            "inicio": 3.2
          },
          {
            "t": "sasaengs",
            "inicio": 3.34
          },
          {
            "t": "acosando",
            "inicio": 4.02
          },
          {
            "t": "en",
            "inicio": 4.5
          },
          {
            "t": "aeropuertos",
            "inicio": 4.64
          },
          {
            "t": "y",
            "inicio": 5.2
          },
          {
            "t": "casas",
            "inicio": 5.4
          },
          {
            "t": "a",
            "inicio": 5.78
          },
          {
            "t": "una",
            "inicio": 6.0
          },
          {
            "t": "persona",
            "inicio": 6.12
          },
          {
            "t": "que",
            "inicio": 6.5
          },
          {
            "t": "viaja",
            "inicio": 6.74
          },
          {
            "t": "con",
            "inicio": 7.02
          },
          {
            "t": "menos",
            "inicio": 7.28
          },
          {
            "t": "equipo",
            "inicio": 7.56
          },
          {
            "t": "que",
            "inicio": 7.96
          },
          {
            "t": "un",
            "inicio": 8.18
          },
          {
            "t": "grupo",
            "inicio": 8.34
          },
          {
            "t": "entero.",
            "inicio": 8.64
          },
          {
            "t": "Aquí",
            "inicio": 9.46
          },
          {
            "t": "el",
            "inicio": 9.8
          },
          {
            "t": "agua",
            "inicio": 10.28
          },
          {
            "t": "ya",
            "inicio": 10.54
          },
          {
            "t": "está",
            "inicio": 10.84
          },
          {
            "t": "fría.",
            "inicio": 11.08
          }
        ],
        "vertical": true
      }
    ]
  },
  {
    "nivel": 7,
    "etiqueta": "NIVEL 7",
    "nombre": "Escándalos y caídas",
    "dato": "Burning Sun · salidas · renacimientos",
    "color": "#ef4444",
    "duracionSeg": 36,
    "segmentos": [
      {
        "archivo": "seg-n7-seungri-burningsun.mp4",
        "duracionSeg": 11.64,
        "etiqueta": "Seungri · Burning Sun",
        "texto": "Nivel siete: escándalos y caídas. Seungri pasó de estrella de BIGBANG a cumplir 18 meses de prisión por el caso Burning Sun, con la condena confirmada en 2022.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.06
          },
          {
            "t": "siete:",
            "inicio": 0.3
          },
          {
            "t": "escándalos",
            "inicio": 1.38
          },
          {
            "t": "y",
            "inicio": 2.0
          },
          {
            "t": "caídas.",
            "inicio": 2.12
          },
          {
            "t": "Seungri",
            "inicio": 3.24
          },
          {
            "t": "pasó",
            "inicio": 3.76
          },
          {
            "t": "de",
            "inicio": 4.02
          },
          {
            "t": "estrella",
            "inicio": 4.24
          },
          {
            "t": "de",
            "inicio": 4.62
          },
          {
            "t": "BIGBANG",
            "inicio": 4.78
          },
          {
            "t": "a",
            "inicio": 5.24
          },
          {
            "t": "cumplir",
            "inicio": 5.52
          },
          {
            "t": "18",
            "inicio": 5.88
          },
          {
            "t": "meses",
            "inicio": 6.28
          },
          {
            "t": "de",
            "inicio": 6.72
          },
          {
            "t": "prisión",
            "inicio": 6.96
          },
          {
            "t": "por",
            "inicio": 7.32
          },
          {
            "t": "el",
            "inicio": 7.52
          },
          {
            "t": "caso",
            "inicio": 7.68
          },
          {
            "t": "Burning",
            "inicio": 7.84
          },
          {
            "t": "Sun,",
            "inicio": 8.3
          },
          {
            "t": "con",
            "inicio": 8.96
          },
          {
            "t": "la",
            "inicio": 9.1
          },
          {
            "t": "condena",
            "inicio": 9.2
          },
          {
            "t": "confirmada",
            "inicio": 9.6
          },
          {
            "t": "en",
            "inicio": 10.14
          },
          {
            "t": "2022.",
            "inicio": 10.3
          }
        ]
      },
      {
        "archivo": "seg-n7-jessica-fly.mp4",
        "duracionSeg": 5.58,
        "etiqueta": "Jessica · Fly",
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
            "inicio": 0.72
          },
          {
            "t": "de",
            "inicio": 1.2
          },
          {
            "t": "Girls'",
            "inicio": 1.38
          },
          {
            "t": "Generation",
            "inicio": 1.62
          },
          {
            "t": "en",
            "inicio": 2.16
          },
          {
            "t": "2014",
            "inicio": 2.34
          },
          {
            "t": "y",
            "inicio": 2.94
          },
          {
            "t": "reconstruyó",
            "inicio": 3.5
          },
          {
            "t": "su",
            "inicio": 4.08
          },
          {
            "t": "carrera",
            "inicio": 4.2
          },
          {
            "t": "fuera",
            "inicio": 4.54
          },
          {
            "t": "de",
            "inicio": 4.92
          },
          {
            "t": "su",
            "inicio": 5.12
          },
          {
            "t": "agencia.",
            "inicio": 5.22
          }
        ]
      },
      {
        "archivo": "seg-n7-jaypark-mommae.mp4",
        "duracionSeg": 7.96,
        "etiqueta": "Jay Park",
        "texto": "Jay Park fue expulsado de 2PM en 2009 por mensajes viejos y renació como solista hasta fundar AOMG.",
        "palabras": [
          {
            "t": "Jay",
            "inicio": 0.0
          },
          {
            "t": "Park",
            "inicio": 0.78
          },
          {
            "t": "fue",
            "inicio": 1.04
          },
          {
            "t": "expulsado",
            "inicio": 1.3
          },
          {
            "t": "de",
            "inicio": 1.8
          },
          {
            "t": "2PM",
            "inicio": 1.98
          },
          {
            "t": "en",
            "inicio": 2.48
          },
          {
            "t": "2009",
            "inicio": 2.76
          },
          {
            "t": "por",
            "inicio": 3.3
          },
          {
            "t": "mensajes",
            "inicio": 3.62
          },
          {
            "t": "viejos",
            "inicio": 4.0
          },
          {
            "t": "y",
            "inicio": 4.48
          },
          {
            "t": "renació",
            "inicio": 4.9
          },
          {
            "t": "como",
            "inicio": 5.32
          },
          {
            "t": "solista",
            "inicio": 5.5
          },
          {
            "t": "hasta",
            "inicio": 5.96
          },
          {
            "t": "fundar",
            "inicio": 6.28
          },
          {
            "t": "AOMG.",
            "inicio": 6.68
          }
        ]
      },
      {
        "archivo": "seg-n7-hyuna-cube.mp4",
        "duracionSeg": 4.36,
        "etiqueta": "HyunA",
        "texto": "HyunA perdió su agencia en 2018 por hacer pública su relación. Y",
        "palabras": [
          {
            "t": "HyunA",
            "inicio": 0.0
          },
          {
            "t": "perdió",
            "inicio": 0.28
          },
          {
            "t": "su",
            "inicio": 0.88
          },
          {
            "t": "agencia",
            "inicio": 0.98
          },
          {
            "t": "en",
            "inicio": 1.32
          },
          {
            "t": "2018",
            "inicio": 1.46
          },
          {
            "t": "por",
            "inicio": 1.98
          },
          {
            "t": "hacer",
            "inicio": 2.52
          },
          {
            "t": "pública",
            "inicio": 2.7
          },
          {
            "t": "su",
            "inicio": 3.14
          },
          {
            "t": "relación.",
            "inicio": 3.38
          },
          {
            "t": "Y",
            "inicio": 3.76
          }
        ]
      },
      {
        "archivo": "seg-n7-bi-waterfall.mp4",
        "duracionSeg": 6.46,
        "etiqueta": "B.I · Waterfall",
        "texto": "B.I dejó iKON en 2019 en pleno escándalo. Ser solista también es caer solo.",
        "palabras": [
          {
            "t": "B.I",
            "inicio": 0.0
          },
          {
            "t": "dejó",
            "inicio": 0.34
          },
          {
            "t": "iKON",
            "inicio": 0.86
          },
          {
            "t": "en",
            "inicio": 1.16
          },
          {
            "t": "2019",
            "inicio": 1.3
          },
          {
            "t": "en",
            "inicio": 2.06
          },
          {
            "t": "pleno",
            "inicio": 2.5
          },
          {
            "t": "escándalo.",
            "inicio": 3.0
          },
          {
            "t": "Ser",
            "inicio": 4.08
          },
          {
            "t": "solista",
            "inicio": 4.22
          },
          {
            "t": "también",
            "inicio": 4.74
          },
          {
            "t": "es",
            "inicio": 5.36
          },
          {
            "t": "caer",
            "inicio": 5.6
          },
          {
            "t": "solo.",
            "inicio": 5.86
          }
        ]
      }
    ]
  },
  {
    "nivel": 8,
    "etiqueta": "NIVEL 8",
    "nombre": "El costo humano",
    "dato": "Jonghyun · Sulli · Goo Hara",
    "color": "#f43f5e",
    "duracionSeg": 34,
    "segmentos": [
      {
        "archivo": "seg-n8-jonghyun-sheis.mp4",
        "duracionSeg": 12.08,
        "etiqueta": "Jonghyun · She Is",
        "texto": "Nivel ocho: el costo humano. Este nivel se cuenta con respeto. Jonghyun construyó una carrera solista brillante con Base y She Is antes de morir en 2017.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.1
          },
          {
            "t": "ocho:",
            "inicio": 0.3
          },
          {
            "t": "el",
            "inicio": 1.28
          },
          {
            "t": "costo",
            "inicio": 1.42
          },
          {
            "t": "humano.",
            "inicio": 1.94
          },
          {
            "t": "Este",
            "inicio": 2.88
          },
          {
            "t": "nivel",
            "inicio": 3.16
          },
          {
            "t": "se",
            "inicio": 3.48
          },
          {
            "t": "cuenta",
            "inicio": 3.78
          },
          {
            "t": "con",
            "inicio": 4.12
          },
          {
            "t": "respeto.",
            "inicio": 4.36
          },
          {
            "t": "Jonghyun",
            "inicio": 5.5
          },
          {
            "t": "construyó",
            "inicio": 6.02
          },
          {
            "t": "una",
            "inicio": 6.68
          },
          {
            "t": "carrera",
            "inicio": 6.84
          },
          {
            "t": "solista",
            "inicio": 7.18
          },
          {
            "t": "brillante",
            "inicio": 7.66
          },
          {
            "t": "con",
            "inicio": 8.28
          },
          {
            "t": "Base",
            "inicio": 8.56
          },
          {
            "t": "y",
            "inicio": 8.86
          },
          {
            "t": "She",
            "inicio": 9.2
          },
          {
            "t": "Is",
            "inicio": 9.64
          },
          {
            "t": "antes",
            "inicio": 9.64
          },
          {
            "t": "de",
            "inicio": 10.1
          },
          {
            "t": "morir",
            "inicio": 10.32
          },
          {
            "t": "en",
            "inicio": 10.6
          },
          {
            "t": "2017.",
            "inicio": 10.74
          }
        ]
      },
      {
        "archivo": "seg-n8-sulli-goblin.mp4",
        "duracionSeg": 5.8,
        "etiqueta": "Sulli · Goblin",
        "texto": "Sulli debutó en solitario con Goblin en 2019, el mismo año en que la perdimos.",
        "palabras": [
          {
            "t": "Sulli",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.34
          },
          {
            "t": "en",
            "inicio": 0.9
          },
          {
            "t": "solitario",
            "inicio": 1.0
          },
          {
            "t": "con",
            "inicio": 1.54
          },
          {
            "t": "Goblin",
            "inicio": 1.72
          },
          {
            "t": "en",
            "inicio": 2.16
          },
          {
            "t": "2019,",
            "inicio": 2.4
          },
          {
            "t": "el",
            "inicio": 3.7
          },
          {
            "t": "mismo",
            "inicio": 3.84
          },
          {
            "t": "año",
            "inicio": 4.14
          },
          {
            "t": "en",
            "inicio": 4.46
          },
          {
            "t": "que",
            "inicio": 4.62
          },
          {
            "t": "la",
            "inicio": 4.68
          },
          {
            "t": "perdimos.",
            "inicio": 4.82
          }
        ]
      },
      {
        "archivo": "seg-n8-goohara-chocochip.mp4",
        "duracionSeg": 4.72,
        "etiqueta": "Goo Hara",
        "texto": "Goo Hara también se fue en 2019, tras años de acoso en redes.",
        "palabras": [
          {
            "t": "Goo",
            "inicio": 0.0
          },
          {
            "t": "Hara",
            "inicio": 0.5
          },
          {
            "t": "también",
            "inicio": 0.5
          },
          {
            "t": "se",
            "inicio": 0.96
          },
          {
            "t": "fue",
            "inicio": 1.18
          },
          {
            "t": "en",
            "inicio": 1.36
          },
          {
            "t": "2019,",
            "inicio": 1.5
          },
          {
            "t": "tras",
            "inicio": 2.62
          },
          {
            "t": "años",
            "inicio": 2.8
          },
          {
            "t": "de",
            "inicio": 3.18
          },
          {
            "t": "acoso",
            "inicio": 3.36
          },
          {
            "t": "en",
            "inicio": 3.72
          },
          {
            "t": "redes.",
            "inicio": 3.92
          }
        ]
      },
      {
        "archivo": "seg-n8-iu-lovepoem.mp4",
        "duracionSeg": 11.4,
        "etiqueta": "IU · Love Poem",
        "texto": "La industria empezó a hablar de salud mental y de pedir ayuda. IU escribió Love Poem como una carta de consuelo. Detrás de cada solista hay una persona sola frente a millones.",
        "palabras": [
          {
            "t": "La",
            "inicio": 0.0
          },
          {
            "t": "industria",
            "inicio": 0.16
          },
          {
            "t": "empezó",
            "inicio": 0.58
          },
          {
            "t": "a",
            "inicio": 0.98
          },
          {
            "t": "hablar",
            "inicio": 1.06
          },
          {
            "t": "de",
            "inicio": 1.24
          },
          {
            "t": "salud",
            "inicio": 1.4
          },
          {
            "t": "mental",
            "inicio": 1.66
          },
          {
            "t": "y",
            "inicio": 2.08
          },
          {
            "t": "de",
            "inicio": 2.4
          },
          {
            "t": "pedir",
            "inicio": 2.52
          },
          {
            "t": "ayuda.",
            "inicio": 2.8
          },
          {
            "t": "IU",
            "inicio": 3.64
          },
          {
            "t": "escribió",
            "inicio": 3.94
          },
          {
            "t": "Love",
            "inicio": 4.62
          },
          {
            "t": "Poem",
            "inicio": 4.92
          },
          {
            "t": "como",
            "inicio": 5.32
          },
          {
            "t": "una",
            "inicio": 5.54
          },
          {
            "t": "carta",
            "inicio": 5.78
          },
          {
            "t": "de",
            "inicio": 6.14
          },
          {
            "t": "consuelo.",
            "inicio": 6.32
          },
          {
            "t": "Detrás",
            "inicio": 7.28
          },
          {
            "t": "de",
            "inicio": 7.62
          },
          {
            "t": "cada",
            "inicio": 7.78
          },
          {
            "t": "solista",
            "inicio": 8.0
          },
          {
            "t": "hay",
            "inicio": 8.62
          },
          {
            "t": "una",
            "inicio": 8.98
          },
          {
            "t": "persona",
            "inicio": 9.12
          },
          {
            "t": "sola",
            "inicio": 9.54
          },
          {
            "t": "frente",
            "inicio": 9.94
          },
          {
            "t": "a",
            "inicio": 10.28
          },
          {
            "t": "millones.",
            "inicio": 10.52
          }
        ]
      }
    ]
  },
  {
    "nivel": 9,
    "etiqueta": "NIVEL 9",
    "nombre": "El fondo",
    "dato": "Casos sin resolver y nombres olvidados",
    "color": "#facc15",
    "duracionSeg": 41,
    "segmentos": [
      {
        "archivo": "seg-n9-kimsungjae-1995.mp4",
        "duracionSeg": 15.4,
        "etiqueta": "Kim Sung-jae · 1995",
        "texto": "Nivel nueve: el fondo. Aquí vive el caso sin resolver de Kim Sung-jae: debutó como solista el 19 de noviembre de 1995 y apareció muerto al día siguiente; treinta años después, nadie ha respondido por su muerte.",
        "palabras": [
          {
            "t": "Nivel",
            "inicio": 0.0
          },
          {
            "t": "nueve:",
            "inicio": 0.3
          },
          {
            "t": "el",
            "inicio": 1.18
          },
          {
            "t": "fondo.",
            "inicio": 1.38
          },
          {
            "t": "Aquí",
            "inicio": 2.44
          },
          {
            "t": "vive",
            "inicio": 2.66
          },
          {
            "t": "el",
            "inicio": 2.8
          },
          {
            "t": "caso",
            "inicio": 3.02
          },
          {
            "t": "sin",
            "inicio": 3.2
          },
          {
            "t": "resolver",
            "inicio": 3.46
          },
          {
            "t": "de",
            "inicio": 3.84
          },
          {
            "t": "Kim",
            "inicio": 4.14
          },
          {
            "t": "Sung-jae:",
            "inicio": 4.36
          },
          {
            "t": "debutó",
            "inicio": 4.94
          },
          {
            "t": "como",
            "inicio": 5.78
          },
          {
            "t": "solista",
            "inicio": 5.94
          },
          {
            "t": "el",
            "inicio": 6.38
          },
          {
            "t": "19",
            "inicio": 6.5
          },
          {
            "t": "de",
            "inicio": 6.88
          },
          {
            "t": "noviembre",
            "inicio": 7.08
          },
          {
            "t": "de",
            "inicio": 7.48
          },
          {
            "t": "1995",
            "inicio": 7.66
          },
          {
            "t": "y",
            "inicio": 9.18
          },
          {
            "t": "apareció",
            "inicio": 9.54
          },
          {
            "t": "muerto",
            "inicio": 9.96
          },
          {
            "t": "al",
            "inicio": 10.38
          },
          {
            "t": "día",
            "inicio": 10.56
          },
          {
            "t": "siguiente;",
            "inicio": 10.68
          },
          {
            "t": "treinta",
            "inicio": 11.68
          },
          {
            "t": "años",
            "inicio": 11.96
          },
          {
            "t": "después,",
            "inicio": 12.24
          },
          {
            "t": "nadie",
            "inicio": 13.08
          },
          {
            "t": "ha",
            "inicio": 13.42
          },
          {
            "t": "respondido",
            "inicio": 13.62
          },
          {
            "t": "por",
            "inicio": 14.14
          },
          {
            "t": "su",
            "inicio": 14.34
          },
          {
            "t": "muerte.",
            "inicio": 14.48
          }
        ]
      },
      {
        "archivo": "seg-n9-juniel-illailla.mp4",
        "duracionSeg": 3.1,
        "etiqueta": "Juniel · illa illa",
        "texto": "Juniel tuvo un éxito en 2012 y desapareció.",
        "palabras": [
          {
            "t": "Juniel",
            "inicio": 0.0
          },
          {
            "t": "tuvo",
            "inicio": 0.26
          },
          {
            "t": "un",
            "inicio": 0.46
          },
          {
            "t": "éxito",
            "inicio": 0.66
          },
          {
            "t": "en",
            "inicio": 0.96
          },
          {
            "t": "2012",
            "inicio": 1.1
          },
          {
            "t": "y",
            "inicio": 1.5
          },
          {
            "t": "desapareció.",
            "inicio": 1.98
          }
        ]
      },
      {
        "archivo": "seg-n9-shannon-daybreakrain.mp4",
        "duracionSeg": 4.08,
        "etiqueta": "Shannon Williams",
        "texto": "Shannon Williams, una voz prodigio, vio su carrera detenerse.",
        "palabras": [
          {
            "t": "Shannon",
            "inicio": 0.0
          },
          {
            "t": "Williams,",
            "inicio": 0.28
          },
          {
            "t": "una",
            "inicio": 1.04
          },
          {
            "t": "voz",
            "inicio": 1.18
          },
          {
            "t": "prodigio,",
            "inicio": 1.4
          },
          {
            "t": "vio",
            "inicio": 2.38
          },
          {
            "t": "su",
            "inicio": 2.5
          },
          {
            "t": "carrera",
            "inicio": 2.66
          },
          {
            "t": "detenerse.",
            "inicio": 3.02
          }
        ]
      },
      {
        "archivo": "seg-n9-nca-comingsoon.mp4",
        "duracionSeg": 5.32,
        "etiqueta": "NC.A",
        "texto": "NC.A debutó con 17 años y hoy casi nadie recuerda su nombre. Y",
        "palabras": [
          {
            "t": "NC.A",
            "inicio": 0.0
          },
          {
            "t": "debutó",
            "inicio": 0.52
          },
          {
            "t": "con",
            "inicio": 1.06
          },
          {
            "t": "17",
            "inicio": 1.22
          },
          {
            "t": "años",
            "inicio": 1.72
          },
          {
            "t": "y",
            "inicio": 2.14
          },
          {
            "t": "hoy",
            "inicio": 2.64
          },
          {
            "t": "casi",
            "inicio": 2.76
          },
          {
            "t": "nadie",
            "inicio": 2.98
          },
          {
            "t": "recuerda",
            "inicio": 3.5
          },
          {
            "t": "su",
            "inicio": 4.0
          },
          {
            "t": "nombre.",
            "inicio": 4.12
          },
          {
            "t": "Y",
            "inicio": 4.92
          }
        ]
      },
      {
        "archivo": "seg-n9-leehi-breathe.mp4",
        "duracionSeg": 13.1,
        "etiqueta": "Lee Hi · Breathe",
        "texto": "Lee Hi pasa años de hiato entre disco y disco. Solistas de un solo éxito que entrenaron años para una sola canción. Dime en los comentarios: ¿hasta qué nivel llegaste tú? Suscríbete, porque seguimos bajando.",
        "palabras": [
          {
            "t": "Lee",
            "inicio": 0.0
          },
          {
            "t": "Hi",
            "inicio": 0.0
          },
          {
            "t": "pasa",
            "inicio": 0.0
          },
          {
            "t": "años",
            "inicio": 0.52
          },
          {
            "t": "de",
            "inicio": 0.92
          },
          {
            "t": "hiato",
            "inicio": 1.14
          },
          {
            "t": "entre",
            "inicio": 1.42
          },
          {
            "t": "disco",
            "inicio": 1.68
          },
          {
            "t": "y",
            "inicio": 2.06
          },
          {
            "t": "disco.",
            "inicio": 2.22
          },
          {
            "t": "Solistas",
            "inicio": 2.5
          },
          {
            "t": "de",
            "inicio": 3.36
          },
          {
            "t": "un",
            "inicio": 3.58
          },
          {
            "t": "solo",
            "inicio": 3.74
          },
          {
            "t": "éxito",
            "inicio": 3.94
          },
          {
            "t": "que",
            "inicio": 4.38
          },
          {
            "t": "entrenaron",
            "inicio": 4.54
          },
          {
            "t": "años",
            "inicio": 5.02
          },
          {
            "t": "para",
            "inicio": 5.5
          },
          {
            "t": "una",
            "inicio": 5.82
          },
          {
            "t": "sola",
            "inicio": 6.04
          },
          {
            "t": "canción.",
            "inicio": 6.36
          },
          {
            "t": "Dime",
            "inicio": 7.26
          },
          {
            "t": "en",
            "inicio": 7.58
          },
          {
            "t": "los",
            "inicio": 7.7
          },
          {
            "t": "comentarios:",
            "inicio": 7.76
          },
          {
            "t": "¿hasta",
            "inicio": 8.22
          },
          {
            "t": "qué",
            "inicio": 8.98
          },
          {
            "t": "nivel",
            "inicio": 9.24
          },
          {
            "t": "llegaste",
            "inicio": 9.54
          },
          {
            "t": "tú?",
            "inicio": 10.02
          },
          {
            "t": "Suscríbete,",
            "inicio": 10.7
          },
          {
            "t": "porque",
            "inicio": 11.34
          },
          {
            "t": "seguimos",
            "inicio": 11.76
          },
          {
            "t": "bajando.",
            "inicio": 12.32
          }
        ]
      }
    ]
  }
];
