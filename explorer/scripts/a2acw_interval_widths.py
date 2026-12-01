"""Interval widths for the A2ACW three-cell pilot, printed before any item is chosen or scored.

Usage: python3 -I a2acw_interval_widths.py
"""
import math

Z = 1.959964


def wilson_half(p, n):
    return Z * math.sqrt(p * (1 - p) / n + Z * Z / (4 * n * n)) / (1 + Z * Z / n)


def diff_half(p, n):
    return Z * math.sqrt(2 * p * (1 - p) / n)


def main():
    print("n per cell | Wilson 95% half-width at p=0.5 | at p=0.9 | 95% half-width on a difference at p=0.5")
    for n in (10, 20, 41):
        print(f"{n:10d} | {wilson_half(0.5, n):30.3f} | {wilson_half(0.9, n):8.3f} | {diff_half(0.5, n):.3f}")
    n_need = (Z + 0.8416) * (Z + 0.8416) * 0.5 / 0.09
    print(f"n per arm for d = 0.3 at 80% power, two-sided 5%, p = 0.5: {n_need:.1f}")
    print("recognition-only critic, two-cell design: P(pass|unseen novel) = 1, P(pass|canonical) = 0, d = 1")


if __name__ == "__main__":
    main()
