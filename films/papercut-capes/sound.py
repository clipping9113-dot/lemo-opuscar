"""Voice + made-from-scratch effects + original score for one episode.
.venv/bin/python films/papercut-capes/sound.py <ep> <events.json> <out.wav>     (self-check: sound.py test)"""
import sys, os, json, numpy as np, soundfile as sf
from scipy.signal import resample_poly
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, f'{H}/../../core/audio')
from sfx import SR, t_, env_exp as ee, bp, lp, hp, noise, norm, brown, click, clack, crash, whoosh, creak, thump, step, ding, pop, rumble, ignite, roar, add, limit
from scipy.ndimage import maximum_filter1d, uniform_filter1d
rng = np.random.default_rng(3); S = np.sin; P = 2 * np.pi
def swp(f, d): return S(P * np.cumsum(np.interp(t_(d), np.linspace(0, d, len(f)), f)) / SR)
def seqn(*xs):                       # [(sound, seconds)] laid on one track
    n = max(int(a * SR) + len(x) for x, a in xs); o = np.zeros(n)
    for x, a in xs: s = int(a * SR); o[s:s + len(x)] += x
    return norm(o)
def hump(d): return S(np.pi * t_(d) / d)
def voices(n, d, f0, f1, rate=5):    # a crowd with no words: filtered buzzes that open and close like mouths
    o = np.zeros(int(round(d * SR)))
    for i in range(n):
        f = rng.uniform(f0, f1); tt = t_(d); w = 2 * ((tt * f * (1 + .04 * S(P * rng.uniform(2, 4) * tt + i))) % 1) - 1; m = np.clip(S(P * rate * rng.uniform(.6, 1.3) * tt + i * 2), 0, 1); a = rng.uniform(450, 900); o += (bp(w, a, a * 1.5) + .5 * bp(w, a * 2.2, a * 3)) * m * rng.uniform(.5, 1)
    return norm(o) * np.minimum(1, hump(d) * 4)
def brr(d=1.0): tt = t_(d); return norm((S(P * 1480 * tt) + S(P * 1870 * tt) + .4 * S(P * 2960 * tt)) * (.55 + .45 * np.sign(S(P * 22 * tt)))) * np.minimum(1, hump(d) * 12)
def toot(fs, d=.45): tt = t_(d); f = np.interp(tt, np.linspace(0, d, len(fs)), fs) * (1 + .012 * S(P * 7 * tt)); ph = P * np.cumsum(f) / SR; return norm(lp(sum(S(k * ph) / k ** .8 for k in range(1, 9)), 3200) * np.minimum(1, hump(d) * 7))
def hic(s=1.): return seqn((swp([240 * s, 620 * s, 900 * s], .09) * hump(.09), 0), (bp(noise(.05), 900, 4000) * ee(.05, .012) * .6, .075), (swp([520 * s, 180 * s], .07) * ee(.07, .03) * .6, .09))
def note(f, d=1.2): tt = t_(d); return norm(S(P * f * tt + 1.4 * S(P * f * 2 * tt) * ee(d, .2)) * ee(d, d / 3.5))
def chord(fs, gap=.07): return seqn(*[(note(f), i * gap) for i, f in enumerate(fs)])
def splash(): return norm(bp(noise(1.8), 300, 5000) * ee(1.8, .45) * np.minimum(1, t_(1.8) / .05) + lp(noise(1.8), 250) * ee(1.8, .3))
def boom(): return norm(ignite() + np.pad(thump(1, 45), (0, int(1.8 * SR) - len(thump(1, 45)))))
def glitch(): o = np.concatenate([S(P * rng.choice([110, 220, 440, 880, 1760]) * t_(.028)) * .5 if rng.random() < .6 else bp(noise(.028), 1000, 8000) * .4 for _ in range(14)]); return norm(np.round(o * 7) / 7)
def pianocrash(): return seqn((boom() * .8, 0), (crash() * .7, .02), *[(note(f, 2.2) * .5, .03 + i * .012) for i, f in enumerate([65, 73, 98, 139, 208, 247, 370, 415, 554, 622])])
def laser(d=1.8): tt = t_(d); return norm(lp(np.sign(S(P * 110 * tt + 3 * S(P * 7 * tt))), 1800) * .6 + S(P * 880 * tt + 5 * S(P * 55 * tt)) * .4) * np.minimum(1, hump(d) * 6)
def giggle(n=6, f=420): return seqn(*[(swp([f * 1.25, f * .9], .09) * hump(.09) * (1 - i * .07) + lp(noise(.09), 2500) * .08, i * .15) for i in range(n)])
MK = {
 'crowd': lambda: voices(16, 2.6, 95, 260), 'kids': lambda: voices(7, 1.8, 300, 520, 6), 'mumble': lambda: voices(1, 1.8, 250, 255, 6), 'glitch': glitch, 'cloth': lambda: norm(lp(noise(.35), 1500) * hump(.35) ** 2), 'tick': lambda: seqn(*[(click(1.4) * .6, i * .5) for i in range(2)]), 'ding': ding, 'step': lambda: norm(lp(noise(.09), 900) * ee(.09, .015) + thump(.5, 110)[:int(.09 * SR)]), 'wind': lambda: norm(bp(noise(2.4), 250, 900) * hump(2.4) ** 2),
 'ring': lambda: seqn((brr(), 0), (ding() * .25, 0), (brr(), 1.5)), 'ring2': lambda: seqn((brr(.45), 0), (brr(.45), .6)), 'pickup': lambda: seqn((clack(.8), 0), (click(.7), .07)), 'meow': lambda: norm(bp(swp([520, 880, 760, 480], .6) + .5 * swp([1040, 1760, 1520, 960], .6), 500, 3500) * hump(.6)), 'wood': lambda: seqn((clack(.5), 0), (clack(.6), .3), (clack(.55), .6)), 'chime': lambda: chord([659, 831, 988, 1319]), 'paper': lambda: norm(hp(noise(.22), 2200) * hump(.22) * (.5 + .5 * rng.random(int(.22 * SR)))), 'alarm': lambda: seqn(*[(swp([900, 620], .3) * hump(.3) ** .3, i * .32) for i in range(5)]),
 'sting': lambda: chord([392, 587, 784], .03), 'low': lambda: norm(chord([98, 104, 147], .02)), 'thump': thump, 'sniff': lambda: seqn((bp(noise(.14), 1500, 5000) * hump(.14), 0), (bp(noise(.2), 1500, 5000) * hump(.2), .25)), 'chair': creak, 'rumble': lambda: rumble(3.2), 'splash': splash, 'roar': lambda: norm(lp(swp([95, 130, 110, 70], 1.5) * (1 + .6 * S(P * 31 * t_(1.5))) + brown(1.5) * .8, 900) * hump(1.5)), 'drawer': lambda: seqn((bp(noise(.3), 300, 1800) * hump(.3), 0), (clack(.5), .28)),
 'toot': lambda: toot([300, 330, 290]), 'toot2': lambda: seqn((toot([392, 360], .3), 0), (toot([250, 410, 230], .9), .32)), 'cup': lambda: seqn((click(.8), 0), (ding()[:int(.15 * SR)] * .1, 0)), 'pour': lambda: norm(bp(noise(1.6), 500, 2600) * hump(1.6) * (.7 + .3 * S(P * 13 * t_(1.6)))), 'bigtick': lambda: seqn((clack(.45), 0), (thump(.6, 90), 0), (clack(.6) * .7, .6)), 'evil': lambda: seqn(*[(swp([190, 130], .16) * hump(.16) * (1 + .5 * S(P * 60 * t_(.16))), i * .19) for i in range(5)]), 'whoosh': lambda: whoosh(.5),
 'clunk': lambda: seqn((clack(.35), 0), (thump(1, 80), .01), (creak() * .4, .05)), 'boom': boom, 'sip': lambda: norm(bp(noise(.5), 1800, 4200) * hump(.5) * (.6 + .4 * S(P * 26 * t_(.5)))), 'hic': hic, 'bighic': lambda: seqn((hic(.8), 0), (boom(), .1), (crash() * .7, .15)), 'crash': crash, 'pop': pop, 'gulp': lambda: seqn(*[(swp([420, 110], .18) * ee(.18, .07), i * .28) for i in range(4)]), 'jump': lambda: seqn((boom() * .8, 0), (swp([120, 900], .8) * hump(.8) * .5, .02), (whoosh(.9), .05)), 'land': lambda: seqn((thump(1, 55), 0), (lp(noise(.6), 900) * ee(.6, .15) * .6, 0)),
 'laugh': lambda: giggle(8, 330), 'giggle': lambda: giggle(6, 480), 'laser': laser, 'hum': lambda: norm(lp(laser(3), 500)), 'stamp': lambda: seqn((thump(1, 95), 0), (clack(.5), 0)), 'ping': lambda: chord([1175, 1568], .09), 'pings': lambda: seqn(*[(note(1175 * 2 ** (rng.integers(0, 5) / 12), .5), i * .13) for i in range(14)]), 'bus': lambda: seqn((norm(lp(swp([70, 95, 80], 1.4) * (1 + .8 * S(P * 24 * t_(1.4))), 700)) * hump(1.4), 0), (toot([370, 370], .5) * .8, .3)), 'bump': lambda: seqn((thump(1, 75), 0), (pop() * .5, .03)), 'cannon': boom, 'pianofall': lambda: swp([1500, 300], 1.1) * np.linspace(.2, 1, int(round(1.1 * SR))), 'piano': pianocrash, 'pianotune': lambda: seqn(*[(note(f, 1), i * .17) for i, f in enumerate([262, 330, 392, 523, 494, 392, 440, 523])]),
 'bell': ding, 'door': lambda: seqn((creak(), 0), (thump(1, 90), .25)), 'heart': lambda: seqn(*[(thump(1, 55), a) for a in (0, .24, .95, 1.19)]), 'freeze': lambda: norm(swp([1400, 90], .7) * ee(.7, .3) + hp(noise(.7), 4000) * ee(.7, .06) * .4), 'unfreeze': lambda: norm(swp([90, 1500], .5) * np.linspace(.1, 1, int(round(.5 * SR))) + whoosh(.5) * .5), 'run': lambda: seqn(*[(step(), i * .06) for i in range(14)]), 'zip': lambda: norm(whoosh(.25) + swp([300, 1800], .25) * hump(.25) * .4), 'spray': lambda: norm(hp(noise(.9), 3500) * hump(.9) ** .4), 'catch': lambda: seqn((whoosh(.2), 0), (clack(.7), .17)), 'tea': lambda: norm(bp(noise(.9), 700, 3000) * hump(.9) * (.7 + .3 * S(P * 17 * t_(.9))) + swp([700, 1300], .9) * .12), 'squeak': lambda: seqn((swp([1900, 2600, 2000], .09) * hump(.09), 0), (swp([2100, 2800], .07) * hump(.07), .13)), 'cheer': lambda: voices(14, 1.8, 160, 420, 7), 'flag': lambda: norm(lp(noise(.5), 700) * (S(P * 14 * t_(.5)) ** 2) * hump(.5)), 'flash': lambda: norm(hp(noise(.3), 3000) * ee(.3, .05)), 'creak': creak, 'snow': lambda: norm(bp(noise(.16), 700, 3500) * hump(.16)), 'low2': lambda: norm(lp(brown(2.5), 130)) * hump(2.5), 'shatter': lambda: norm(hp(crash(), 1800) + sum(note(rng.uniform(1800, 5200), .9) * .2 for _ in range(7)) if False else hp(crash(), 1500))}
# ---- the score: one loop per mood on the same beat grid, faded in and out line by line ----
SCORE = {'1': (108, 57, [0, 5, 3, 4], 'minor'), '2': (118, 60, [0, 3, 4, 3], 'major'), '3': (100, 55, [0, 5, 1, 4], 'minor'), '4': (96, 53, [0, 4, 5, 3], 'major'), '5': (90, 62, [0, 5, 3, 4], 'major')}
SC = {'minor': [0, 2, 3, 5, 7, 8, 10], 'major': [0, 2, 4, 5, 7, 9, 11]}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def score(ep, dur, plan):
    bpm, root, prog, mode = SCORE[ep]; b = 60 / bpm; N = int(dur * SR) + SR * 3; sc = SC[mode]; r = np.random.default_rng(int(ep) * 17)
    deg = lambda d: root + 12 * (d // 7) + sc[d % 7]
    st = {k: np.zeros((N, 2)) for k in ('play', 'tense', 'quiet', 'warm')}; pl = {}
    def pluck(m, d=.5, br=1.3): k = (m, d, br); pl.setdefault(k, norm(S(P * hz(m) * t_(d) + br * S(P * hz(m) * (2 if int(ep) % 2 else 3) * t_(d)) * ee(d, .09)) * ee(d, d / 3.2))); return pl[k]
    def bass(m, d): k = ('b', m, d); pl.setdefault(k, norm(lp((2 * ((t_(d) * hz(m)) % 1) - 1) * np.minimum(1, hump(d) * 9), 420) * ee(d, d))); return pl[k]
    def pad(ms, d, cut=900):
        k = ('p', tuple(ms), d, cut)
        if k not in pl: x = sum(2 * ((t_(d) * hz(m) * q) % 1) - 1 for m in ms for q in (.997, 1.003)); pl[k] = norm(lp(x, cut) * np.minimum(1, hump(d) * 2.2))
        return pl[k]
    kick = norm(swp([150, 48, 42], .22) * ee(.22, .07)); snr = norm(bp(noise(.16), 700, 6000) * ee(.16, .045) + swp([220, 170], .16) * ee(.16, .03) * .6); hat = hp(noise(.05), 7000) * ee(.05, .012); hat = norm(hat); rim = click(.7)
    mel = [int(x) for x in r.choice([0, 2, 4, 4, 6, 7, 9], 16)]; on = r.random(16) < .58; on[0] = True; bars = int(dur / (4 * b)) + 2
    for k in range(bars):
        d = prog[k % 4]; T = k * 4 * b; ch = [deg(d), deg(d + 2), deg(d + 4)]; var = (k // 4) % 2
        for i in range(8):
            a = T + i * b / 2; add(st['play'], bass(deg(d) - 24 + (12 if i % 4 == 3 else 0), b * .45), a, .42 if i % 2 == 0 or i == 3 else .2); add(st['play'], pluck(ch[i % 3] + (12 if i > 3 else 0)), a, .13, -.35 if i % 2 else .35); add(st['play'], hat, a + b / 4, .07, .2)
            add(st['tense'], bass(deg(d) - 24, b * .4), a, .4); add(st['tense'], rim, a, .08 if i % 2 else .14, .3); add(st['warm'], pluck(ch[[0, 1, 2, 1][i % 4]] + 12 * (i % 4 == 2), .9, .6), a, .17, [-.4, .1, .4, 0][i % 4])
        for i in (0, 2.5): add(st['play'], kick, T + i * b, .5)
        for i in (1, 3): add(st['play'], snr, T + i * b, .2); add(st['tense'], kick, T + i * b - b, .35)
        for i in range(16):
            j = (i + 5 * var) % 16
            if on[j] and (i % 2 == 0 or r.random() < .35): add(st['play'], pluck(deg(mel[j] + d % 3) + 12, .6, 1.8), T + i * b / 4, .16, .12)
        add(st['tense'], pad([ch[0] - 12, ch[0] - 11 if mode == 'minor' else ch[1] - 13, ch[2] - 12], 4 * b + .3, 600), T, .16)
        add(st['quiet'], pad([ch[0] - 12, ch[1], ch[2]], 4 * b + .5, 620), T, .17)
        for i, m in ((0, mel[k % 16]), (1.5, mel[(k * 3 + 1) % 16]), (2.5, mel[(k * 5 + 2) % 16])): add(st['quiet'], pluck(deg(m) + 12, 2.2, .35), T + i * b, .2, .25 * (-1) ** k)
        add(st['warm'], pad([ch[0] - 12, ch[1], ch[2], ch[0]], 4 * b + .5, 1100), T, .2); add(st['warm'], bass(deg(d) - 24, b * 1.8), T, .3); add(st['warm'], pluck(deg(mel[(k * 2) % 16]) + 12, 1.8, .5), T + b, .2)
    out = np.zeros((N, 2)); tt = np.arange(N) / SR
    for i, (a, m) in enumerate(plan):
        if m == 'stop': continue
        e = plan[i + 1][0] if i + 1 < len(plan) else dur + .2; out += st[m] * (np.clip((tt - a + .1) / .35, 0, 1) * np.clip((e + .25 - tt) / .35, 0, 1))[:, None]
    return out[:int(dur * SR)]
if __name__ == '__main__':
    if sys.argv[1] == 'test':
        for k, f in MK.items(): x = f(); assert np.isfinite(x).all() and 0 < np.abs(x).max() < 4 and len(x) > 200, k
        print('all', len(MK), 'sounds fine'); sys.exit()
    ep, evf, out = sys.argv[1:4]; T = json.load(open(f'{H}/ep/time{ep}.json')); ev = json.load(open(evf))['ev']; dur = T['dur']; N = int(dur * SR); S0 = json.load(open(f'{H}/ep/scripts.json'))[ep]
    vo, fx = np.zeros((N, 2)), np.zeros((N, 2))
    for i, L in enumerate(T['lines'], 1): x, r = sf.read(f'{H}/ep/voice{ep}/l{i:02d}.wav'); x = resample_poly(x, SR // 1000, r // 1000); add(vo, hp(x, 70) / .1 * .1, L['t0'], 1)
    vo *= .8 / np.abs(vo).max(); G = {'ring': .22, 'ring2': .2, 'crowd': .3, 'glitch': .25, 'alarm': .1, 'mumble': .35, 'step': .25, 'tick': .3, 'bigtick': .45, 'toot': .28, 'toot2': .28, 'pings': .18, 'laser': .25, 'hum': .14, 'paper': .2, 'wind': .3, 'hic': .55, 'bighic': .7, 'boom': .6, 'piano': .6, 'bus': .4, 'sip': .2, 'kids': .2, 'cheer': .3, 'pianofall': .18, 'evil': .4, 'run': .15, 'spray': .15}
    for e in ev:
        if e['type'] not in MK: sys.exit(f"no sound called {e['type']}")
        add(fx, MK[e['type']](), e['t'], G.get(e['type'], .35) * e['g'], rng.uniform(-.2, .2))
    plan = []; moods = S0['mood']
    for L, m in zip(T['lines'], moods):
        if not plan or plan[-1][1] != m: plan.append((L['t0'] - .15, m))
    for w in S0.get('stops', []):   # [line, mood from this second of the line on]
        plan.append((T['lines'][w[0] - 1]['t0'] + w[1], w[2]))
    plan.sort(); mu = score(ep, dur, plan); mu *= .5 / np.abs(mu).max()
    env = uniform_filter1d(maximum_filter1d(np.abs(vo[:, 0]), int(.12 * SR)), int(.15 * SR)); duck = 1 - .5 * np.clip(env / .2, 0, 1); mix = vo + fx * (1 - .25 * np.clip(env / .2, 0, 1))[:, None] + mu * .62 * duck[:, None]
    fo = np.ones(N); k = int(.25 * SR); fo[-k:] = np.linspace(1, 0, k); mix *= fo[:, None]; mix = np.stack([limit(mix[:, c], .92) for c in (0, 1)], 1); sf.write(out, mix, SR); print('mix', out, round(dur, 1), 's', len(ev), 'effects')
