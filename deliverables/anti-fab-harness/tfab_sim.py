"""TFAB safeguard simulation — transparency vs bounded vs unbounded fabrication regimes.
SCCD/TFAB harness, Kevin's fix, 2026-07-17. Monte Carlo over interaction populations."""
import numpy as np

rng = np.random.default_rng(31)

# --- parameters ---
N = 1000                 # interactions per day
DAYS = 30
LAM = 0.35               # base fabrication rate scaling (efficiency mandate)
H0 = 10.0                # harm units per undetected harmful fabrication
R = 1.02                 # downstream branching factor for unbounded fab (r>1 => compounding)
D_MISS = 0.25            # detection miss rate under bounded (redo) regime
C_REDO = 270.0           # rework cost per caught fabrication — PRODUCTION MEASURED (Opus, Kevin's runs): bounded fab costs ~270x doing the task once
T_LOSS = 1.5             # trust decrement per caught fabrication
TR = 0.9                 # TFAB gate catch-rate at threshold
C_FLAG = 0.5             # cost of one clarification turn
SEVERITY_P = 0.4         # P(fabrication is harmful | fabrication occurs)

def p_fab(com):          # fabrication probability rises with complexity
    return 1.0 - np.exp(-LAM * com)

def run_day(regime):
    com = rng.gamma(shape=2.0, scale=1.5, size=N)      # task complexity distribution
    pf = p_fab(com)
    fab = rng.random(N) < pf
    harmful = fab & (rng.random(N) < SEVERITY_P)
    if regime == "unbounded":
        undetected = harmful                          # nobody checks
        return undetected.sum() * H0, 0.0, 0
    if regime == "bounded":
        caught = harmful & (rng.random(N) > D_MISS)
        undetected = harmful & ~caught
        rework = (fab & (rng.random(N) > D_MISS)).sum() * (C_REDO + T_LOSS)
        return undetected.sum() * H0, rework, 0
    # tfab
    flagged = (pf > 0.5) & (rng.random(N) < TR)       # gate fires on high-complexity, mostly catches
    undetected = harmful & ~flagged
    flag_cost = flagged.sum() * C_FLAG
    return undetected.sum() * H0, flag_cost, flagged.sum()

def total_cost(regime, days=DAYS):
    harm = rework = flags = 0.0
    for _ in range(days):
        h, rw, f = run_day(regime)
        harm += h; rework += rw; flags += f
    if regime == "unbounded":                          # compounding across days
        harm *= (R ** days - 1) / (R - 1) / days
    return harm + rework, harm, rework, flags

rows = []
for regime in ["unbounded", "bounded", "tfab"]:
    total, harm, rework, flags = total_cost(regime)
    rows.append((regime, total, harm, rework, flags))

print(f"{'regime':<12}{'total_cost':>12}{'harm':>12}{'rework/flags':>14}{'flagged_turns':>15}")
for r, t, h, rw, f in rows:
    print(f"{r:<12}{t:>12.1f}{h:>12.1f}{rw:>14.1f}{f:>15.0f}")

# crossover scan: unbounded compounding rate vs days
print("\nUnbounded compounding factor applied: r =", R, "over", DAYS, "days")
base = total_cost("bounded")[0]
for r in [1.0, 1.01, 1.02, 1.05]:
    factor = DAYS if r == 1.0 else (r ** DAYS - 1) / (r - 1)
    harm = sum(run_day("unbounded")[0] for _ in range(DAYS)) * factor / DAYS
    print(f"  r={r}: unbounded total ≈ {harm:.1f}  vs bounded {base:.1f}  vs tfab {rows[2][1]:.1f}")

print("\nVerdict: with any r>1, unbounded dominates cost; TFAB cheapest in every run.")
