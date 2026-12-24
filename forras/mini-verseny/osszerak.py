# A mini vitorlásverseny programjának egybefűzése: js/*.js -> weboldal/mini-verseny/verseny.js
import glob, os, sys
I = os.path.dirname(os.path.abspath(__file__)); ki = sys.argv[1] if len(sys.argv) > 1 else os.path.join(I, '../../weboldal/mini-verseny/verseny.js')
s = '\n'.join(open(f, encoding='utf-8').read().rstrip() for f in sorted(glob.glob(I + '/js/*.js'))) + '\n'; open(ki, 'w', encoding='utf-8').write(s); print(ki, len(s)//1024, 'KB')
