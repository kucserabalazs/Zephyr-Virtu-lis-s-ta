import sys,time; sys.path.insert(0,'/home/claude/munka/proba'); from jt import *
W,H,d,m,ki=int(sys.argv[1]),int(sys.argv[2]),float(sys.argv[3]),sys.argv[4]=='1',sys.argv[5]
j=Jatek(W,H,d,m,lep=4)
for i in range(3):
    j.js("()=>__fut(.6,30)"); time.sleep(.25); j.o.screenshot(path='%s%d.jpg'%(ki,i+1),type='jpeg',quality=88); print(j.js("()=>__sakk.kesz"))
j.vege()
