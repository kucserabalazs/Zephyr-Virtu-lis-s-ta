import json,sys
# sáv-képek egy jelenetről: python3 sav.py jelenet mag [[sz,k],...] ki
j,mag,jk,ki=sys.argv[1],int(sys.argv[2]),json.loads(sys.argv[3]),sys.argv[4]
K=[]
for i,q in enumerate(jk):
    e={}
    if i==0: e['jel']=j
    if isinstance(q,str): e['mig']=q
    else: e['jk']=q
    K.append(e)
json.dump({"w":1240,"h":130,"dpr":1.5,"S":7.3,"alap":22,"ki":ki,"mag":mag,"hatter":"pc_sav.png","kepek":K},open(ki+'.json','w'))
