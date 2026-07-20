# INGEST-LOOP-10x — the repeatable wiki-ingest procedure for 03

**Run this verbatim. Do not improvise a parallel procedure.** Every prior session that "ingested" without this produced pages with no edges — the vault had 50 source documents and a knowledge-graph query returned zero relationships. Writing the page is not the ingest. **Drawing the edges is the ingest.**

Paste-ready for any harness. Last validated 2026-07-20 (19 sources through it, 0 hash mismatches, 0 dead links).

---

## 0. HARD FACTS — do not re-derive, do not "verify" by asking Kev

| Fact | Value |
|---|---|
| Canonical inbox | **`03\.raw\`** — 279 files. NOT `wiki\.raw\` (deliberately emptied; do not recreate) |
| Canonical manifest | **`03\.raw\.manifest.json`**, keys `03/<file>.md` |
| Crosslink measurement | **Filesystem only.** `obsidian backlinks` drives Obsidian's *active* vault = `02\08-Model-Handbook-2026`. It will silently answer about the wrong vault. `vault="03"` is ignored |
| Writer concurrency | **Single-writer.** `scripts\wiki-lock.sh` does not exist. Never fan out parallel ingest agents |
| agentmemory MCP | **ALIVE.** Four sessions declared it dead without calling it. Run `memory_recall` at entry |
| Scope | Good AI business only. Off-domain → name it, leave it |

---

## 1. SELECT — pick 10 candidates (5 min)

```powershell
$r='C:\Users\kevin\Documents\03'
$done = (Get-Content "$r\.raw\.manifest.json" -Raw | ConvertFrom-Json).sources.PSObject.Properties.Name
$pages = (Get-ChildItem "$r\wiki\sources" -Filter *.md -File).BaseName
Get-ChildItem "$r\.raw" -Filter *.md -File | Where-Object {
  "03/$($_.Name)" -notin $done -and $_.Length -gt 1200
} | Sort-Object Length -Descending | Select-Object Name,Length -First 20
```

**Reject before reading:** `.docx`/`.pdf` stub summaries whose text was never extracted (they say so in their own body — `[NEEDS KEV]`, "binary — text extraction deferred") · off-domain (AI-Anthropology, Model-Handbook, prompt tooling, LEGIO, non-Good-AI verticals) · superseded duplicates.

**If fewer than 10 valid candidates exist, say so with the evidence list. Do not pad. Do not ingest off-domain to hit a number.**

---

## 2. PER SOURCE — the 8 steps (all of them, every time)

### 2.1 Read the raw file completely
No skimming. The raw file often *is* a prior summary — note that in the page rather than pretending it is the original.

### 2.2 Write the source page — synthesis, not restructuring
`wiki\sources\<Title>.md`. Frontmatter must carry `source_file: .raw/<file>.md`.

Not a reformatted table of contents. Ask: **what does this source establish that no other page in the vault says?** Lead with that.

### 2.3 ⭐ DRAW THE EDGES — this is the actual ingest
For every entity, concept, decision, and offer the source touches: **open that page and write the reciprocal link back to the source, with the specific claim it supports.**

```
BAD  (what every faked ingest did):
     source page ends with `## Related` listing 11 wikilinks. Nothing points back.

GOOD:
     concepts\AI Readiness Audit.md gains:
     "The four-dimension framework was specified in [[sources/Kismet Feasibility
      Report Apr2026]] as Option B — designed for a channel that then collapsed."
```

A wikilink *from* the source is outbound and moves nothing. Inbound count only rises when the **target** cites the source. If you cannot write a specific sentence about what the target owes the source, that edge is not real — do not add it.

### 2.4 Contradictions get callouts on BOTH pages
`> [!contradiction]`. Never silently overwrite. Dead-channel/superseded-figure conflicts are the highest-signal findings in this vault.

### 2.5 Verify every link you wrote resolves
Basename resolution — `[[concepts/Foo]]` is valid if `Foo.md` exists anywhere. A wikilink to a nonexistent page is a manufactured dead link.

### 2.6 Manifest
```powershell
$h=(Get-FileHash "$r\.raw\<file>.md" -Algorithm MD5).Hash.ToLower()
# add key "03/<file>.md" = {hash, ingested_at, batch, status, pages_updated[]}
```

### 2.7 Index + log
`index.md` — entry under the batch heading. `log.md` — **new entry at TOP**, format `## [YYYY-MM-DD] ingest | <title>`, naming pages created/updated and the key insight.

### 2.8 Count — strict standard
```powershell
# exclude meta\, log.md, AND index.md. index.md gives every catalogued page a free +1.
# report structural (inbound from concepts/entities/decisions/monetization) vs sibling (source-to-source)
```
**<8 structural-heavy inbound means step 2.3 was done too thinly. Go back to 2.3. Never pad a `## Related` line.**

---

## 3. GATE — all five boxes, measured on disk

| Box | Pass condition |
|---|---|
| Crosslinks | ≥8 strict, structural majority |
| Hash | manifest md5 == live file md5 |
| Index | listed |
| Log | entry present |
| Manifest | key present with hash |

Verifier script: `.raw\verify-ingest.ps1` (below). **Run it. Do not report from memory.**

---

## 4. ANTI-PATTERNS — every one of these actually happened here

| Failure | Rule |
|---|---|
| "just say ingested" *(literally written into CLAUDE.md by a prior Claude)* | Never claim a step you did not run |
| Declaring a tool dead by inheritance | **RUN it first.** agentmemory was called dead for 4 sessions and works |
| Trusting `obsidian backlinks` | Wrong vault. Filesystem only |
| `## Related` link dump to clear the gate | The gate counts a proxy; the proxy is not the goal |
| Scanning one directory and concluding absence | `Get-ChildItem <root> -Recurse -Directory -Filter '.raw'` before claiming anything is missing |
| Hand-maintained page counts | Store the command, not the number |
| Phrase-match "stale claim" scans | Read context — a correction *quotes* the claim it strikes |
| Reporting counts after the vault changed | Re-measure. Another writer may be active |
| Padding to hit N | Report the shortfall with evidence instead |

---

## 5. CLOSE

1. `hot.md` — full overwrite, ≤500 words, known-issues first
2. `STATE.md` via `state-architect`, then `python .claude\skills\state-architect\scripts\lint_state.py STATE.md` → must print `STATE LINT PASS`
3. `memory_save` to agentmemory, project `good-ai-vault-03`
4. Carry packet via `context-transference` → `memory\MMDDYY-MODELID-FUNCTION-Rn-keyword.md`
5. Re-run the verifier and paste the table. **Numbers or it did not happen.**
