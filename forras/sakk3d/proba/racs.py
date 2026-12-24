import sys
from PIL import Image
pre,n,osz,cw,ki=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]),int(sys.argv[4]),sys.argv[5]
L=[Image.open('%s%d.jpg'%(pre,i)) for i in range(1,n+1)]; w,h=L[0].size; ch=cw*h//w; r=(n+osz-1)//osz; c=Image.new('RGB',(cw*osz,ch*r)); [c.paste(q.resize((cw,ch),Image.LANCZOS),((i%osz)*cw,(i//osz)*ch)) for i,q in enumerate(L)]; c.save(ki,quality=88)
