#!/usr/bin/env python3
"""wiki-lint filesystem-floor pass (skill checks 1,2,4,5,6,7,8). Read-only."""
import os, re, json, collections, sys
sys.stdout.reconfigure(encoding="utf-8", errors="replace")
VAULT = r"C:\Users\kevin\Documents\03\wiki"
LINK = re.compile(r"\[\[([^\]]+)\]\]")
META = {"index","log","hot","overview","purpose","_index","dashboard","gitask",
        "AGENTS","CLAUDE","README","Wiki Map","getting-started"}
REQ = ["type","title","created","updated","tags","status"]

pages={}; dupes=collections.defaultdict(list)
for r,_,fs in os.walk(VAULT):
    if os.sep+"_templates" in r: continue
    for f in fs:
        if f.endswith(".md"):
            b=f[:-3]; rel=os.path.relpath(os.path.join(r,f),VAULT)
            dupes[b.lower()].append(rel); pages.setdefault(b.lower(),(b,rel))

inbound=collections.Counter(); dead=collections.defaultdict(list); fmgap={}; empty={}
def fm(txt):
    m=re.match(r"^---\n(.*?)\n---",txt,re.S); return m.group(1) if m else ""
for low,(b,rel) in pages.items():
    txt=open(os.path.join(VAULT,rel),encoding="utf-8",errors="replace").read()
    head=fm(txt)
    for m in LINK.finditer(txt):
        t=m.group(1).split("|")[0].split("#")[0].split("^")[0].split("/")[-1].strip()
        if not t: continue
        if t.lower() in pages: inbound[t.lower()]+=1
        else: dead[t].append(rel)
    # frontmatter gaps
    miss=[k for k in REQ if not re.search(rf"(?m)^{k}\s*:",head)]
    if miss and low not in META: fmgap[rel]=miss
    # empty sections: ## heading followed immediately by another heading or EOF
    body=txt[len(head)+8:] if head else txt
    for hm in re.finditer(r"(?m)^(#{2,3})\s+(.+)$",body):
        rest=body[hm.end():]
        nxt=re.search(r"(?m)^#{1,3}\s",rest)
        seg=rest[:nxt.start()] if nxt else rest
        if not seg.strip(): empty.setdefault(rel,[]).append(hm.group(2).strip())

orphans=[rel for low,(b,rel) in sorted(pages.items(),key=lambda x:x[1][1])
         if inbound[low]==0 and low not in META and "/tasks/" not in rel.replace("\\","/")
         and "/meta/" not in rel.replace("\\","/")]
# stale index entries
idx=open(os.path.join(VAULT,"index.md"),encoding="utf-8",errors="replace").read()
idx_dead=sorted({m.group(1).split("|")[0].split("#")[0].split("/")[-1].strip()
    for m in LINK.finditer(idx)
    if m.group(1).split("|")[0].split("#")[0].split("/")[-1].strip().lower() not in pages})

print(f"pages_scanned={len(pages)}")
print(f"[1] ORPHANS (0 inbound, non-meta): {len(orphans)}")
for o in orphans: print("   -",o)
print(f"[2] DEAD LINKS (distinct targets={len(dead)}, total={sum(len(v) for v in dead.values())}):")
for t,src in sorted(dead.items(),key=lambda x:-len(x[1])): print(f"   - [[{t}]] x{len(src)}  e.g. {src[0]}")
print(f"[4] MISSING-PAGE CANDIDATES (dead target cited by >=2 pages): "
      + ", ".join(f"[[{t}]]({len(set(v))})" for t,v in dead.items() if len(set(v))>=2) or "none")
print(f"[6] FRONTMATTER GAPS: {len(fmgap)}")
for rel,mk in fmgap.items(): print(f"   - {rel}: missing {mk}")
print(f"[7] EMPTY SECTIONS: {sum(len(v) for v in empty.values())}")
for rel,hs in empty.items(): print(f"   - {rel}: {hs}")
print(f"[8] STALE INDEX ENTRIES: {len(idx_dead)}")
for d in idx_dead: print("   -",d)
print(f"DUPLICATE FILENAMES: "+ (", ".join(k for k,v in dupes.items() if len(v)>1) or "none"))
json.dump({"pages":len(pages),"orphans":orphans,"dead":{k:len(v) for k,v in dead.items()},
    "fmgap":fmgap,"empty":empty,"idx_dead":idx_dead},
    open(os.path.join(os.path.dirname(__file__),"wiki_lint.json"),"w"),indent=1)
