from PIL import Image
import sys
n=sys.argv[1]; a=[Image.open(f'/home/claude/munka/fz-{n}-{m}.png').convert('RGB') for m in('kartya','utalas','szep')]
c=Image.new('RGB',(sum(i.width for i in a)+40,max(i.height for i in a)),'#e8eef5');x=0
for i in a: c.paste(i,(x,0));x+=i.width+20
c.save(f'/home/claude/munka/o-{n}.png')
