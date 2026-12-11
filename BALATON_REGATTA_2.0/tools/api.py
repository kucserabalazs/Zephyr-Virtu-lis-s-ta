"""Claude Platform hívó a Balaton Regatta 2.0 átíráshoz (Balázs havi API-kreditje).
A kulcsot a .kulcs fájlból olvassa, SOHA nem írja ki. Minden fogyasztást naplóz (koltseg.jsonl)."""
import os, json, time, urllib.request, urllib.error

D = os.path.dirname(os.path.abspath(__file__))
API = 'https://api.anthropic.com/v1'
# Opus 5.5 ár (USD / millió token): be 4, ki 20, gyorsítótár-olvasás 0,20, -írás (5 perc) 5; köteg: fele
AR = {'in': 4.0, 'out': 20.0, 'cr': 0.20, 'cw': 5.0}


def _key():
    return open(os.path.join(D, '.kulcs')).read().strip()


def _req(method, path, body=None, timeout=900):
    key = _key()
    data = json.dumps(body).encode() if body is not None else None
    r = urllib.request.Request(API + path, data=data, method=method, headers={
        'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json'})
    last = ''
    for k in range(5):
        try:
            with urllib.request.urlopen(r, timeout=timeout) as resp:
                raw = resp.read().decode('utf-8')
                return raw
        except urllib.error.HTTPError as e:
            last = 'HTTP %s %s' % (e.code, e.read().decode('utf-8', 'replace')[:400].replace(key, '***'))
            if e.code in (429, 500, 502, 503, 529):
                time.sleep(10 * (k + 1)); continue
            break
        except Exception as e:
            last = 'HIBA %s %s' % (type(e).__name__, str(e)[:200].replace(key, '***')); time.sleep(10 * (k + 1))
    raise RuntimeError(last)


def koltseg(u, kotegelt=False):
    m = 0.5 if kotegelt else 1.0
    return m * (u.get('input_tokens', 0) * AR['in'] + u.get('output_tokens', 0) * AR['out']
                + u.get('cache_read_input_tokens', 0) * AR['cr'] + u.get('cache_creation_input_tokens', 0) * AR['cw']) / 1e6


def naplo(cimke, u, kotegelt=False, stop=None):
    rec = {'t': time.strftime('%Y-%m-%d %H:%M:%S'), 'cimke': cimke, 'kotegelt': kotegelt, 'stop': stop,
           'usage': u, 'usd': round(koltseg(u, kotegelt), 4)}
    with open(os.path.join(D, 'koltseg.jsonl'), 'a') as f:
        f.write(json.dumps(rec, ensure_ascii=False) + '\n')
    return rec['usd']


def osszes():
    p = os.path.join(D, 'koltseg.jsonl')
    if not os.path.exists(p): return 0.0
    return sum(json.loads(l)['usd'] for l in open(p))


def call_stream(params, cimke):
    """Azonnali hívás, streameléssel (hosszú kimenethez). Visszaadja a szöveget."""
    key = _key()
    body = dict(params); body['stream'] = True
    r = urllib.request.Request(API + '/messages', data=json.dumps(body).encode(), method='POST', headers={
        'x-api-key': key, 'anthropic-version': '2023-06-01', 'content-type': 'application/json'})
    text, usage, stop = [], {}, None
    with urllib.request.urlopen(r, timeout=3600) as resp:
        for line in resp:
            line = line.decode('utf-8').strip()
            if not line.startswith('data:'): continue
            ev = json.loads(line[5:])
            t = ev.get('type')
            if t == 'message_start': usage.update(ev['message'].get('usage', {}))
            elif t == 'content_block_delta' and ev['delta'].get('type') == 'text_delta': text.append(ev['delta']['text'])
            elif t == 'error': raise RuntimeError('stream hiba: ' + json.dumps(ev)[:300])
            elif t == 'message_delta':
                usage.update({k: v for k, v in ev.get('usage', {}).items() if v is not None}); stop = ev['delta'].get('stop_reason')
    usd = naplo(cimke, usage, False, stop)
    return ''.join(text), usage, stop, usd


def batch_create(requests):
    return json.loads(_req('POST', '/messages/batches', {'requests': requests}))


def batch_get(bid):
    return json.loads(_req('GET', '/messages/batches/' + bid))


def batch_results(url):
    key = _key()
    r = urllib.request.Request(url, headers={'x-api-key': key, 'anthropic-version': '2023-06-01'})
    with urllib.request.urlopen(r, timeout=900) as resp:
        return [json.loads(l) for l in resp.read().decode('utf-8').splitlines() if l.strip()]
