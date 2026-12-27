"""Fable's score: plucked strings and marimba for mischief, a running bass for the chase, soft pads for the quiet. All synthesized here; every attack is softened so nothing clicks."""
import os
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
F = lambda m: 440 * 2 ** ((m - 69) / 12)
def filt(x, f, SR, k='low', o=2): return sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
def put(b, x, i, g=1.):
    i = max(0, int(i)); n = min(len(x), len(b) - i)
    if n > 0: b[i:i + n] += x[:n] * g
def edges(n, a, r, SR): e = np.ones(n); a, r = max(1, int(a * SR)), min(int(r * SR), n); e[:a] = np.sin(np.linspace(0, np.pi / 2, a)) ** 2; e[-r:] *= np.cos(np.linspace(0, np.pi / 2, r)) ** 2; return e
def sections(at, dur):
    p = os.environ['PART']; has = lambda i: next((True for _ in [0] if _try(at, i)), False)
    return {'p1': lambda: [(0, 'sneak'), (at('map'), 'play'), (at('stitch'), 'sneak'), (at('worked'), 'play'), (at('forgot'), 'sneak'), (at('night', 'By'), 'play'), (at('end') - .1, 'chase')],
            'p2': lambda: [(0, 'chase'), (at('wake'), 'play'), (at('east'), 'chase'), (at('sat'), 'quiet'), (at('turned'), 'sneak'), (at('brazil', 'Brazil') - .1, 'chase')],
            'p3': lambda: [(0, 'sneak'), (at('guiana'), 'play'), (at('through'), 'sneak'), (at('touches', 'One'), 'chase'), (at('gap'), 'sneak'), (at('wait', 'So'), 'quiet'), (at('slow') - .3, 'chase')],
            'p4': lambda: [(0, 'sneak'), (at('library'), 'play'), (at('grab', 'It'), 'chase'), (at('quiet'), 'quiet'), (at('tug', 'Far'), 'sneak'), (at('round', 'And'), 'chase')],
            'p5': lambda: [(0, 'sneak'), (at('ends'), 'chase'), (at('missed') - .1, 'quiet'), (at('flew'), 'chase'), (at('knot'), 'quiet'), (at('back') - .15, 'warm'), (at('count'), 'sneak'), (at('red') - .2, 'quiet')]}[p]()
def _try(at, i):
    try: at(i); return True
    except KeyError: return False
CH = {'play': [(48, 60, 64, 67), (45, 60, 64, 69), (50, 62, 65, 69), (43, 59, 62, 67)], 'sneak': [(45, 57, 60, 64), (41, 57, 60, 65), (50, 57, 62, 65), (40, 56, 59, 64)], 'chase': [(45, 57, 60, 64), (43, 55, 59, 62), (41, 57, 60, 65), (40, 56, 59, 64)], 'quiet': [(45, 52, 60, 64), (41, 53, 60, 64)], 'warm': [(48, 60, 64, 67), (43, 59, 62, 67), (45, 60, 64, 69), (41, 60, 65, 69)]}
def score(at, dur, SR):
    N = int(round(dur * SR)); t = np.arange(N) / SR; R = np.random.default_rng(5); BT = 60 / 116; o = np.zeros((N, 2)); S = sections(at, dur) + [(dur, None)]
    ax = np.arange(int(1.1 * SR)) / SR
    def pluck(m, d=.75): x = ax[:int(d * SR)]; f = F(m); return sum(np.sin(2 * np.pi * f * k * x) / k ** 1.25 * np.exp(-x * (4.2 + 2.4 * k)) for k in range(1, 8)) * edges(len(x), .006, .2, SR)
    def mar(m, d=.7): x = ax[:int(d * SR)]; f = F(m); return (np.sin(2 * np.pi * f * x) * np.exp(-x * 6.5) + .3 * np.sin(2 * np.pi * f * 3.98 * x) * np.exp(-x * 18)) * edges(len(x), .007, .2, SR)
    def pad(ms, d): x = np.arange(int(d * SR)) / SR; s = sum(sum(np.sin(2 * np.pi * F(m) * (1 + q) * k * x + m * k + q * 900) / k ** 1.7 for k in range(1, 6)) for m in ms for q in (-.0025, .0025)); return filt(s, 1300, SR) * edges(len(x), .5, .8, SR) / len(ms)
    def thump(f=58): x = ax[:int(.4 * SR)]; return np.sin(2 * np.pi * (f * x + .5 * (1 - np.exp(-x * 26)))) * np.exp(-x * 10) * edges(len(x), .012, .15, SR)
    br = filt(filt(R.normal(size=int(.14 * SR)), 3500, SR, 'high'), 9000, SR) * edges(int(.14 * SR), .025, .1, SR); br /= np.abs(br).max()
    cache = {}; get = lambda f, m: cache.setdefault((f.__name__, m), f(m))
    def add(x, s, g, pan=0.): put(o[:, 0], x, s * SR, g * np.sqrt((1 - pan) / 2)); put(o[:, 1], x, s * SR, g * np.sqrt((1 + pan) / 2))
    tune = {'play': [4, 7, 9, 7, 4, 2, 0, None, 4, 7, 12, 9, 7, None, 4, None], 'warm': [0, 4, 7, 12, 11, 7, 4, 7, 9, 12, 16, 12, 11, 7, 4, 2], 'sneak': [0, None, 3, None, 7, None, 6, None, 5, None, 3, None, 2, 0, None, None], 'chase': [0, 0, 3, 0, 7, 0, 3, 5, 0, 0, 3, 0, 8, 7, 3, 2]}
    for (s0, mood), (s1, _) in zip(S, S[1:]):
        nb = int((s1 - s0) / BT) + 1; root = 69 if mood in ('sneak', 'chase') else 72
        for i in range(nb):
            s = s0 + i * BT; c = CH[mood][(i // 4) % len(CH[mood])]
            if s > s1 - .08: break
            if mood in ('play', 'warm'):
                add(get(pluck, c[0]), s, .5 if i % 2 == 0 else .0)
                if i % 2 and mood == 'play': [add(get(pluck, m), s, .17, .3) for m in c[1:]]
                if i % 4 == 0: add(thump(), s, .35)
                for h in (0, 1):
                    n = tune[mood][(i * 2 + h) % 16]
                    if n is not None and s + h * BT / 2 < s1 - .1: add(get(mar, root + n), s + h * BT / 2, .26, -.3)
                if mood == 'warm' and i % 4 == 0: add(pad(c[1:], min(4 * BT + .7, s1 - s + .5)), s - .1, .42)
                add(br, s + BT / 2, .025, .5)
            elif mood == 'sneak':
                if i % 2 == 0: add(get(pluck, c[0]), s, .5)
                n = tune[mood][i % 16]
                if n is not None: add(get(pluck, root - 12 + n), s, .3, .25)
                if i % 4 == 3: add(get(mar, c[3] + 12), s + BT / 2, .14, -.4)
            elif mood == 'chase':
                for h in (0, 1): 
                    if s + h * BT / 2 < s1 - .08: add(get(pluck, c[0] + (12 if h else 0)), s + h * BT / 2, .42 if not h else .27); n = tune[mood][(i * 2 + h) % 16]; add(get(mar, root + n), s + h * BT / 2, .2, -.3)
                add(thump(), s, .55 if i % 2 == 0 else .3); add(br, s + BT / 2, .05, .4)
                if i % 4 == 0: add(pad(c[1:], min(4 * BT + .5, s1 - s + .4)), s - .1, .2)
            else:
                if i % 8 == 0: add(pad(c, min(8 * BT + .9, s1 - s + .6)), s - .1 * (i > 0), .5)
                if i % 4 == 2: add(get(mar, c[3] + 12), s, .16, .3)
    ir = R.normal(size=(int(1.3 * SR), 2)) * np.exp(-np.arange(int(1.3 * SR)) / SR * 5)[:, None]; ir = np.stack([filt(ir[:, c], 3200, SR) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0))
    o = o + .22 * np.stack([fftconvolve(o[:, c], ir[:, c])[:N] for c in (0, 1)], 1)
    return o * np.minimum(1, t / .05)[:, None] * np.clip((dur - t) / .5, 0, 1)[:, None]
def sfx(at, dur, SR):
    N = int(round(dur * SR)); R = np.random.default_rng(9); o = np.zeros((N, 2)); p = os.environ['PART']; X = lambda d: np.arange(int(d * SR)) / SR
    def add(x, s, g, pan=0.): put(o[:, 0], x, s * SR, g * np.sqrt((1 - pan) / 2)); put(o[:, 1], x, s * SR, g * np.sqrt((1 + pan) / 2))
    def whoosh(d=.6, f0=500, f1=2600): n = R.normal(size=int(d * SR)); x = X(d); lo, hi = filt(n, f0, SR), filt(filt(n, f1, SR), f0, SR, 'high'); k = np.linspace(0, 1, len(x)); y = lo / lo.std() * (1 - k) + hi / hi.std() * k; return y * edges(len(x), d * .55, d * .45, SR) * .3
    def zipp(d=.9, f0=240, f1=900): x = X(d); f = f0 * (f1 / f0) ** (x / d); ph = 2 * np.pi * np.cumsum(f) / SR; return (np.sin(ph) + .3 * np.sin(2 * ph)) * (.6 + .4 * np.sin(2 * np.pi * 23 * x)) * edges(len(x), .08, .3, SR) * .5
    def pop(f=420): x = X(.16); return np.sin(2 * np.pi * (f * x + 1.2 * f * x ** 2 * 3)) * edges(len(x), .012, .12, SR) * .7
    def chime(ms=(72, 76, 79, 84)): y = np.zeros(int(1.6 * SR)); [put(y, np.sin(2 * np.pi * F(m) * X(1.1)) * np.exp(-X(1.1) * 4) * edges(len(X(1.1)), .01, .4, SR), i * .09 * SR, .4) for i, m in enumerate(ms)]; return y
    def snip(): return np.concatenate([filt(filt(R.normal(size=int(.11 * SR)), 2200, SR, 'high'), 6000, SR) * edges(int(.11 * SR), .045, .06, SR), np.zeros(int(.02 * SR)), filt(filt(R.normal(size=int(.13 * SR)), 1500, SR, 'high'), 5000, SR) * edges(int(.13 * SR), .04, .08, SR)]) * .5
    def boing(): x = X(.7); return np.sin(2 * np.pi * np.cumsum(260 + 180 * np.exp(-x * 4) * np.sin(2 * np.pi * 7 * x)) / SR) * np.exp(-x * 4) * edges(len(x), .015, .3, SR) * .7
    def sad(): x = X(.9); return sum(np.sin(2 * np.pi * np.cumsum(F(m) * (1 - .09 * x)) / SR) for m in (60, 55)) * edges(len(x), .05, .5, SR) * .3
    def sea(d): n = filt(R.normal(size=int(d * SR)), 700, SR); x = X(d); return n / n.std() * (.5 + .5 * np.sin(2 * np.pi * x / 4.5)) ** 2 * edges(len(x), .6, .6, SR) * .16
    E = {'p1': lambda: [(snip(), at('hook', 'erased') + .15, .1), (sad(), at('hook', 'missing', 0, True), .1), (whoosh(), at('letter') - .45, .09), (pop(520), at('cat', 'help', 0, True) + .05, .08), (snip(), at('stitch', 'snipped') + .15, .16), (zipp(.6), at('stitch', 'snipped', 0, True) + .05, .07), (chime(), at('worked') - .3, .1), (chime((67, 72)), at('worked', 'hero', 0, True), .08), (zipp(.9, 300, 160), at('forgot', 'loose', 0, True) + .02, .07), (pop(300), at('night', 'Belgium', 0, True), .1), (pop(260), at('night', 'Netherlands', 0, True), .1), (boing(), at('night', 'kings', 0, True), .08), (zipp(1.), at('end', 'Germany', 0, True) - .1, .09)],
         'p2': lambda: [(zipp(.6), at('hook', 'fault', 0, True), .07)] + [(pop(300 + i * 60), at('germany', 'popped', 0, True) + i * .09, .09) for i in range(5)] + [(boing(), at('wake', 'you', 0, True), .07), (whoosh(.7), at('football', 'team', 0, True), .08), (whoosh(.9), at('east') - .35, .1), (sea(at('turned') - at('sat')), at('sat') - .1, .12), (zipp(.8, 700, 260), at('turned', 'down') + .1, .08), (sad(), at('brazil', 'Brazil', 0, True), .1)],
         'p3': lambda: [(pop(480), at('hook', 'Brazil', 0, True), .08), (chime((67, 71, 74)), at('guiana', 'long', 0, True), .07), (whoosh(), at('through', 'jungle', 0, True), .1), (whoosh(.8), at('touches', 'undone', 0, True), .1), (pop(260), at('gap', 'stops', 0, True), .1), (whoosh(.9, 700, 3800), at('slow') - .55, .16), (zipp(.7), at('slow') - .4, .08), (sad(), at('longest', 'world', 0, True), .09)],
         'p4': lambda: [(whoosh(.7), at('grab') - .3, .08), (whoosh(1.), at('drag') - .5, .13), (sea(3), at('drag', 'Ocean') , .1), (pop(520), at('quiet', 'Iceland', 0, True), .06), (pop(560), at('quiet', 'Japan', 0, True), .06), (pop(600), at('quiet', 'Madagascar', 0, True), .06), (boing(), at('tug') - .28, .13), (pop(400), at('tug', 'half', 0, True), .08), (zipp(1.), at('round', 'kitchen', 0, True) - .1, .1)],
         'p5': lambda: [(pop(520), at('hook', 'cat', 0, True), .08), (whoosh(.7), at('ready', 'jumped') + .1, .1), (sad(), at('missed', 'missed', 0, True), .1), (whoosh(.5, 700, 3600), at('flew', 'string', 0, True) - .02, .16), (boing(), at('flew', 'string', 0, True) + .5, .13), (zipp(.5), at('knot', 'pulled', 0, True), .07), (chime(), at('back') - .5, .11), (chime((72, 79)), at('floor', 'said', 0, True), .07), (chime((60, 64, 67, 72)), at('moral', 'together', 0, True), .08), (sad(), at('twist', 'thread', 0, True) - .05, .11), (zipp(.8, 200, 120), at('red', 'thread', 0, True), .06)]}[p]()
    for x, s, g in E: add(x, s, g)
    return o
