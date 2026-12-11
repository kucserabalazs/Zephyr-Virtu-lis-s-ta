"""Azonos JS-objektumhoz tartozó, párhuzamosan született C# osztályok összevonása egy kanonikus osztályba.
1) szóhatáros átnevezés az álnevekről a kanonikus névre (minden játékfájlban),
2) a többszörös definíciók összefésülése (az első marad, a többi tagjai – ami még nincs – hozzá, a többi definíció törlődik),
3) a kanonikus osztály nem lezárt, és a JsObj-ból származik (a JS-objektum dinamikus mezői így is elérhetők).
Az implicit másoló konverziók (operator) törlődnek, mert a JS-ben ezek ugyanazok az objektumok (hivatkozás, nem másolat)."""
import re, glob, os, sys

G = '/home/claude/br2tools/BALATON_REGATTA_2.0/Assets/BR2/Game'
CSOPORT = {
    'VrPt': ['VrXZ', 'XZ', 'HbPos', 'VrMark'],
    'VrBoat': ['VrBoatSt', 'VrBoatState', 'VrRival'],
    'Board': ['UiBoard'],
    'VrCourse': ['VrCourseC', 'VrCourseDef'],
    'PanelApi': ['UiPanel', 'PanelObj'],
    'HudApi': ['UiHud', 'HudObj'],
    'ModeHooks': ['Activity'],
    'Venue': ['dynamicVenue', 'VrVenueInfo'],
}


def skip_lit(t, i):
    """i egy " ' @ $ vagy / karakteren áll; visszaadja a literál/megjegyzés utáni indexet (vagy None, ha nem az)."""
    c = t[i]
    if t.startswith('//', i):
        j = t.find('\n', i); return len(t) if j < 0 else j
    if t.startswith('/*', i):
        j = t.find('*/', i + 2); return len(t) if j < 0 else j + 2
    if c == "'":
        j = i + 1
        while j < len(t) and t[j] != "'":
            j += 2 if t[j] == '\\' else 1
        return j + 1
    m = re.match(r'(\$@|@\$|@|\$)?"', t[i:i + 3])
    if m:
        pre = m.group(1) or ''; j = i + len(pre) + 1; verb = '@' in pre; interp = '$' in pre; depth = 0
        while j < len(t):
            ch = t[j]
            if interp and ch == '{':
                if t[j:j + 2] == '{{': j += 2; continue
                depth += 1; j += 1; continue
            if interp and ch == '}' and depth:
                depth -= 1; j += 1; continue
            if depth:  # kifejezés a sztringen belül: abban lehet beágyazott sztring
                if ch in '"\'' or t.startswith('$"', j) or t.startswith('@"', j):
                    k = skip_lit(t, j); j = k if k else j + 1; continue
                j += 1; continue
            if verb:
                if ch == '"':
                    if t[j:j + 2] == '""': j += 2; continue
                    return j + 1
            else:
                if ch == '\\': j += 2; continue
                if ch == '"': return j + 1
            j += 1
        return j
    return None


def match_brace(t, i):
    """t[i] == '{' ; a hozzá tartozó '}' utáni index."""
    d = 0; j = i
    while j < len(t):
        ch = t[j]
        if ch in '"\'/@$':
            k = skip_lit(t, j)
            if k is not None and k > j: j = k; continue
        if ch == '{': d += 1
        elif ch == '}':
            d -= 1
            if d == 0: return j + 1
        j += 1
    raise ValueError('nincs záró kapocs')


CLS = r'((?:///[^\n]*\n\s*)*)(?:public|internal|private)\s+(?:sealed\s+|static\s+)?(?:partial\s+)?class\s+{n}\b([^{{;]*)\{{'


def find_class(t, name):
    out = []
    for m in re.finditer(CLS.format(n=re.escape(name)), t):
        b = m.end() - 1; e = match_brace(t, b)
        out.append((m.start(), b, e, m.group(2)))
    return out


def members(body):
    """a tagdeklarációk nevei (mező, tulajdonság, metódus) – durva, de a duplikáció-szűréshez elég"""
    names = set()
    depth = 0; i = 0; top = []
    # csak a legfelső szintű szöveg
    buf = []
    while i < len(body):
        ch = body[i]
        if ch in '"\'/@$':
            k = skip_lit(body, i)
            if k is not None and k > i:
                if depth == 0: buf.append(' ')
                i = k; continue
        if ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
        elif depth == 0:
            buf.append(ch)
        i += 1
    s = ''.join(buf)
    for st in s.split(';'):
        st = st.strip()
        if not st: continue
        m = re.match(r'(?:\[[^\]]*\]\s*)*(?:(?:public|private|internal|protected|static|readonly|const|virtual|override|new)\s+)+(.+)', st, re.S)
        if not m: continue
        decl = m.group(1)
        if '(' in decl.split('=')[0]:
            mm = re.search(r'(\w+)\s*\(', decl);
            if mm: names.add(mm.group(1) + '()')
            continue
        # több deklarátor: "double x, z, y" / "double x = 1, y"
        mm = re.match(r'[\w<>\[\],.?\s()]+?\s+(\w+\s*(?:=[^,]+)?(?:,\s*\w+\s*(?:=[^,]+)?)*)$', decl.strip(), re.S)
        if mm:
            for p in re.split(r',(?![^<(]*[>)])', mm.group(1)):
                n = p.split('=')[0].strip()
                if re.fullmatch(r'\w+', n): names.add(n)
        else:
            mm = re.match(r'.*?\b(\w+)\s*$', decl.split('=')[0].strip(), re.S)
            if mm: names.add(mm.group(1))
    return names


def member_chunks(body):
    """a legfelső szintű tagok szövege (deklarációnként), a doc-kommentekkel"""
    chunks = []; i = 0; start = 0; depth = 0
    while i < len(body):
        ch = body[i]
        if ch in '"\'/@$':
            k = skip_lit(body, i)
            if k is not None and k > i: i = k; continue
        if ch == '{': depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                # metódus/tulajdonság törzse vége – ha utána nincs ';' a tag itt zárul
                j = i + 1
                while j < len(body) and body[j] in ' \t': j += 1
                if j < len(body) and body[j] == ';': i = j
                chunks.append(body[start:i + 1]); start = i + 1
        elif ch == ';' and depth == 0:
            chunks.append(body[start:i + 1]); start = i + 1
        i += 1
    rest = body[start:]
    if rest.strip(): chunks.append(rest)
    return [c for c in chunks if c.strip()]


def run():
    files = {f: open(f, encoding='utf-8').read() for f in glob.glob(G + '/*.cs')}
    # 1) átnevezés
    for can, al in CSOPORT.items():
        rx = re.compile(r'\b(' + '|'.join(map(re.escape, al)) + r')\b')
        for f in files: files[f] = rx.sub(can, files[f])
    # 2) összefésülés
    jel = []
    for can in CSOPORT:
        defs = [(f, d) for f in files for d in find_class(files[f], can)]
        if not defs:
            jel.append((can, 'NINCS DEFINÍCIÓ')); continue
        (f0, (s0, b0, e0, base0)) = defs[0]
        body0 = files[f0][b0 + 1:e0 - 1]
        have = members(body0)
        add = []
        for f, (s, b, e, base) in defs[1:]:
            for ch in member_chunks(files[f][b + 1:e - 1]):
                if re.search(r'\boperator\b', ch): continue
                if re.search(r'\b' + can + r'\s*\(', ch.split('{')[0]) and not re.search(r'\bstatic\b', ch.split('(')[0]):  # konstruktor: maradhat, ha nincs
                    pass
                ns = members(ch)
                if ns and ns <= have: continue
                if ns & have:  # többdeklarátoros sor részleges átfedése: a hiányzókat külön soron
                    typ = re.match(r'\s*(?:///[^\n]*\n\s*)*((?:public|internal)\s+(?:static\s+|readonly\s+)*[\w<>\[\],.?]+)\s', ch)
                    miss = [n for n in ns - have if not n.endswith('()')]
                    if typ and miss: add.append('\n        ' + typ.group(1) + ' ' + ', '.join(miss) + ';'); have |= set(miss)
                    continue
                add.append(ch); have |= ns
        # törlés hátulról (fájlonként csökkenő sorrendben)
        dels = sorted(((f, s, e) for f, (s, b, e, base) in defs[1:]), key=lambda x: (x[0], -x[1]))
        for f, s, e in dels:
            files[f] = files[f][:s] + '/* EGYESÍTVE: ' + can + ' – a definíció az egyesített osztályban */' + files[f][e:]
        # az első definíció újrakeresése (a törlések után), bővítés, fejléc
        d0 = find_class(files[f0], can)[0]
        s0, b0, e0, base0 = d0
        head = files[f0][s0:b0]
        head2 = re.sub(r'\bsealed\s+', '', head)
        if ':' not in base0:
            head2 = head2.rstrip() + ' : JsObj\n        '
        body = files[f0][b0 + 1:e0 - 1]
        body = re.sub(r'\n[^\n]*\boperator\b[^\n]*', '\n', body)  # másoló konverziók ki
        files[f0] = files[f0][:s0] + head2 + '{' + body + ''.join(add) + '\n        }' + files[f0][e0:]
        jel.append((can, os.path.basename(f0), 'összevont definíció: %d, hozzáadott tag-blokk: %d' % (len(defs), len(add))))
    for f, t in files.items():
        open(f, 'w', encoding='utf-8').write(t)
    for j in jel: print(j)


if __name__ == '__main__':
    run()
