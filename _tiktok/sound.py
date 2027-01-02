# The soundtrack: the game's own sounds (tone() and sfx in game.js, same notes and lengths) at the moments the film logged, a few plain ones made here, and a quiet room under all of it. Nothing is sampled.
# python3 sound.py a out/final.mp4       python3 sound.py check out/final.mp4   measures a finished file, and stops if any part of it is silent
import json, sys, subprocess, wave, os, numpy as np
SR = 48000; db = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
if sys.argv[1] == 'check':
    for f in sys.argv[2:]:
        x = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True).stdout, '<i2') / 32768; x = x[:-SR // 50]; w = SR // 20; # the last moment is the encoder's own padding, after the picture has ended
        lv = np.array([db(x[i:i + w]) for i in range(0, len(x) - w, w)]); zero = np.abs(x) < 1 / 32768; run = best = 0
        for z in zero: run = run + 1 if z else 0; best = max(best, run)
        print(f'{os.path.basename(f)}: whole {db(x):.1f} dB, peak {20 * np.log10(np.abs(x).max()):.1f}, quietest 50 ms {lv.min():.1f}, longest digital silence {best / SR * 1000:.1f} ms, last three half seconds {[round(float(db(x[len(x) - SR // 2 * i:len(x) - SR // 2 * (i - 1)])), 1) for i in (3, 2, 1)]}, each second', [round(float(db(x[i:i + SR]))) for i in range(0, len(x) - SR // 2, SR)])
        assert lv.min() > -45 and best < SR / 200, 'a silent gap'
    sys.exit()
name = sys.argv[1]; d = json.load(open(f'out/{name}.json')); n = int(d['secs'] * SR); out = np.zeros(n + SR * 2); rng = np.random.default_rng(7)
def add(t, x): i = int(t * SR); out[i:i + len(x)] += x[:max(0, len(out) - i)]
def tone(t, f, at=0, ln=.12, kind='triangle', vol=.12, to=None):
    u = np.arange(int(ln * SR)) / SR; fr = f * (to / f) ** (u / ln) if to else np.full_like(u, f); p = np.cumsum(fr) / SR % 1
    w = {'triangle': 1 - 4 * np.abs(p - .5), 'square': np.sign(.5 - p), 'sine': np.sin(2 * np.pi * p), 'sawtooth': 2 * p - 1}[kind]; x = w * vol * (.001 / vol) ** (u / ln); x[:48] *= np.linspace(0, 1, 48); add(t + at, x)
def band(ln, lo, hi): # noise between two pitches, at a level of 1
    m = round(ln * SR); F = np.fft.rfft(rng.standard_normal(m)); f = np.fft.rfftfreq(m, 1 / SR); F *= 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4); x = np.fft.irfft(F, m); return x / x.std()
def noise(t, ln, vol, lo, hi, sharp=7, rise=40): u = np.linspace(0, 1, int(ln * SR)); add(t, band(ln, lo, hi) * vol * np.exp(-sharp * u) * np.minimum(1, u * rise))
for t, k, a in d['cues']:
    if k == 'clack': noise(t - .22 if t > .22 else 0, .24, .035, 500, 3000, 0, 1); tone(t, 150, 0, .07, 'square', .12); tone(t, [0, 262, 330, 392, 523, 784][a], .06, .45, vol=.2); noise(t, .12, .09, 300, 2500); tone(t, 95, 0, .22 + .05 * a, 'sine', .34, 45)
    elif k == 'grab': noise(t, .09, .13, 250, 2200); tone(t, 120, 0, .12, 'sine', .2, 60); [tone(t, f, .05 + i * .07, .4, vol=.13) for i, f in enumerate([784, 988, 1175]) if a == 5]
    elif k == 'tick': tone(t, 900, 0, .07, 'square', .17); tone(t, 110, 0, .16, 'sine', .3, 60)
    elif k == 'no': tone(t, 140, 0, .22, 'square', .2); tone(t, 104, .1, .3, 'square', .2)
    elif k == 'fail': tone(t, 155, 0, .34, 'sawtooth', .34, 120); tone(t, 110, .2, .55, 'sawtooth', .38, 70); tone(t, 104, .2, .5, 'square', .2, 66)
    elif k == 'thud': tone(t, 85, .04, .3, 'sine', .4, 38); noise(t + .03, .3, .09, 400, 4000, 5)
    elif k == 'miss': tone(t, 300, 0, .5, 'sine', .3, 70); noise(t, .25, .08, 500, 4000)
    elif k == 'top': [tone(t, f, i * .11, .45, vol=.2) for i, f in enumerate([392, 494, 587, 784])]
    elif k == 'chalk': tone(t, 1800, 0, .15, 'sawtooth', .04, 300)
    elif k == 'key': noise(t, .045, .17, 900, 5000, 6); tone(t, 210, 0, .04, 'sine', .1)
    elif k == 'tap': noise(t, .1, .11, 400, 5000)
    else: raise SystemExit('no sound called ' + k)
# the room: air, a murmur of people that comes and goes, and now and then a far-off thump on a mat
L = n / SR; u = np.arange(n) / SR; room = band(L, 90, 900)[:n] * .018; k = np.linspace(0, L, int(L / .17))
for i in range(7): f = 260 + 210 * i; r = .25 + .5 * rng.random(len(k)); r[-1] = r[0]; room += band(L, f * .8, f * 1.25)[:n] * np.interp(u, k, r) * .018 / (1 + i * .25)
for t in np.arange(1.3, L - 1, 2.9): m = int(.25 * SR); i = int(t * SR); room[i:i + m] += np.sin(2 * np.pi * 70 * np.arange(m) / SR) * .05 * np.exp(-np.linspace(0, 8, m))
e = np.fft.irfft(np.fft.rfft(room ** 2) * np.exp(-(np.fft.rfftfreq(n, 1 / SR) / .7) ** 2), n); room *= np.sqrt(np.mean(room ** 2) / np.maximum(e, 1e-6)) # the murmur moves, but its level holds, right up to the last frame
out = out[:n]; out[-960:] *= np.linspace(1, 0, 960) # only the effects stop, never the room
out = np.tanh((out + room) * 1.5) / 1.5; out *= .84 / np.abs(out).max();
with wave.open(f'out/{name}.wav', 'wb') as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.repeat(out[:, None], 2, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'out/{name}.mp4', '-i', f'out/{name}.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', sys.argv[2]], check=True)
