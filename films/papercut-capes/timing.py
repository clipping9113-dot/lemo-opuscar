"""Line starts, word times and captions. python films/papercut-capes/timing.py <ep> [gap]  ->  ep/time<ep>.json
Word times come from the speech check (voice<ep>/words.json), matched to the script's own words."""
import sys, json, re, os, difflib
H = os.path.dirname(os.path.abspath(__file__)); k = sys.argv[1]
S = json.load(open(f'{H}/ep/scripts.json'))[k]; V = f'{H}/ep/voice{k}'; D = json.load(open(f'{V}/dur.json')); W = json.load(open(f'{V}/words.json')); G = S.get('gap', {})
n = lambda s: re.sub(r"[^a-z0-9']", '', s.lower()); t = .15; lines, caps = [], []
for i, text in enumerate(S['lines'], 1):
    id_ = f'l{i:02d}'; d = D[id_]; a = text.split(); b = W[id_]; T = [None] * len(a)
    for m in difflib.SequenceMatcher(None, [n(x) for x in a], [n(x[0]) for x in b], autojunk=False).get_matching_blocks():
        for j in range(m.size): T[m.a + j] = [max(0, b[m.b + j][1]), min(d, b[m.b + j][2])]
    j = 0
    while j < len(a):                       # words the check wrote differently (numbers, names): share the gap by length
        if T[j]: j += 1; continue
        e = j
        while e < len(a) and not T[e]: e += 1
        x = T[j - 1][1] if j else 0; y = T[e][0] if e < len(a) else d; L = sum(len(w) for w in a[j:e])
        if y - x < .1: x = T[j - 1][0] + .5 * (T[j - 1][1] - T[j - 1][0]) if j else 0
        for q in range(j, e): u = (y - x) * len(a[q]) / L; T[q] = [x, x + u]; x += u
        j = e
    for j in range(1, len(a)): T[j][0] = max(T[j][0], T[j - 1][0] + .02)
    ws = [[w, round(t + x, 3), round(t + y, 3)] for w, (x, y) in zip(a, T)]; lines.append({'t0': round(t, 3), 't1': round(t + d, 3), 'words': ws})
    c = []
    for j, w in enumerate(ws):
        c.append(w); end = re.search(r'[.,?!:"”]$', w[0]); size = sum(len(x[0]) for x in c)
        if end or len(c) == 3 or j == len(ws) - 1 or size + len(ws[j + 1][0]) > 17: caps.append({'t0': c[0][1], 'w': [[re.sub(r'^["“]+|[.,"”]+$', '', x[0]).upper() or x[0], x[1]] for x in c], 'e': w[2]}); c = []
    t += d + G.get(str(i), .3)
dur = t + S.get('tail', .6)
for i, c in enumerate(caps): nx = caps[i + 1]['t0'] if i + 1 < len(caps) else dur; c['t0'] = round(c['t0'] - .04, 3); c['t1'] = round(min(nx - .04, c['e'] + .45), 3)
if k == '2': caps.append({'t0': t - .3 + .1, 't1': t + .75, 'w': [['*HIC!*', t - .2]]})
assert all(c['t1'] > c['t0'] for c in caps), 'caption with no time'
json.dump({'dur': round(dur, 2), 'lines': lines, 'caps': caps}, open(f'{H}/ep/time{k}.json', 'w')); print(k, round(dur, 1), 's', len(caps), 'captions')
