import json,sys,subprocess,glob,os
# sűrű képsor egy jelenetről: python3 film.py jelenet mag [sz,k] lépésköz darab S alap vizTeto dx oszlop ki [w h]
j,mag,jk,dt,n,S,alap,vt,dx,osz,ki=sys.argv[1],int(sys.argv[2]),json.loads(sys.argv[3]),float(sys.argv[4]),int(sys.argv[5]),float(sys.argv[6]),float(sys.argv[7]),float(sys.argv[8]),float(sys.argv[9]),sys.argv[10],sys.argv[11]
w,h=(int(sys.argv[12]),int(sys.argv[13])) if len(sys.argv)>13 else (820,300)
K=[{"jel":j,"jk":jk}]+[{"fut":dt} for _ in range(n-1)]
for k in K: k.update({"kp":"jelenetek[0]","S":S,"alap":alap,"vizTeto":vt,"dx":dx})
K[0]["ures"]=1 if os.environ.get("URES") else 0
json.dump({"w":w,"h":h,"dpr":1,"S":w/170,"alap":22,"ki":"/tmp/mvp/f","mag":mag,"kepek":K},open('/tmp/mvp/film.json','w'))
for f in glob.glob('/tmp/mvp/f_*.jpg'): os.remove(f)
r=subprocess.run(['node','proba/jelenet.js','@/tmp/mvp/film.json'],capture_output=True,text=True); print('\n'.join(l for l in r.stdout.split('\n') if 'HIBA' in l or l.startswith('!'))[:800])
subprocess.run(['python3','proba/lap.py',ki,osz]+sorted(glob.glob('/tmp/mvp/f_*.jpg')))
