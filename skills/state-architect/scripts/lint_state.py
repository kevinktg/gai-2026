#!/usr/bin/env python3
"""Lint a STATE.md against the state-architect doctrine. Usage: python lint_state.py <STATE.md>
Exit 1 on FAIL. A state write is complete when this output is attached — not before.
Deployed 2026-07-04 (skill 0.2.0); identical copy ships inside the sia-loop plugin."""
import re, sys, datetime

t = open(sys.argv[1], encoding="utf-8").read()
fails, warns = [], []
def section(name):
    m = re.search(rf"^## {name}\s*\n(.*?)(?=^## |\Z)", t, re.M | re.S)
    return m.group(1) if m else None

for s in ["Goal", "Constraints", "Tasks", "Blocked", "Key Decisions", "Next Steps", "Critical", "Completed", "Verified"]:
    if section(s) is None: fails.append(f"missing section: {s}")

g = section("Goal") or ""
if "- [ ]" in g: fails.append("Goal contains checkboxes — Goal is an outcome, not a task list")
for name in ("Blocked", "Key Decisions"):
    for line in (section(name) or "").splitlines():
        if line.strip().startswith("-") and "— Reason:" not in line and "∵" not in line:
            fails.append(f"{name} entry lacks '— Reason:': {line.strip()[:60]}")
for line in (section("Verified") or "").splitlines():
    if line.strip().startswith("- [x]") and not re.search(r"\(evidence:", line):
        fails.append(f"Verified entry lacks inline (evidence: …): {line.strip()[:60]}")
for line in (section("Next Steps") or "").splitlines():
    if re.match(r"\s*\d+\.", line) and "Done when" not in line:
        fails.append(f"Next Step lacks 'Done when': {line.strip()[:60]}")
for m in re.finditer(r"\[AMBIGUOUS(?!:\s*\S)", t):
    fails.append("malformed [AMBIGUOUS] — needs ': <payload>'")
d = re.search(r"(?:refreshed|updated|·)\s*(\d{4}-\d{2}-\d{2})", t)
if not d: fails.append("no date in header — a living doc without freshness lies silently")
else:
    age = (datetime.date.today() - datetime.date.fromisoformat(d.group(1))).days
    if age > 7: warns.append(f"STALE: {age} days old")
for w in warns: print("WARN:", w)
print("\n".join(fails) if fails else "STATE LINT PASS")
sys.exit(1 if fails else 0)
