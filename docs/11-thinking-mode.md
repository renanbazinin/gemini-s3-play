# 11 — Thinking / reasoning mode

Linked example: [`examples/08-thinking.js`](../examples/08-thinking.js).

## What "thinking" means here

When you give Gemini a hard problem (multi-step math, multi-hop
reasoning, planning), it can do better by spending some output budget
on **internal reasoning** before producing the final answer. That
internal reasoning isn't shown by default — but with a flag you can
ask for a **summary** of it.

On 3.5 Flash, thinking is the mechanism behind the gap to 3.1 Pro on
agentic and coding benchmarks: same model weights, but more tokens
spent thinking.

## Turning it on

```javascript
config: {
  thinkingConfig: {
    includeThoughts: true,
    thinkingBudget:  4096,   // max tokens the model may spend thinking
  },
}
```

Two fields:

- **`includeThoughts`** — when `true`, the model is allowed to *emit*
  the thought summary as part of the response (alongside the final
  answer). When `false` (default), thinking still happens but is hidden.
- **`thinkingBudget`** — an upper bound on how many tokens the model
  may spend thinking. The model may use less. Set this based on how
  hard the problem is:
  - simple Q&A: 0 (disables thinking)
  - normal reasoning: 1024–4096
  - hard multi-step problems: 8192–24576

`thinkingBudget: 0` is a useful escape hatch when you want maximum
speed and don't need reasoning.

## What you get back

In the response, thinking content appears as `parts` with `thought: true`:

```javascript
const parts = response.candidates[0].content.parts;
const thoughts = parts.filter(p =>  p.thought && p.text).map(p => p.text);
const answers  = parts.filter(p => !p.thought && p.text).map(p => p.text);
```

`response.text` only includes the **non-thought** parts — i.e. the
final answer. So you can always print `response.text` for the answer
and dig into `parts` separately for the reasoning.

The example splits them visually:

```
--- Thought summary ---
Let me set up variables. Let B = weight of box B...
[...]

--- Final answer ---
Box A weighs 10 kg, Box B weighs 5 kg, Box C weighs 13 kg.
```

## Reading the usage metadata

Thinking tokens **are billed as output tokens.** You can see the split:

```
usageMetadata
├── promptTokenCount
├── thoughtsTokenCount       ← thinking tokens (subset of output)
├── candidatesTokenCount     ← visible-answer tokens
└── totalTokenCount
```

For a problem where the model thinks for 1,500 tokens and answers with
80, your `candidatesTokenCount` is ~1,580, of which 1,500 is thoughts.
You pay the same per-token rate either way.

## When to use it

| Task                                  | Thinking? | Budget hint |
|---------------------------------------|-----------|-------------|
| Short factual Q&A                     | Off (0)   | —           |
| Summarization                         | Off / low | 0–512       |
| Code generation, single function      | Medium    | 2K–4K       |
| Multi-step math / logic               | High      | 4K–16K      |
| Agentic planning over many steps      | High      | 8K–24K      |
| Anything where you stream tokens to a user | Often off | low budget |

Thinking adds latency *and* cost. If you don't need it, don't use it —
the model is fast and capable without it for most prompts.

## A subtle thing about budget vs. cost

`thinkingBudget` is a **ceiling**, not a target. If the model finishes
thinking in 200 tokens with a 4096-token budget, you only pay for 200.
So setting a generous budget on hard problems is usually free until
the problem actually needs it.

Next: [12-pricing-and-limits.md](12-pricing-and-limits.md).
