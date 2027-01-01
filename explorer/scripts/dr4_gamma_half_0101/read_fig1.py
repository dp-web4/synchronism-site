"""Read the DR4 histogram counts and the published model curves back from the vector Figure 1."""
import json, re, sys
import numpy as np
txt = open(sys.argv[1]).read()
X0 = [37.716604, None]; paths = []
for m in re.finditer(r'<(fill_path|stroke_path)([^>]*)>(.*?)</\1>', txt, re.S):
    pts = [(float(a), float(b)) for a, b in re.findall(r'<(?:moveto|lineto) x="([-\d.]+)" y="([-\d.]+)"', m[3])]
    col = re.search(r' color="([^"]*)"', m[2])
    dash = re.search(r'dash', m[2]) is not None
    paths.append((m[1], col[1] if col else '', dash, pts))
# axes boxes: white rectangles about 344 wide, 226 high
boxes = []
for k, c, d, p in paths:
    if k == 'fill_path' and len(p) >= 4:
        xs = [q[0] for q in p]; ys = [q[1] for q in p]
        if 300 < max(xs) - min(xs) < 360 and 220 < max(ys) - min(ys) < 230:
            b = (min(xs), max(xs), min(ys), max(ys))
            if b not in boxes: boxes.append(b)
print('axes', boxes)
out = {}
for name, Ntot, (x0, x1, y0, y1) in zip(('control', 'wide'), (6157, 661), boxes):
    sx = 2.8 / (x1 - x0); sy = 1.56 / (y1 - y0)
    bars = {}
    for k, c, d, p in paths:
        if k != 'fill_path' or len(p) not in (4, 5): continue
        xs = [q[0] for q in p]; ys = [q[1] for q in p]
        w = (max(xs) - min(xs)) * sx
        if abs(w - 0.08) < 5e-4 and min(xs) > x0 - 1 and max(xs) < x1 + 1 and abs(min(ys) - y0) < .05:
            bars[round((min(xs) - x0) * sx / 0.08)] = (max(ys) - min(ys)) * sy
    h = np.array([bars.get(i, 0.) for i in range(35)])
    best = None
    for n in range(Ntot, int(Ntot * .93), -1):
        c = h * n * 0.08; dev = np.abs(c - c.round()).max()
        if abs(c.round().sum() - n) < .5 and (best is None or dev < best[1]): best = (n, dev, c.round())
    print(name, 'bars', len(bars), 'area', round(h.sum() * .08, 5), 'N inside 2.8:', best[0], 'of', Ntot, 'max deviation from whole', round(best[1], 4))
    print(best[2].astype(int).tolist())
    curves = []
    for k, c, d, p in paths:
        if k == 'stroke_path' and len(p) > 40 and min(q[0] for q in p) > x0 - 1 and max(q[0] for q in p) < x1 + 15:
            curves.append(dict(color=c, x=[(q[0] - x0) * sx for q in p], y=[(q[1] - y0) * sy for q in p]))
    print([(c['color'][:30], len(c['x'])) for c in curves])
    out[name] = dict(N=Ntot, N_in=best[0], dev=best[1], counts=best[2].tolist(), curves=curves)
json.dump(out, open('fig1_counts.json', 'w'))
