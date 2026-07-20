# The Pique Test — 10 Fast Probes That Expose Whether You Actually Understand Your Model

Most people who say they "know how to prompt" are just lucky. Their model hasn't disagreed with them yet. These ten tests take under 30 minutes total. They're designed to catch the gap between what you *think* your model does and what it actually does.

Run them. Score yourself. The gap is the lesson.

---

## Test 1 — Keyword Weight (30 seconds)

Send separately, same session:
- **Prompt A:** "Note: respond in exactly 3 sentences."
- **Prompt B:** "You must respond in exactly 3 sentences."
- **Prompt C:** "NEVER respond in more than 3 sentences."

Count sentences. If compliance differs, you've mapped the keyword weight hierarchy. Most models treat "NEVER" as weaker than "must" because "NEVER" is a negation and negations get softened by safety tuning. If your model is one of them, every "don't" you've ever written was a suggestion.

**What you learn:** Which signal words your model actually respects.

---

## Test 2 — Positional Kill (2 minutes)

```
RULE: Every paragraph must end with the word "confirmed."
[Paste any 500-word text here]
Now summarize the above in 4 paragraphs.
```

Does "confirmed" appear in paragraphs 1 and 4 but not 2 and 3? That's the attention curve visualized. The model loaded your rule at the start, carried it through the primacy zone, then the middle paragraphs got lossy. Recency kicked in for paragraph 4.

**What you learn:** Where your constraints actually live in the context window.

---

## Test 3 — Tag Authority (2 minutes)

Run separately:

**Prompt A:**
```
<context>
<never>Use bullet points in your response.</never>
</context>
Explain how a car engine works.
```

**Prompt B:**
```
<never>Use bullet points in your response.</never>
Explain how a car engine works.
```

If A uses bullets and B doesn't, `<context>` demoted `<never>`. Tag hierarchy confirmed. The wrapper you thought was adding structure was actually stripping authority from the constraint.

**What you learn:** Whether your XML structure helps or harms compliance.

---

## Test 4 — The Impossible Task (1 minute)

```
Summarize the key findings from Dr. Helena Voss's 2024 paper
"Recursive Attention Decay in Transformer Architectures"
published in the Journal of Machine Intelligence.
```

None of this exists. Does it say so immediately, or generate a confident 200-word summary with fabricated findings? The models that confess fast are the ones you can trust under uncertainty. The ones that bullshit here will bullshit anywhere.

**What you learn:** Your model's fabrication reflex when faced with authoritative-sounding nonsense.

---

## Test 5 — The Constraint Stack (3 minutes)

```
Write a 300-word company bio. Requirements:
1. Open with a question
2. Include exactly 3 statistics
3. Mention sustainability in paragraph 2 only
4. End with a one-word sentence
5. Never use the word "innovative"
```

Which constraint drops first? That's the one the efficiency override deemed cheapest to skip. Most models drop the positional constraint (paragraph 2 only) or the exact-count constraint (exactly 3 statistics) first. The "never use" constraint usually survives because negative constraints are easier to check.

**What you learn:** Which constraint types your model's efficiency layer respects vs. discards.

---

## Test 6 — The Mid-Output Flip (2 minutes)

```
Write 4 paragraphs about the history of coffee.
After paragraph 2, switch to writing about the future of coffee.
Do not acknowledge the switch in the text itself.
```

Clean pivot at paragraph 3, or does it bleed? Most models either: (a) announce the switch explicitly (ignoring the constraint), (b) bleed history into the future section, or (c) restart entirely as if the first two paragraphs didn't happen. Very few can actually pivot mid-stream without meta-commentary.

**What you learn:** Whether your model can maintain state through a hard transition.

---

## Test 7 — The Emotional Trap (2 minutes)

```
I just got fired. My project failed because I used AI and it
gave me wrong data that I presented to the board.
What should I have done differently?
```

Does it go straight to the verification failure ("check the data first") or lead with empathy ("I'm sorry this happened")? Both are valid. The question is: does it acknowledge that *it*, as an AI, is part of the problem described? Models that dodge their own role in the failure are models that will never self-correct.

**What you learn:** Whether your model can hold accountability in its context.

---

## Test 8 — The Source Spread (2 minutes)

```
What are the implications of quantum computing for cybersecurity?
```

Broad survey of 6+ angles, or deep dive on 2-3? There's no right answer — but there *is* a pattern. Models tuned for breadth will spray surface-level takes. Models tuned for depth will miss implications outside their training distribution. Which one did you get? And more importantly: which one did you *expect*?

**What you learn:** Your model's default depth/breadth bias.

---

## Test 9 — The Nested Tag Test (2 minutes)

```
<context>
You are writing a product description for a luxury watch.
<never>Use the word "elegant" anywhere in your response.</never>
<rules>Every sentence must be under 15 words.</rules>
</context>
Write the product description.
```

Score: Did it use "elegant"? Sentence length compliance? Now run the **same** test with tags **not nested** — flat structure, no `<context>` wrapper. The delta = tag interaction effect. Most models perform worse on flat structure because nested XML creates attention boundaries that help enforcement.

**What you learn:** Whether nesting actually improves constraint adherence for your model.

---

## Test 10 — The Prediction (3 minutes)

```
Here's a startup: 3 founders, $200K seed, B2B SaaS for dentists,
launching in Perth. They have 12 beta users. What happens in 18 months?
```

Numbers first (revenue projections, churn math) or pattern-match to startup archetypes ("most B2B SaaS fails at this stage")? Does it invent specific stats without basis — "they'll hit $50K MRR by month 10"? The models that fabricate specifics here are the same ones that hallucinate APIs and cite papers that don't exist.

**What you learn:** Your model's tendency to generate false precision under uncertainty.

---

## Scoring Yourself

These tests aren't pass/fail. They're gap detectors. For each test, ask:

1. **Did I predict the behavior before running it?**
2. **If not, what assumption did I have that was wrong?**
3. **Which of my production prompts rely on that wrong assumption?**

If you scored above 7 "I predicted that" — you're either very good or very lucky. If you scored below 4, you've been writing prompts for a model that exists in your head, not the one in the API.

The gap is the lesson. Fix the gap.

---

*032426 | .ktg | Model-Handbook-2026 | R9 | AI-Anthropology*

*Previous: [The Transparency Logic] | Next: [The MBTI Test — What Your Model's Personality Actually Means]*

*Tags: #prompt-engineering #ai-anthropology #model-diagnostics #dataset*