#!/usr/bin/env python3
"""A kerek gömbképek anyaga: a séta saját 360°-os fotói kicsinyítve (1024x512). python3 -I gombkepek.py <weboldal>"""
import sys, cv2
W = sys.argv[1]
for k in "korvett-nappali korvett-konyha korvett-halo korvett-furdo korvett-terasz dingi-ulosarok dingi-konyha dingi-ablak dingi-furdo dingi-eloter fedett-bejaro fregatt-nappali fregatt-konyha fregatt-halo2 fregatt-furdo fregatt-erkely2 kaloz-szoba kaloz-konyha kaloz-furdo emeleti-terasz schooner-nappali schooner-nappali2 schooner-konyha schooner-halo schooner-furdo schooner-terasz2".split():
    cv2.imwrite(f"{W}/uj/img/gomb360/{k}.webp", cv2.resize(cv2.imread(f"{W}/virtualis-seta/img/{k}.jpg"), (1024, 512), interpolation=cv2.INTER_AREA), [cv2.IMWRITE_WEBP_QUALITY, 80])
