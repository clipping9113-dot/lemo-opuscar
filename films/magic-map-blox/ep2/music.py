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
    return {'p1': lambda: [(0, 'chase'), (at('rules') - .1, 'play'), (at('thirsty') - .5, 'quiet'), (at('elbow') - .1, 'sneak'), (at('morning') - .15, 'warm'), (at('fixed', 'something') - .1, 'sneak'), (at('end') - .1, 'chase')],
            'p2': lambda: [(0, 'play'), (at('cave') - .15, 'sneak'), (at('swim') - .15, 'quiet'), (at('real') - .1, 'warm'), (at('late') - .6, 'quiet'), (at('upset') - .15, 'play'), (at('check', 'but') - .1, 'sneak')],
            'p3': lambda: [(0, 'chase'), (at('looked') - .15, 'sneak'), (at('job', 'wind') - .15, 'warm'), (at('feeding') - .2, 'quiet'), (at('grass') - .1, 'play'), (at('nodust') - .1, 'sneak'), (at('dryer') - .1, 'chase')],
            'p4': lambda: [(0, 'sneak'), (at('chart') - .1, 'play'), (at('notyou') - .1, 'sneak'), (at('idea') - .1, 'play'), (at('spoon') - .5, 'warm'), (at('dry') - .1, 'play'), (at('bones') - .1, 'sneak'), (at('bones', 'giant') - .3, 'chase')],
            'p5': lambda: [(0, 'chase'), (at('whale') - .1, 'play'), (at('sea') - .2, 'quiet'), (at('outfits') - .1, 'play'), (at('dried') - .1, 'warm'), (at('busy') - .7, 'quiet'), (at('kept') - .1, 'play'), (at('crumb') - .2, 'sneak')]}[p]()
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
    def pour(d=1.): n = filt(filt(R.normal(size=int(d * SR)), 500, SR, 'high'), 2600, SR); x = X(d); return n / n.std() * (.75 + .25 * np.sin(2 * np.pi * (7 * x + 1.5 * np.sin(5 * x)))) * edges(len(x), .15, .35, SR) * .22
    def hum(d=1.5): x = X(d); n = filt(filt(R.normal(size=len(x)), 300, SR, 'high'), 1800, SR); return (n / n.std() * .16 + .12 * np.sin(2 * np.pi * 118 * x) + .05 * np.sin(2 * np.pi * 236 * x)) * edges(len(x), .25, .3, SR)
    def gust(d=2.): x = X(d); n = filt(filt(R.normal(size=len(x)), 250, SR, 'high'), 1100, SR); return n / n.std() * (.6 + .4 * np.sin(2 * np.pi * x / 1.7)) * edges(len(x), .5, .6, SR) * .2
    def plop(): x = X(.3); return np.sin(2 * np.pi * np.cumsum(210 + 520 * (x / .3) ** 2) / SR) * np.exp(-x * 9) * edges(len(x), .012, .15, SR) * .7
    def grunt(): x = X(.55); f = 74 + 14 * np.sin(np.pi * x / .55); y = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in range(1, 7)); return filt(y, 520, SR) * edges(len(x), .09, .25, SR) * .4
    e = lambda l, w=None, n=0: at(l, w, n, True)
    E = {'p1': lambda: [(pour(1.2), 0, .13), (sea(2.4), at('hook', 'hot') - .2, .13), (boing(), e('hook', 'water') + .05, .07), (pop(520), at('rules', 'this') - .1, .07), (pour(.7), at('thirsty') - .5, .05), (boing(), e('elbow', 'elbow') + .02, .09), (zipp(.5, 500, 300), e('elbow', 'wobble') + .05, .06), (sea(2.4), at('elbow', 'terrible'), .14), (whoosh(1.1), at('napkin', 'giant') - .3, .09), (sad(), e('bed', 'panic') - .05, .08), (chime(), at('morning') - .35, .1), (chime((67, 72, 76)), at('fixed') - .3, .08), (plop(), e('fixed', 'lake') - .5, .1), (plop(), at('eyes', 'eyes') - .1, .09), (grunt(), e('eyes', 'bathtub') + .02, .13), (sea(2.2), at('end') - .2, .12)],
         'p2': lambda: [(grunt(), e('hook', 'fault') - .05, .12), (whoosh(.9), at('hook', 'are') - .3, .09), (plop(), e('happy', 'delighted') - .1, .09), (boing(), e('happy', 'back') - .05, .08), (chime((67, 72, 76)), e('invent', 'done'), .09), (whoosh(.8, 300, 1200), at('cave') - .4, .08), (sea(3.2), at('swim') - .2, .08), (pop(520), at('real', "it's") + .1, .08), (gust(1.4), at('real', 'and') - .2, .07), (sad(), e('late', 'late') - .02, .09), (chime(), at('check') - .3, .07), (pop(300), at('check', 'small'), .08), (sad(), e('end') - .3, .1)],
         'p3': lambda: [(chime((67, 72)), e('hook', 'desert'), .06), (sad(), e('hook', 'rainforest') + .02, .09), (pop(480), at('looked', 'looked') - .2, .07), (gust(3.2), at('job', 'wind') - .3, .11), (gust(2.6), at('job', 'all') - .2, .08), (chime((72, 76, 79)), at('food', 'phosphorus') - .1, .08), (boing(), at('food', 'twenty-two') - .1, .07), (gust(3), at('feeding') - .2, .08), (sad(), e('grass', 'dust') + .05, .09), (whoosh(.9, 1800, 400), at('nodust') - .1, .07), (zipp(.8, 300, 700), at('nodust', 'and'), .05), (pop(420), e('dryer', 'dryer') - .1, .08), (hum(1.1), e('dryer', 'dryer') + .02, .1), (grunt(), e('end') - .25, .13)],
         'p4': lambda: [(grunt(), e('hook', 'lake') + .05, .12), (pop(520), e('chart', 'chart') + .02, .07), (grunt(), e('chart', 'chart', 1) - .1, .12), (boing(), at('foot', 'sat') + .1, .13), (chime((67, 72, 76)), at('idea') - .15, .08), (whoosh(.9), at('idea', 'took') + .3, .09), (whoosh(1.4), at('spoon') - .5, .12), (chime(), at('spoon', 'forty') - .1, .08), (plop(), e('river', 'river') - .1, .09), (boing(), at('river', 'three') + .2, .06), (hum(1.4), at('dry', 'hair') - .1, .11), (gust(3.), at('dry', 'hot') - .2, .11), (chime((67, 71, 74)), at('dry', 'it') - .1, .07), (gust(2.2), at('bones') - .1, .09), (pop(260), e('bones', 'bone') + .02, .09), (sad(), e('end') - .02, .1)],
         'p5': lambda: [(sad(), e('hook', 'sahara') - .1, .06), (boing(), at('hook', 'tiny') - .5, .07), (chime((67, 72)), at('whale', 'a', 1) - .1, .06), (pop(520), at('whale', 'egypt') - .05, .08), (sea(4), at('sea') - .3, .14), (sea(1.4), at('outfits') - .1, .08), (chime((67, 72, 76)), at('outfits', 'grassland') - .1, .06), (gust(1.4), at('outfits', 'desert') - .1, .08), (hum(1.5), at('dried') - .1, .1), (gust(3.4), at('dried', 'the', 1) - .2, .11), (chime(), at('dried', 'green') - .1, .1), (plop(), at('kept', 'they'), .08), (pop(480), at('lesson', 'sandwich') - .1, .07), (plop(), at('crumb') + .62, .12), (boing(), e('end') - .02, .1)]}[p]()
    for x, s, g in E: add(x, s, g)
    return o
