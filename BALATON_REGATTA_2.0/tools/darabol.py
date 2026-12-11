"""A játékfájlok darabolása legfelső szintű (2 szóközzel behúzott) deklarációk határán."""
import re, glob, os, json
SRC = '/home/claude/zephyr-virtu-lis-s-ta/forras/vilag'
FILES = ['01-mag.js', '02-kornyezet.js', '03-hajo.js', '04-regatta.js'] + sorted(os.path.basename(f) for f in glob.glob(SRC + '/05*.js')) + ['07-vezerlo.js']
LIM = 60000  # karakter / darab
# legfelső szintű elem kezdete: pontosan 2 szóköz behúzás + deklaráció / megjegyzés
START = re.compile(r'^  (?:async\s+function|function|const|let|var|/\*|//|[A-Za-z_$][\w$.]*\s*(?:=|\())')
out = []
for f in FILES:
    lines = open(os.path.join(SRC, f), encoding='utf-8').read().split('\n')
    cuts = [0]; size = 0
    for i, l in enumerate(lines):
        size += len(l) + 1
        if size > LIM and START.match(l) and i > cuts[-1]:
            cuts.append(i); size = len(l) + 1
    cuts.append(len(lines))
    n = len(cuts) - 1
    for k in range(n):
        txt = '\n'.join(lines[cuts[k]:cuts[k + 1]])
        out.append({'file': f, 'part': k + 1, 'of': n, 'first_line': cuts[k] + 1, 'last_line': cuts[k + 1], 'chars': len(txt), 'text': txt})
json.dump(out, open('/home/claude/br2tools/darabok.json', 'w', encoding='utf-8'), ensure_ascii=False)
for d in out:
    if d['of'] > 1 or d['chars'] > LIM: print(d['file'], d['part'], '/', d['of'], d['chars'])
print('fájl:', len(FILES), 'darab:', len(out), 'legnagyobb:', max(d['chars'] for d in out))
