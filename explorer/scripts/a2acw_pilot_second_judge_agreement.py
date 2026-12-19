"""Agreement between the selector's B inclusion decisions and a blind second judge (same rule text, abstracts only).

Only the 84 B items that needed judgement (B000-B099 minus mechanical T2/T3 skips). Reports raw agreement, Cohen's
kappa on KEEP/SKIP, agreement and keep rates by thirds of the walk (the selector's keep rate rose across the walk),
and the disagreeing items.
Usage: python3 -I a2acw_pilot_second_judge_agreement.py <selection_log.tsv> <second_judge_output.tsv> <out.txt>
"""
import sys


def kappa(pairs):
    n = len(pairs)
    po = sum(a == b for a, b in pairs) / n
    pa = sum(a == "keep" for a, _ in pairs) / n
    pb = sum(b == "keep" for _, b in pairs) / n
    pe = pa * pb + (1 - pa) * (1 - pb)
    return po, (po - pe) / (1 - pe) if pe < 1 else float("nan")


def main():
    log, judge, out = sys.argv[1:4]
    mine = {}
    for line in open(log).read().splitlines()[1:]:
        f = line.split("\t")
        if f[2] == "B" and f[5] not in ("T2", "T3"):
            mine[f[0]] = (f[4], f[5])
    theirs = {}
    for line in open(judge).read().splitlines():
        f = line.split("\t")
        if len(f) >= 2 and f[0].strip().startswith("B"):
            theirs[f[0].strip()] = (f[1].strip().lower(), f[2].strip() if len(f) > 2 else "")
    items = sorted(mine)
    missing = [i for i in items if i not in theirs]
    pairs = [(mine[i][0], theirs[i][0]) for i in items if i in theirs]
    lines = [f"items needing judgement: {len(items)}; judged by second judge: {len(pairs)}; missing: {missing}"]
    po, k = kappa(pairs)
    lines.append(f"raw agreement {po:.3f}; Cohen's kappa {k:.3f}")
    lines.append(f"keep: selector {sum(a == 'keep' for a, _ in pairs)}, second judge {sum(b == 'keep' for _, b in pairs)}")
    thirds = [("B000-B029", 0, 30), ("B030-B064", 30, 65), ("B065-B099", 65, 100)]
    for name, lo, hi in thirds:
        sub = [(mine[i][0], theirs[i][0]) for i in items if i in theirs and lo <= int(i[1:]) < hi]
        if sub:
            p, kk = kappa(sub)
            lines.append(f"{name}: n {len(sub)}, keep rate selector {sum(a == 'keep' for a, _ in sub) / len(sub):.2f}, "
                         f"second {sum(b == 'keep' for _, b in sub) / len(sub):.2f}, agreement {p:.2f}")
    lines.append("disagreements (item: selector vs second judge):")
    for i in items:
        if i in theirs and mine[i][0] != theirs[i][0]:
            lines.append(f"  {i}: {mine[i][0]} {mine[i][1]} | {theirs[i][0]} {theirs[i][1]}")
    txt = "\n".join(lines)
    print(txt)
    open(out, "w").write(txt + "\n")


if __name__ == "__main__":
    main()
