"""Natural Earth (public domain) -> data/world.json: country shapes, plus every shared land border with its thread distance from Baarle.
Run: python geo.py ne_50m_admin_0_countries.geojson"""
import json, sys, math, heapq
from collections import defaultdict
from pathlib import Path
src = json.load(open(sys.argv[1])); BAARLE = (4.93, 51.44)
def proj(lon, lat): lat = max(-60, min(84, lat)); return round(lon, 3), round(-math.degrees(1.25 * math.log(math.tan(math.pi / 4 + .4 * math.radians(lat)))), 3)
MERGE = {'N. Cyprus': 'Cyprus', 'Somaliland': 'Somalia', 'Baikonur': 'Kazakhstan', 'Siachen Glacier': 'India', 'Akrotiri': 'Cyprus', 'Dhekelia': 'Cyprus', 'USNB Guantanamo Bay': 'Cuba'}
C = defaultdict(list)
for f in src['features']:
    n = f['properties'].get('NAME') or f['properties']['name']
    if n == 'Antarctica': continue
    g = f['geometry']; polys = [g['coordinates']] if g['type'] == 'Polygon' else g['coordinates']
    for p in polys:
        xs = [q[0] for q in p[0]]; ys = [q[1] for q in p[0]]; cx, cy = sum(xs) / len(xs), sum(ys) / len(ys); m = MERGE.get(n, n)
        if n == 'Russia' and 32 < cx < 37 and 44 < cy < 46.5: m = 'Ukraine'          # Crimea: UN-recognised border
        C[m].append(p)
# shared edges -> who owns them
own = defaultdict(set); K = lambda q: (round(q[0], 4), round(q[1], 4))
for n, ps in C.items():
    for p in ps:
        for r in p:
            for a, b in zip(r, r[1:]):
                a, b = K(a), K(b)
                if a != b: own[tuple(sorted((a, b)))].add(n)
E = {e: sorted(o) for e, o in own.items() if len(o) == 2}
km = lambda a, b: math.hypot((a[0] - b[0]) * math.cos(math.radians((a[1] + b[1]) / 2)), a[1] - b[1]) * 111.2
G = defaultdict(list)
for (a, b), o in E.items(): d = km(a, b); G[a].append((b, d)); G[b].append((a, d))
comp = {}
for s in G:
    if s in comp: continue
    st = [s]; comp[s] = s
    while st:
        x = st.pop()
        for y, _ in G[x]:
            if y not in comp: comp[y] = s; st.append(y)
touch = defaultdict(lambda: defaultdict(list))
for (a, b), o in E.items():
    for n in o: touch[n][comp[a]].append(a)
def link(A, B, cost=None):
    A, B = A[::max(1, len(A) // 150)], B[::max(1, len(B) // 150)]; d, a, b = min((km(a, b), a, b) for a in A for b in B); w = d * .35 if cost is None else cost; G[a].append((b, w)); G[b].append((a, w))
between = lambda x, y: [a for (a, b), o in E.items() if o == sorted((x, y))]
for n, cs in touch.items():                                   # the thread runs on inside a country to its next border
    if n == 'United States of America': continue
    L = [v for v in cs.values() if n != 'France' or v[0][0] > -20]
    for i in range(1, len(L)): link(L[0], L[i])
link(between('France', 'Spain'), between('Brazil', 'France'), 12500); link(between('France', 'Spain'), between('Algeria', 'Morocco'), 700)
US = between('Canada', 'United States of America'); LIB = [min(US, key=lambda q: km(q, (-72.1, 45)))]; link(between('Mexico', 'United States of America'), LIB, 1200); link([a for a in US if a[0] > -125], [a for a in US if a[0] < -125])
D = {}; s0 = min(between('Belgium', 'Netherlands'), key=lambda q: km(q, BAARLE)); H = [(0, s0, None)]; prev = {}
while H:
    d, x, p = heapq.heappop(H)
    if x in D: continue
    D[x] = d; prev[x] = p
    for y, w in G[x]:
        if y not in D: heapq.heappush(H, (d + w, y, x))
far = max(D.values()); [D.setdefault(x, 6500) for x in G]
# chain edges into lines
left = {e: o for e, o in E.items()}; adj = defaultdict(set)
for a, b in left: adj[a].add(b); adj[b].add(a)
lines = []
while left:
    (a, b), o = next(iter(left.items())); del left[(a, b)]; c = [a, b]
    for end in (1, 0):
        while True:
            x = c[-1] if end else c[0]; nx = [y for y in adj[x] if left.get(tuple(sorted((x, y)))) == o]
            if not nx: break
            del left[tuple(sorted((x, nx[0])))]; c.append(nx[0]) if end else c.insert(0, nx[0])
    lines.append({'o': o, 'p': [v for q in c for v in (*proj(*q), round(D[q]))]})
def route(target):
    x = min(D, key=lambda q: km(q, target)); r = []
    while x: r.append([*proj(*x), round(D[x])]); x = prev.get(x)
    return r[::-1]
R = {k: route(v) for k, v in dict(germany=(10.5, 47.5), spain=(-1.5, 43.3), brazil=(-52, 2.5), bolivia=(-60, -16), panama=(-77.4, 8.4), mexico=(-100, 28.2), library=(-72.1, 45), pacific=(-122.8, 49), china=(110, 43)).items()}
out = {'countries': {n: [[v for q in r for v in proj(*q)] for p in ps for r in p] for n, ps in C.items()}, 'borders': lines, 'routes': R, 'baarle': proj(*BAARLE)}
p = Path(__file__).resolve().parent.parent / 'data/world.json'; p.write_text(json.dumps(out, separators=(',', ':')))
print(len(C), 'countries', len(lines), 'borders', p.stat().st_size // 1024, 'KB, longest thread', round(far)); print({k: (len(v), v[-1][2]) for k, v in R.items()})
ks = {n: min(l['p'][2::3][i] for l in lines if n in l['o'] for i in range(len(l['p']) // 3)) for n in {x for l in lines for x in l['o']}}
print(sorted(((round(v), k) for k, v in ks.items())))
