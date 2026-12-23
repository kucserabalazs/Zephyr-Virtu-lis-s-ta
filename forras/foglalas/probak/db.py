"""Próba-adatbázis: db.py <eset>  – a helyi kiszolgáló foglalásai (valódi vendégadat nélkül, naptárszinkron nélkül)."""
import json, os, sys, time, datetime as D
P='/home/claude/kiszolgalo'+os.environ.get('KISZ','')+'/virtualis-seta/api/data/db.php'
APT=['korvett','dingi','fregatt','kaloz','schooner']
def b(i,apt,ci,co): return dict(id='p%03d'%i,ref='PROBA-%03d'%i,apt=apt,checkin=ci,checkout=co,adults=2,children=0,name='Próba Foglalt',phone='',email='',note='',special='',total=0,tax=0,deposit=0,group='',group_size=1,created=int(time.time()),source='kezi',lang='hu',label='',admin_note='',status='block',log=[],ip='')
def ir(foglalasok, **beall):
    s=dict(mig_ical1=1,ical={},last_sync=int(time.time())+10**8,mig_rules1109=1,min_nights=1,lead_days=3,mig_ci15=1); s.update(beall)
    # valódi szerkezetű árak: 4 fős drágább, 2 fős olcsóbb, idényenként más
    if 'seasons' not in s:
        L=[('Előszezon','05-15','06-18',1.0),('Június vége','06-19','06-30',1.15),('Főszezon','07-01','08-22',1.4),('Augusztus vége','08-23','08-31',1.2),('Szeptember','09-01','09-19',1.0),('Utószezon','09-20','10-15',.85)]
        A=dict(korvett=30000,dingi=22000,fregatt=30000,kaloz=22000,schooner=32000)
        s['seasons']=[dict(name=n,**{'from':f,'to':t},prices={k:int(round(v*m/500)*500) for k,v in A.items()}) for n,f,t,m in L]
    db=dict(settings=s,bookings=[b(i,*x) for i,x in enumerate(foglalasok)],tokens={},seq=0,rl={},**{'pass':'x'})
    open(P,'w').write("<?php http_response_code(404); exit; ?>\n"+json.dumps(db,ensure_ascii=False))
ESET={
 'ures':[],
 # június 10–14.: csak Dingi és Kalóz szabad (2+2 fő)
 'kicsik':[(a,'2027-06-08','2027-06-16') for a in ('korvett','fregatt','schooner')],
 # június 10–14.: Dingi + Kalóz + Korvett szabad
 'vegyes':[(a,'2027-06-08','2027-06-16') for a in ('fregatt','schooner')],
 # telt ház júl. 5–12.
 'telt':[(a,'2027-07-05','2027-07-12') for a in APT],
 # telt ház 40 napig: csak távoli időpont van
 'telt40':[(a,'2027-07-01','2027-08-10') for a in APT],
 # egész idényben foglalt
 'mindig':[(a,'2027-05-15','2027-10-16') for a in APT],
 # az apartman (Dingi) foglalt, a többi szabad
 'dingifoglalt':[('dingi','2027-06-08','2027-06-16')],
}
if __name__=='__main__': ir(ESET[sys.argv[1]])
