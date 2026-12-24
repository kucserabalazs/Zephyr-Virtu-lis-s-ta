# Az új jelenetek modelljei külön fájlba: modellek2.bin – a verseny indulása után, a háttérben töltődik le
import sys
from alap import *
import jelenet_a
def epit(ki='/tmp/mvp/modellek2.bin'):
    c = Csomag(); L = []
    for n in ('jelenet_a', 'jelenet_b', 'jelenet_c', 'jelenet_d'):
        try: L.append(__import__(n))
        except ModuleNotFoundError: pass
    for q in L:
        for m in q.mind(): c.ad(m); print(m.info())
    print(c.ir(ki)//1024, 'KB')
if __name__ == '__main__': epit(*sys.argv[1:])
