#!/usr/bin/env python3
"""ChatGPT-gombok felvágása: python3 -I vagas.py <gombok.png> <kimeneti mappa>  (bal vég a rajzzal | nyújtható közép | jobb vég)"""
import sys, numpy as np
from PIL import Image
S, O = sys.argv[1:3]; a = np.array(Image.open(S).convert("RGBA")).astype(float); m = a[..., 3].max(); a[..., 3] = np.clip(a[..., 3] / m * 255, 0, 255); a[a[..., 3] < 16] = 0
for n, (y0, y1, x0, x1) in dict(foglalas=(19, 270, 117, 1417), seta=(286, 517, 117, 1415), kepek=(531, 770, 113, 1414), jegyzek=(785, 1018, 114, 1416)).items():
    k = Image.fromarray(a[y0:y1, x0:x1].astype("uint8")).resize((1300, 240), Image.LANCZOS); z = Image.new("RGBA", (396 + 80 + 130, 240))
    z.paste(k.crop((0, 0, 396, 240)), (0, 0)); z.paste(k.crop((396, 0, 1170, 240)).resize((80, 240), Image.LANCZOS), (396, 0)); z.paste(k.crop((1170, 0, 1300, 240)), (476, 0))
    z = z.resize((404, 160), Image.LANCZOS); z.save(f"{O}/{n}.webp", quality=90, alpha_quality=95, method=6)   # szelet: bal 264, jobb 87
