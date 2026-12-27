"""IN THIS TOWN: voice, a small synthesized tune and three soft effects (rise, bonk, ding). Writes out/mix.wav."""
import os, json, re, subprocess, numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt, fftconvolve
H = os.path.dirname(os.path.abspath(__file__)); SR = 48000; src = open(H + '/timing.js').read()
DUR = float(re.search(r'DUR = ([\d.]+)', src)[1]); SP = float(re.search(r'SPEED = ([\d.]+)', src)[1]); ST = [float(v) for v in re.search(r'START = \[(.*?)\]', src)[1].split(',')]
N = int(DUR * SR); EV = {e['type']: e['t'] for e in json.load(open(H + '/events.json'))['ev']}
lp = lambda x, f, k='low': sosfilt(butter(3, f, k, fs=SR, output='sos'), x)
def put(b, x, t, g=1):
    i = int(t * SR); n = min(len(x), N - i); b[i:i + n] += x[:n] * g
def env(n, a, r): e = np.ones(n); a, r = int(a * SR), int(r * SR); e[:a] = np.linspace(0, 1, a); e[-r:] *= np.linspace(1, 0, r) ** 2; return e
T = lambda d: np.arange(int(d * SR)) / SR; F = lambda m: 440 * 2 ** ((m - 69) / 12)
voice = np.zeros(N)
for i, s in enumerate(ST):
    w = json.load(open(f'{H}/voice/l{i+1}.json')); a = w[0]['t'] - .07
    r = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'{H}/voice/l{i+1}.mp3', '-af', f'atrim=start={max(0,a)}:end={w[-1]["e"]+.25},asetpts=N/SR/TB,atempo={SP}', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout
    x = np.frombuffer(r, np.float32).astype(float); put(voice, x * env(len(x), .008, .04), s)
voice = lp(voice, 85, 'high'); e = np.sqrt(np.maximum(lp(voice ** 2, 12), 1e-9)); ref = np.percentile(e[e > .02], 75); voice *= np.minimum((ref / np.maximum(e, ref * .35)) ** .4, 1.6); voice *= .62 / np.abs(voice).max()
def pluck(m, d=.7, v=.3): t = T(d); f = F(m); return (np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t)*np.exp(-t*9) + .16*np.sin(2*np.pi*f*3.99*t)*np.exp(-t*22)) * np.exp(-t*5.5) * env(len(t), .005, .08) * v
def uke(m, v=.16): t = T(.42); f = F(m); return lp(sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(5+2.2*k)) for k in range(1, 8)), 3800) * env(len(t), .005, .06) * v
def bass(m, v=.34): t = T(.36); f = F(m); return (np.sin(2*np.pi*f*t) + .3*np.sin(4*np.pi*f*t)) * np.exp(-t*4) * env(len(t), .008, .08) * v
mus = np.zeros(N); BT = 60 / 126; CH = [(48, (60, 64, 67)), (45, (60, 64, 69)), (41, (60, 65, 69)), (43, (59, 62, 67))]; TUNE = [76, None, 79, 76, None, 74, 72, None, 74, None, 77, 74, None, 72, 71, None]
for b in range(int(DUR / BT) + 1):
    r, c = CH[(b // 4) % 4]; t0 = b * BT; end = t0 > 4.0
    if end: break
    put(mus, bass(r if b % 2 == 0 else r + 7), t0)
    for q in (.5, .75 if b % 2 else .5):
        for j, m in enumerate(c): put(mus, uke(m), t0 + q * BT + j * .009)
    for h in (0, .5):
        m = TUNE[int((b * 2 + h * 2) % 16)]
        if m: put(mus, pluck(m, v=.15), t0 + h * BT)
for j, m in enumerate((48, 60, 64, 67, 72)): put(mus, pluck(m, 1.0, .2), 4.2 + j * .02)
ir = np.random.default_rng(1).standard_normal(int(.5 * SR)) * np.exp(-T(.5) * 11); ir /= np.sqrt((ir**2).sum()); mus = mus + .12 * fftconvolve(mus, ir)[:N]
act = np.convolve(np.abs(voice), np.ones(4800) / 4800, 'same'); mus *= .24 / np.abs(mus).max() * (1 - .5 * np.clip(act / .05, 0, 1))
fx = np.zeros(N)
def rise(d): t = T(d); f = 240 + 520 * (t / d) ** 1.5 + 7 * np.sin(2*np.pi*6*t); p = 2*np.pi*np.cumsum(f)/SR; return (np.sin(p) + .3*np.sin(2*p)) * env(len(t), .06, .22)
def bonk(): t = T(.25); return np.sin(2*np.pi*(320 - 500*t)*t) * np.exp(-t*14) * env(len(t), .004, .05)
def ding(): t = T(.9); return sum(g*np.sin(2*np.pi*F(m)*t)*np.exp(-t*k) for m, g, k in ((88, 1, 5), (100, .25, 9))) * env(len(t), .005, .1)
put(fx, rise(.55), EV['grow'], .13); put(fx, rise(.6), EV['grow2'], .14); 
L = voice + mus + fx; k = int(.006 * SR); Rr = voice + np.roll(mus, k) * .96 + fx; out = np.stack([L, Rr], 1); out[-int(.12*SR):] *= np.linspace(1, 0, int(.12*SR))[:, None]
os.makedirs(H + '/out', exist_ok=True); sf.write(H + '/out/mix.wav', out / max(1, np.abs(out).max() / .9), SR); sf.write(H + '/out/voice.wav', voice, SR); print('peaks voice %.2f music %.2f fx %.2f' % tuple(np.abs(x).max() for x in (voice, mus, fx)), 'starts', ST)
