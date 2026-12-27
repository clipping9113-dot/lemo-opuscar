"""Quiet, tense score, synthesized here so nothing is borrowed. score(at, dur, sr) -> stereo array; at(line, word, n) = second a word is spoken."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
def score(at, dur, SR):
    N = int(dur * SR); t = np.arange(N) / SR; R = np.random.default_rng(1518); F = lambda m: 440 * 2 ** ((m - 69) / 12); BT = 60 / 126
    lp = lambda x, f, k='low', o=2: sosfilt(butter(o, f, k, fs=SR, output='sos'), x)
    ramp = lambda a, b: np.clip((t - a) / max(b - a, 1e-3), 0, 1) ** 1.2
    def put(b, x, s, g=1.):
        i = int(s * SR)
        if 0 <= i < N: n = min(len(x), N - i); b[i:i + n] += x[:n] * g
    def tail(n, a, r): e = np.ones(n); a, r = int(a * SR), min(int(r * SR), n); e[:a] = np.linspace(0, 1, a) ** 2; e[-r:] *= np.linspace(1, 0, r) ** 2; return e
    # hurdy-gurdy drone: D and A, slightly out of tune with themselves
    def drone(m, det): p = 2 * np.pi * np.cumsum(F(m) * (1 + det + .0016 * np.sin(2 * np.pi * .23 * t + m))) / SR; return sum(np.sin(k * p) / k ** 1.25 for k in range(1, 9))
    dr = lp(drone(38, 0) + .8 * drone(38, .0035) + .55 * drone(45, -.002), 620) * (.78 + .22 * np.sin(2 * np.pi * t * 126 / 240) ** 2)
    hi = lp(sum(drone(m, d) for m, d in ((74, .001), (75, -.002))), 1500) * .1   # a cold half-step far above, for unease
    def lute(m, d=1.5): x = np.arange(int(d * SR)) / SR; f = F(m); return sum(np.sin(2 * np.pi * f * k * (1 + .0004 * k * k) * x) / k ** 1.15 * np.exp(-x * (2.1 + 1.5 * k)) for k in range(1, 9)) * tail(len(x), .007, .3)
    def skin(d=.7, f=62): x = np.arange(int(d * SR)) / SR; return lp(np.sin(2 * np.pi * (f * x + 1.1 * (1 - np.exp(-x * 26)))) * np.exp(-x * 7.5), 240) * tail(len(x), .014, .3)   # soft low drum, no click
    band, back, ban, over, why, last = at('stage', 'and'), at('backfired', 'The'), at('shrine', 'music'), at('shrine', 'By'), at('causes', 'One'), at('question', 'So')
    pl, dm = np.zeros(N), np.zeros(N); motif = [62, None, 65, None, 64, None, 62, 57, None, None, 60, None, 61, None, 57, None]; reel = [62, 65, 69, 65, 67, 64, 60, 64, 62, 65, 69, 72, 70, 69, 64, 61]
    for i in range(int(dur / BT)):
        s = i * BT; lively = band <= s < back - .3; quiet = ban < s < why
        if lively: put(pl, lute(reel[i % 16], 1.), s, .5); put(pl, lute(reel[(i * 2 + 5) % 16] , .7), s + BT / 2, .28); put(dm, skin(.45, 78 if i % 2 else 60), s, .8)
        elif not quiet:
            m = motif[i % 16]
            if m and s < dur - 1.6: put(pl, lute(m), s + .004 * R.random(), .34)
            if i % 4 == 0 or (i % 8 == 3 and s > back): put(dm, skin(), s, .95 if i % 8 == 0 else .6)
        elif i % 8 == 0: put(pl, lute(50, 2.4), s, .4)
    put(pl, lute(50, 2.2), dur - 1.35, .55); put(pl, lute(57, 2.2), dur - 1.33, .3)
    level = .75 + .25 * ramp(at('pain'), at('doctors')) + .25 * (t > back) * ramp(back, back + 1) - .45 * ramp(ban, ban + 1.2) + .25 * ramp(why, why + 3) + .15 * ramp(last, dur - .8)
    dry = dr * .085 * level + hi * (ramp(at('pain'), at('pain') + 4) * .5 + .5 * ramp(back, back + 1.5) - .6 * ramp(over, over + 1.5) + .5 * ramp(last - 3, last)) * .5 + pl * .2 + dm * .42
    ir = R.normal(size=(int(1.6 * SR), 2)) * np.exp(-np.arange(int(1.6 * SR)) / SR * 4.2)[:, None]; ir = np.stack([lp(ir[:, c], 2600) for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0))
    wet = np.stack([fftconvolve(pl * .2 + dm * .1 + dr * .02, ir[:, c])[:N] for c in (0, 1)], 1); m = dry[:, None] + wet * .5
    return m * np.minimum(1, t / .4)[:, None] * np.minimum(1, (dur - t) / .7)[:, None] ** 1.5
