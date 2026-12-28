"""Makes src/borders.json from Natural Earth 10m (public domain).
solid: boundaries not in dispute. dashed: parts Natural Earth marks as disputed, the claim lines it holds,
and the boundaries around the Kalapani-Lipulekh-Limpiyadhura area, which India and Nepal both claim.
Usage: python3 tools/borders.py <boundary_lines_land.geojson> <boundary_lines_disputed_areas.geojson>"""
import json, sys, math
BB = (77.0, 24.5, 95.0, 34.0)
land, claims = (json.load(open(p))['features'] for p in sys.argv[1:3])
solid, dash = [], []
def lines(g): return [g['coordinates']] if g['type'] == 'LineString' else g['coordinates']
def runs(c, keep):
    """split a line into runs whose segments satisfy keep(midpoint)"""
    out, cur, state = [], [], None
    for a, b in zip(c, c[1:]):
        k = keep(((a[0]+b[0])/2, (a[1]+b[1])/2))
        if k != state:
            if cur: out.append((state, cur))
            cur, state = [a], k
        cur.append(b)
    if cur: out.append((state, cur))
    return out
def dense(c, step=.02):
    r = [c[0][:2]]
    for a, b in zip(c, c[1:]):
        n = max(1, math.ceil(math.dist(a[:2], b[:2])/step))
        r += [[a[0]+(b[0]-a[0])*i/n, a[1]+(b[1]-a[1])*i/n] for i in range(1, n+1)]
    return r
inbb = lambda p: BB[0] < p[0] < BB[2] and BB[1] < p[1] < BB[3]
def add(c, d):
    for k, r in runs(dense(c), inbb):
        if k: (dash if d else solid).append(r)
for f in land:
    p = {k.upper(): v for k, v in f['properties'].items()}
    pair = {p.get('ADM0_A3_L'), p.get('ADM0_A3_R')}
    for c in lines(f['geometry']):
        c = dense(c)
        if 'Disputed' in (p.get('FEATURECLA') or ''): add(c, True)
        elif pair == {'CHN', 'IND'}: [add(r, k) for k, r in runs(c, lambda q: q[0] >= 80.5 and q[0] <= 81.05 and q[1] > 30)]
        elif pair == {'IND', 'NPL'}: [add(r, k) for k, r in runs(c, lambda q: q[1] >= 30.1)]
        else: add(c, False)
for f in claims:
    for c in lines(f['geometry']): add(c, True)
def thin(c, eps=.0012):
    if len(c) < 3: return c
    (x1, y1), (x2, y2) = c[0], c[-1]; L = math.hypot(x2-x1, y2-y1) or 1e-9
    d = [abs((x2-x1)*(y1-y)-(x1-x)*(y2-y1))/L if L > 1e-8 else math.dist((x, y), c[0]) for x, y in c]; i = max(range(len(d)), key=d.__getitem__)
    return thin(c[:i+1])[:-1]+thin(c[i:]) if d[i] > eps else [c[0], c[-1]]
fmt = lambda L: [[round(v, 4) for q in thin(c) for v in q] for c in L if len(c) > 1]
json.dump({'solid': fmt(solid), 'dashed': fmt(dash)}, open('src/borders.json', 'w'), separators=(',', ':'))
print(len(solid), len(dash), [sum(len(c)//2 for c in fmt(x)) for x in (solid, dash)])
