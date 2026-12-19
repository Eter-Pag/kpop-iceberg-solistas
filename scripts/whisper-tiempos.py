import json
import numpy as np
from faster_whisper import WhisperModel

audio = np.fromfile("tmp/narracion-16k.raw", dtype=np.float32)
print("muestras", len(audio), "seg", len(audio)/16000)
model = WhisperModel("small", device="cpu", compute_type="int8")
segments, info = model.transcribe(audio, language="es", word_timestamps=True, vad_filter=False, beam_size=5)
palabras = []
segs = []
for s in segments:
    segs.append({"inicio": s.start, "fin": s.end, "texto": s.text})
    for w in (s.words or []):
        palabras.append({"t": w.word.strip(), "inicio": w.start, "fin": w.end})
print("segmentos", len(segs), "palabras", len(palabras))
json.dump({"palabras": palabras, "segmentos": segs}, open("audio/whisper-palabras.json","w"), ensure_ascii=False, indent=1)
