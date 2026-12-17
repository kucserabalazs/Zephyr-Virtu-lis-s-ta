import sys
p=sys.argv[1]+'/weboldal/uj/index.html'; s=open(p,encoding='utf-8').read()
def r(a,b):
    global s
    assert s.count(a)==1,a[:60]; s=s.replace(a,b)
r('.wz-g { display: grid; justify-items: center; gap: 4px;','.wz-g { display: grid; justify-items: center; gap: 4px; width: 100%; min-width: 0; align-self: start;')
r('.wz-g .lk-tq, .wz-g.fc-air .lk-tq { width: 220px; max-width: 100%; }\n','/* 2026-12-17 (Balázs): a hőmérő és a szélmérő óra minden képernyőn pontosan egyforma nagy */\n.wz-g .lk-tq, .wz-g.fc-air .lk-tq, .wz-g svg.lk-wd { width: min(100%, 220px) !important; height: auto !important; aspect-ratio: 1; }\n')
r('.wz-g svg.lk-wd { width: 220px !important; height: 220px !important; max-width: 100% !important; } .wz-g .lk-wd-x','.wz-g .lk-wd-x')
r('  .wz-g .lk-tq, .wz-g.fc-air .lk-tq { width: 150px; max-width: 100%; } .wz-g svg.lk-wd { width: 150px !important; height: 150px !important; }\n','')
r('<svg class="lk-wd" viewBox="0 0 260 260"','<svg class="lk-wd" viewBox="2.9 0.8 256 256"')
open(p,'w',encoding='utf-8').write(s)
