"""Score level_ratio_cell_output.json by the registered rules (PREREG a563cc4): onset = smallest grid K with
Delta <= 0.25; 'stays' onset = smallest K with Delta <= 0.25 there and at every larger K. Primary h = 2.0."""
import json
import sys

d = json.load(open(sys.argv[1] if len(sys.argv) > 1 else "level_ratio_cell_output.json"))
TH = 0.25
seeds, Bs = d["seeds"], d["Bs"]


def onset(rows, key, h, stays=False):
    Ks = [r["K"] for r in rows]
    v = [r["h"][h][key] for r in rows]
    for i, K in enumerate(Ks):
        if v[i] <= TH and (not stays or all(x <= TH for x in v[i:])):
            return K, rows[i]["R1"], v[i]
    return None, None, None


for h in ("0.5", "2.0", "8.0"):
    print(f"\nh = {h}" + ("   (primary)" if h == "2.0" else ""))
    for stays in (False, True):
        print(f"  rule: {'stays-closed onset' if stays else 'first-crossing onset (registered)'}")
        for s in seeds:
            rows = sorted([r for r in d["rows"] if r["seed"] == s], key=lambda r: r["K"])
            parts = []
            k1 = onset(rows, "Delta1", h, stays)
            parts.append(f"L1 K*={k1[0]} (R1={k1[1]:.3f}, D={k1[2]:.4f})" if k1[0] else "L1 no onset <=24")
            for B in Bs:
                o = onset(rows, f"Delta2_{B}", h, stays)
                parts.append(f"B={B} K*={o[0]} (R1={o[1]:.3f}, D={o[2]:.4f})" if o[0] else f"B={B} no onset <=24")
            print(f"    seed {s}: " + " | ".join(parts))
