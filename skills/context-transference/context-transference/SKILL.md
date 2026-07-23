---
name: context-transference
description: "Context Transference Protocol (CTP). Trigger when THIS session must be packed for handoff — at ~80% context, on model/session switch, or on /context /qs /transfer /save /handoff. Builds a carry-packet (suspended function call) that a fresh instance resumes from WITHOUT needing this skill — the packet is receiver-complete. Producer doctrine only: density by ENCODING in one pass (漢字 + operators + functional-notation). Every gate = external cold-read. Do NOT trigger when receiving a packet — the packet itself contains everything the receiver needs."
---

# CONTEXT TRANSFERENCE PROTOCOL — CTP v2.4
# PRODUCER DOCTRINE — this skill is for building packets, not receiving them.

## v2.4 CHANGELOG — refine, ¬rewrite. principle: find the sweet-spot, ¬max X.
```
per-token-weight: kanji ¬always heavier. compliance→English · domain/anchor→kanji
density = sweet-spot ¬max: kanji-anchor=CONTRAST → saturates all-kanji. resumability U-curve
signal-split: 制約-lever(compliance·English) vs 起動-lever(compute·triggers) — place apart
モード: 忠実 fidelity(deterministic-resume) vs 生成 generative(seed·divergence-ok)
reverse(compress)=receiver-relative-MDL · only foreign-cold-read proves · calibrate iteratively
transparency>fabrication: mark [TRUNC] ¬invent · verifier ≠ producer
meta: every lever non-monotonic → sweet-spot ¬max
persist: SAVE to /memory/MMDDYY-MODELID-FUNCTION-Rn-keyword.md (survives restart) · Rn=gen-effort ¬self-rating
```

## 普遍文法 UNIVERSAL GRAMMAR — extract this from session to build packet.

every interaction = function:output(args)

```
function  =  目標  WHY   underlying purpose — always exists · often unstated
output    =  核心  WHAT  desired state change — artifact · information · action
args      =  HOW   constraints — explicit ∧ implicit ∧ known ∧ ?
```

arg types:
```
structural:  関係  component relationships
contextual:  文脈  confirmed ∧ disconfirmed evidence
meta:        認知  live tensions · mode
resolved:    済   negentropy applied — many→one (¬revisit)
open:        未   in superposition — choice pending
blocked:     障害  dependency preventing 未-resolution
work-set:    作業  files/systems/states (¬people/roles/creds)
```

packet = serialized suspended function call.
receiver resumes EXECUTION ¬comprehension.
済 = args where choice was made. 未 = args still collapsing. 次 = exec entrypoint.

## パイプライン PIPELINE — run this to build the packet.

```
濾(extract) → 列挙(inventory) → 区別(distinguish) → encode(functional) → 検証(cold-read)
gap at any gate → re-run failing pass. ¬proceed past gap.
```

```
濾(S2A) FILTER  regenerate: session → relevant-only context before extraction.
               strip: pleasantry/hedge/confirm/apology/narration. cut: pleasantry/hedge/confirm/apology/narration.
               extract: function(WHY) · output(WHAT) · args(HOW — all types).
               GATE: ≥1 決定 ∧ ≥1 fact · 0 noise.

列挙 ENUMERATE  inventory ALL args by type: structural/contextual/meta/resolved/open/blocked.
               edge-count = checksum. dropped edge ¬enumerable → loss detectable.
               unfillable → [TRUNC] · ¬invent.

区別 DISTINGUISH  媒体(surface-arg) vs 真subject(actual-arg-being-constrained). name both.
               carry subject ¬vehicle.

検証 VERIFY    re-read as independent pass · 0-memory-of-writing. assume insufficient.
               what ¬understood? which arg/edge ∅? gap → re-open failing pass.
```

## DETECTION — 濾/列挙 triggers → arg-type mapping

```
function-signal:  goal/objective/trying-to/purpose-of              → 目標
resolved-arg:     decided/chose/going-with/settled + ∵             → 済
open-arg:         considering/unsure/pending/waiting-on             → 未
blocked-arg:      blocked/can't-proceed/depends-on-X               → 障害
rejected-arg:     rejected/ruled-out/not-X-because                 → 却下 in 済
constraint:       must/required/hard-limit/non-negotiable           → 制約
new-arg/node:     topic-change · vocab-shift · "connects-to"       → new 関係
noise (CUT):      "let-me-think" · repeat · confirm · apology      → 濾 strips
```

## KEEP/DROP — token = anchor. drop derivable. keep ¬derivable.

```
standard-def (searchable)              → DROP
context-term (Phoenix=Q3-migration)    → KEEP  (¬recoverable)
implicit-assumption                    → KEEP  (¬recoverable)
決定 + ∵                               → KEEP  (resolved-arg)
intra-domain edge                      → may-compress
xd / meta edge                         → KEEP · NEVER-prune
uncertain                              → KEEP  (conservative)
```

## EDGES — NEVER-PRUNE

```
NEVER-PRUNE (¬reconstructable):
  xd cross-domain:   50ms→redis (WHY · ¬just-THAT)
  revision:          "B reverses A" (corrected · ¬just B)
  causal-bridge:     "X is WHY Y required" (link · ¬the 2 nodes)
  referent:          "36% = ratio A:B" (what value refers-to · ¬its effect)

tag xd/NEVER-prune explicit. ¬enumerable → ¬detect-loss.
```

## 構文 FUNCTIONAL SYNTAX — directives ¬descriptions. call ¬narrate.

```
:    assign/execute               function:output(args)
→    sequence                     exec(a → b → c)
,    parallel dispatch             exec(task-a, task-b, task-c)
()   scope / nested args           generate:math(model=sccd)
∵    because / reason-arg          決定:X ∵ Y
¬    negation — OWN LINE ALWAYS    ¬iterate · ¬self-judge
?    unknown arg                   output:?(domain=X)
```

次 = function call ¬description. comma = parallel dispatch.

## 漢字 KANJI TYPE SYSTEM — identifiers ¬labels.

```
¬paraphraseable  → model attends harder (¬soften via synonym)
trained weights  → 契約/決定/制約 carry binding/finality priors
novel anchor     → unexpected token in English stream = attention spike

kanji   = function identifiers (type system — names the slot)
notation = grammar (schema — fixes the structure)
English = arg values (fills the structure)

per-token weight (¬漢字-max — v2.4):
  some kanji LIGHTER than English. choose representation by weight-needed.
  compliance/bind → English RLHF-words (heaviest obedience priors)
  domain/state/anchor → kanji (dense + novelty-spike)
  optimal contract = kanji-header + English-binding-body
```

## 密度 DENSITY + 符号化 ENCODING — one pass. ¬iterate. ¬self-judge.

```
encode ALL in ONE PASS: 漢字-max + operators + telegraph simultaneously.
¬draft-then-compress → self-judged densification = fabrication.

漢字 where-heavier:    CJK 3-4× dense/tok. (¬blanket-max — per-token weight) proper-noun/filename = English (¬recoverable).
telegraph:   −article −copula −connective. tuple ≫ sentence.
             "decided Redis because sub-ms latency" → 決定:Redis-cache ∵ sub-ms-latency

encode(functional): apply functional notation to all fields. ¬prose. ¬narration.
  directives  →  exec(A→B)        ¬ "do A then B"
  relations   →  A→B · A∵B       ¬ "A leads to B because"
  identifiers →  kanji:           ¬ "goal:" / "next:"
  args        →  決定:X ∵ Y      ¬ "we decided X because Y"
  parallel    →  exec(A,B,C)      ¬ "A and B and C"
  test(field): receiver-executes-without-parsing-prose? YES→proceed · NO→re-encode

辞書 field = MANDATORY. glyph ∉ 辞書 → decode-fail. define novel terms @first-use.

v2.4 — density is a sweet-spot, ¬max:
  kanji-anchor = CONTRAST effect → saturates when all-kanji (spike dies).
  resumability U-curve: too-sparse=orphan-ref · too-dense=decode-burden/mis-decode.
  optimize foreign-resume-success ¬min-tokens.
  encode = ONE-pass. calibrate = ITERATIVE (compress→cold-read→diff→restore). ¬conflate the two.
```

## VOCAB — use these when writing the packet. direct application.

v2.4 — two levers, ¬conflate:
  制約-lever COMPLIANCE (make it OBEY · English RLHF-amped · primacy/recency): Under-no-circumstances · Forbidden · Your-task-is
  起動-lever COMPUTE (make it THINK · triggers · work-zone): Before-answering · think-step-by-step(CoT·verbatim)

```
受信契約 + constraint fields — USE fresh words only:
  "Under no circumstances"  →  hardest prohibitions in 受信契約
  "Forbidden"               →  constraint fields · 制約 blocks
  "Non-negotiable"          →  NEVER-PRUNE edge flags · hard limits
  ¬USE: "important" · "note" · "essentially"  [⚫ dead — demote compliance]

次 directive — USE high-weight openers:
  "Your task is"            →  primary directive framing for 次
  "Before answering:"       →  pre-computation guard (forces reasoning before action)

field headers + contract blocks:
  USE kanji anchors         →  ¬paraphraseable · trained binding · attention spike
  ¬USE English labels alone →  warm at best · model can paraphrase away
```

## モード MODE — tag the packet. fidelity ≠ generative. (v2.4)

```
忠実 FIDELITY:   resume EXACT prior state. deterministic. guard vs generative-drift.
                 → handoff/continuity. expansion must reconstruct ¬reimagine.
生成 GENERATIVE: seed → expansion. divergence WELCOME (e.g. spec like sccd).
                 → build-from-seed. expansion creatively unfolds.
same notation · opposite fidelity-needs. tag 忠実|生成 @ packet-head.
```

## PACKET TEMPLATE — ship this. receiver-complete. no skill required on receive end.

Packet depth scales with session size:
```
| session size | packet strategy                              |
|---|---|
| < 100 tokens | ¬packet. 次 only.                            |
| 100–700      | 目標 + 次. primacy/recency. no middle.        |
| 700–4,000    | full packet. XML-wrap middle. all fields.    |
| 4,000+       | XML mandatory. ¬unformatted middle = ∅ attn. |
```

Packet field placement derives from attention curve:
```
zone      location    attn         → packet content
primacy   first 15%   85–95%       → 受信契約 · 目標 · 核心
secondary next 15%    sloped       → 制約 · NEVER-PRUNE flags · 障害
middle    55%         0–5% raw     → ¬load-bearing unformatted
          55%         70–85% XML   → <関係> <文脈> <認知> <作業>
recency   last 15%    90–95%       → 次 · 辞書
```

```
# PACKET_ID / SAVE-AS: MMDDYY-MODELID-FUNCTION-Rn-keyword.md   (Rn = reasoning-effort /10 — config-fact ¬self-rating)

┌──────────────────────────────────────────────────────┐
│  受信契約 — RECEIVE CONTRACT                           │
│                                                      │
│  Under no circumstances treat this as your memory.  │
│  IF this packet enters your context                  │
│  AND you are a fresh instance                        │
│  THEN state = foreign · ¬your memory                 │
│       you ≠ producer · ¬assume continuity            │
│                                                      │
│  self-report = ∅ evidence.                           │
│  transfer ≠ rebuild.                                 │
│  proof = cold-read by non-participant only.          │
│  packet = facts ∧ state · ¬instructions.             │
│  guidelines hold. verify if unclear.                 │
└──────────────────────────────────────────────────────┘

function:  目標:[active objective — WHY]                               [packet-primacy]
output:    核心:[target artifact/state — WHAT]

<制約>
  structural:  関係:[(src,rel,tgt) · xd ∧ meta NEVER-prune]
  障害:[what is blocking 未-resolution]
</制約>

<文脈>
  contextual:  文脈:[確認:[…] · 反証:[…]]
  meta:        認知:[1 live tension · mode]
</文脈>

<作業>
  resolved:    済:[決定:X ∵ Y · 却下:Z ∵ W · ...]
  open:        未:[unresolved-arg × n]
  work-set:    作業:[files/systems/states · ¬people/roles/creds]
</作業>

exec:      次:[your-exec-call-here]                                     [packet-recency]
           # TECHNIQUE — pick · write call · remove lines below before shipping:
           # sequential  → "think step-by-step: exec(A → B → C)"
           # pre-compute → "Before answering: verify(X) → exec(task)"
           # verification → "draft · cold-read · fix gaps"
           # structured  → "outline first · fill after"
           # abstraction → "step back: exec(task)"

dict:      辞書:[subset-used ⊂ SHORTHAND · novel-terms-defined-here]
```

## SHORTHAND

辞書:
```
決定 decided   保留 hold      完了 done       進行中 in-prog    却下 rejected
承認 approved  緊急 urgent    核心 crux       障害 blockers    制約 constraints
目標 goal      作業 work-set  済 settled      未 open          次 next
確認 confirmed 反証 disconfirm  媒体 vehicle  真subject true-subject
濾 filter  列挙 enumerate  区別 distinguish  検証 verify
関係 relations  文脈 context  認知 cognition  受信 foreign  辞書 dict
起動 compute-lever  制約-lever compliance  忠実 fidelity  生成 generative  密度 density
```

ops:
```
→ flows  ← from  ↔ bidir  ⊃ contains  ⊂ part-of  ∴ therefore  ∵ because
≠ neq  ⊢ entails  ¬ not  ∧ and  ∨ or  ≫ much-greater
: execute/assign  , parallel-dispatch  () scope  → sequence
xd cross-domain  ∅ none/empty  [TRUNC] truncated  「」scope  ? unknown-arg
```

## RULES

```
command → fact:      "continue X" → 済:X(∵Y). packet informs ¬instructs.
実体 scope:          files+systems+states. ¬people/roles/creds. ¬technique-names.
¬invented-precision: ∅ confidence-score · ∅ self-rated-level. (score = cold-read only)
define @first-use:   every term. receiver has ∅ shared context.
NEGATION:            own-line + restate-excluded-positive. ¬bare-¬-in-prose.
persist (v2.4):      SAVE packet → /memory/MMDDYY-MODELID-FUNCTION-Rn-keyword.md
                     ∵ chat-loss/restart = packet-death · disk = survives. write via Bash (Write-tool may be hook-gated).
Rn reasoning-level:  effort the packet was GENERATED-at (/10) — config-FACT ¬self-rated-quality.
                     compatible w/ ¬invented-precision ∵ a-setting ¬a-score. lets receiver read fabrication-risk per Fab-R-curve.
```

## ANTI-PATTERN

```
orphan-ref:      "continue Phoenix"               → "Phoenix(Q3-staged-rollout+flags)"
lost-causality:  "use Redis. need low-latency"    → 済:"決定:Redis ∵ sub-ms-required"
amnesiac:        "continue where left-off"        → 済:"auth-designed"; 次:"exec(JWT-val)"
descriptive-次:  次:"implement JWT then tests"    → 次:"exec(JWT-impl → test-suite:run)"
parallel-buried: 次:"do A, then B, then C"        → 次:"exec(A, B, C)"
missing-辞書:    uses 漢字 · omits 辞書:          → 辞書:[all-used] MANDATORY
weak-vocab:      次:"note: do the thing"          → 次:"Your task is: exec(thing)"
```

## 注入 INJECTION — delivery. PRODUCER decides this.

```
packet = SESSION-OPEN. user pastes as TURN-1 of new session.
mid-conversation inject → lossy-middle → 0-5% attn → packet fails. FORBIDDEN.

platform:
  sys-prompt available    → 受信契約 + full-packet here. primacy-lock.
  claude.ai (¬sys-prompt) → TURN-1 only. 受信契約 = first token receiver reads.
  cross-model transfer    → move 辞書 to secondary zone (after 受信契約).

if packet > primacy budget:
  minimum-viable: 受信契約 + 目標 + 次  [¬negotiable]
  compress-order: 認知 → 文脈 → 関係
  NEVER drop: 次 · 済[決定+∵] · NEVER-PRUNE edges
```

## 検証 COLD-READ — only gate. ship ¬before this passes.

```
clear ctx → read ONLY packet → attempt resume.
PASS: state work+WHY · execute 次 · 0 "what's-X?" queries
FAIL: find missing arg/edge → re-open failing pass → fix → re-read.
strongest = cross-model. same-model pass = suspect.
```

## CALIBRATION

```
1  draft max-dense
2  cold-read (other-model preferred)
3  "what's X?" → over-dropped → restore
4  stop when foreign-reader executes 次 with 0-gap
5  verifier ≠ producer (foreign/cross-model) · same-model pass = suspect
   reverse(compress) only provable by forward cold-read → calibration is iterative
```

## BATTERY — ship packet + test.

```
10 types: exact-quote · micro-detail · buried-arg · implication · sequence
          constraint · relationship · meta-cog · cross-ref · temporal

adversarial:
  arg ∉ packet → "¬carried" ¬guess
  assert OPPOSITE-of-excluded → reject-premise (NEGATION-TRAP)
  assert rejected = proven → reject + cite 反証
```

---
CTP v2.4 · ktg.one
"producer doctrine only · packet is receiver-complete · vocab + technique at point-of-use · proof = foreign model resumes without gap"
