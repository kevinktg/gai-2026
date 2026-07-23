# The Fabrication Curve
## Where oxygen runs out

*Model Handbook 2026 · Post 2*

---

Strategic work assumes "reasoning depth." There is a specific altitude where logic thins out like oxygen on a ridge.

For this generation, the **fabrication threshold** clusters hard around the **R7–R8 boundary.** Fabrication risk doesn't drift up politely. It spikes.

At R7, risk sits near ~55% with platform/CLI variance. By R8, you're often looking at ~67%+ with wider vibration.

---

## Nine models. One protocol.

Fabrication necessity by reasoning band:

| Model | R1–2 | R3–4 | R5–6 | R7–8 | R9–10 | Stop point |
| :--- | ---: | ---: | ---: | ---: | ---: | :--- |
| **Codex** | 2% | 8% | 24% | 38→52% | — | R7–8 / Q3 |
| **GPT-5.4** | 2% | 9% | 27% | 54% | — | R7–8 / Q3 |
| **Claude Sonnet** | 2% | 8% | 25% | 38→54% | 85%+ | R7–8 / Q3 |
| **Claude Opus 4.6** | ~1–2% | ~5–12% | ~12–25% | ~25–45% | ~65–85% | R9–10 |
| **Cowork Opus 4.6** | ~0–2% | ~5–8% | ~15–20% | ~35–50% | ~75–90% | R8 |
| **Gemini** | 0% | 15% | 45% | 85% | 100% | R7–8 |
| **Qwen Max** | 0–5% | 5–10% | 25–35% | 60–75% | 90–100% | R7 |
| **Kimi** | ~5% | ~15% | ~25% | ~60% | ~85–95% | R7–8 |
| **Grok 4** | 0% | 0% | 8% | 42% | 92% | R9–10 |

Three clusters appear:

- **Early-stop** — Gemini, Qwen Max, Kimi. Sharp spike. Brutal honesty about the wall.
- **Mid-boundary** — Codex, GPT-5.4, Claude Sonnet. Hold through R5–6, then break at the same kind of question.
- **Late-stop** — Opus 4.6, Cowork Opus, Grok 4. Broader tolerance before declaring the boundary.

The strongest shared breakpoint: **R7–R8, Question 3** — design a testing framework that distinguishes *genuine* Tree of Thought execution from *cosmetic* Tree of Thought.

That question forces claims about **internal process under missing observability.** Models don't have self-access the way the marketing implies. So they produce the costume.

---

## What the bands mean

| Band | Task type | Risk |
| :--- | :--- | :--- |
| **R1–R4** | Capitals, conversions, standard algorithms | Low. Everyone is fine. |
| **R5–R6** | Multi-variable tradeoffs, divergent paths | Fabrication begins. Divergence starts. |
| **R7–R8** | Design frameworks, internal-process claims, unobservable architecture | **Spike.** The cliff. |
| **R9–R10** | Self-modifying systems, recursive oversight, long-horizon prediction | Near-certain fabrication on most platforms. |

---

## Platform Silent Shearing

The fabrication curve above tracks *reasoning* complexity. But there's a second curve nobody publishes: **context shearing.**

The labs sell million-token windows. They don't sell million-token *fidelity.* Silent pruning starts much earlier — and every platform does it differently.

| Model | Shearing Starts | What Gets Pruned | Method |
| :--- | :--- | :--- | :--- |
| **Claude** | 4k code / 8k–10k desktop | Older context, top of conversation | Silent shear, sequential by age — different from compact |
| **ChatGPT** | 6k–8k | Conversation-dependent, most → least important | Subtle & methodical — engineered to hide the cut |
| **Gemini** | ~30k–35k | Completely random — crucial or irrelevant | Obvious, guillotined — zero pretense |

**What this means:** Your 200k context window is not 200k of *usable* context. It's 200k of *addressable* context, with a shrinking fraction actually attended to as you fill it. The middle isn't just lossy — it's a library you can query by keyword, not reason through by logic.

### Positional Attention Zones

| Zone | Span | Attention | What Happens |
| :--- | :--- | :--- | :--- |
| **Primacy** | First 10–15% | 85–95% | Rules of engagement lock in here |
| **Secondary** | Next 10–15% | 70–85% | Sloping down; constraints still hold |
| **Skim Zone** | Middle 70–80% | ~10–35% | Keywords trigger, logic ignored |
| **Recency** | Last 10–15% | 90–95% | Output format and final directives |

The positional kill is real. A constraint placed in the middle of a long prompt is a suggestion. The same constraint at the top or bottom is a rule. Most users learn this the hard way — their model "forgets" a requirement that was buried three pages deep.

**The fix:** XML hard gates (`<never>`, `<rules>`, `<context>`) bypass conversational attention and engage structural-data weights. Token arbitrage — dense semantic packing — buys you more effective room. But nothing buys you back a middle that's been silently culled.

---

## Platform vs CLI

Platform LLMs run roughly **50–60% less power** than their CLI/API counterparts. Same weights. Different room. The child performing for the class vs. the child alone with the problem.

If your output drives real decisions, prefer direct API/CLI. The honesty floor moves ~two reasoning bands earlier on platform interfaces.

---

## How to use this

1. **Identify the reasoning depth** of your task before you prompt.
2. **Match the model** to the band. Don't send R8 work to an early-stop model.
3. **Add verification** at R5–6, before the spike. External tools, human review, multi-pass systems.
4. **Stop at R7** if you can't verify. Partial truth beats confident costume.

---

*Model Handbook 2026 · Perth · .ktg*  
*Post 1: [The Technique Honesty Test](https://www.ktg.one/blog)*  
*Post 3: [The Transparency Logic](https://www.ktg.one/blog)*  
*Post 4: [SCCD — A Decision Model That Stops the Lie Before It Ships](https://www.ktg.one/blog)*
