# 04 — The Gemini family

A quick map so "which model do I pick?" has an obvious answer.

## The lineage

```
Generation │ Pro                  │ Flash                       │ Flash-Lite           │ Status (May 2026)
───────────┼──────────────────────┼─────────────────────────────┼──────────────────────┼─────────────────────
1.0        │ gemini-1.0-pro       │ —                           │ —                    │ Retired
1.5        │ gemini-1.5-pro       │ gemini-1.5-flash            │ —                    │ Restricted (no new projects)
2.0        │ —                    │ gemini-2.0-flash            │ gemini-2.0-flash-lite│ Deprecated
2.5        │ gemini-2.5-pro       │ gemini-2.5-flash            │ gemini-2.5-flash-lite│ GA, still good
3          │ gemini-3-pro         │ gemini-3-flash-preview      │ —                    │ Preview
3.1        │ gemini-3.1-pro-preview │ gemini-3.1-flash-lite     │ —                    │ Preview / GA mix
3.5        │ (not yet)            │ gemini-3.5-flash  ← we use  │ —                    │ GA on Vertex AI (2026-05-19)
```

There are also **specialized models** outside the main lineage:

- `nano-banana-2` — image generation/editing
- `veo-3.1` — video generation
- `lyria-3-pro` — music generation
- `gemini-3.1-flash-tts` — text-to-speech
- `gemini-3.1-flash-live` — real-time voice dialogue
- `antigravity-agent` — autonomous task agent in a sandbox

This playground targets `gemini-3.5-flash` only. The specialized models
have their own SDKs and idioms; mixing them in here would muddle the
"learn Gemini 3.5 Flash" goal.

## Why 3.5 Flash is the new default

In the old world, you picked **Flash for cheap+fast** and **Pro for
quality**. 3.5 Flash collapses that decision tree:

- It **beats** the previous-generation **3.1 Pro** on coding and
  agentic benchmarks (Terminal-Bench, MCP Atlas, Finance Agent, etc.).
- It runs **~4× faster** in output tokens/second than comparable
  frontier models.
- It's **~3× more expensive** than 2.5 Flash *but* still cheaper than
  any Pro-tier model.

The headline: 3.5 Flash is the first Flash where you don't trade quality
for latency. You get both.

## When to *not* pick 3.5 Flash

- **Cost-sensitive, high-volume, simple tasks** (classification,
  extraction, short summaries) → use `gemini-2.5-flash-lite` or
  `gemini-3.1-flash-lite`. Massively cheaper, still capable.
- **Image generation** → `nano-banana-2` or `gemini-3-pro-image-preview`.
- **Voice / real-time dialogue** → `gemini-3.1-flash-live`.
- **Text-to-speech** → `gemini-3.1-flash-tts`.
- **Anything explicitly research-grade where you want the smartest
  possible answer regardless of cost** → wait for `gemini-3.5-pro`
  (likely coming), or use `gemini-3.1-pro-preview` today.

## Picking via the playground

`DEFAULT_MODEL` lives in `src/client.js`. Change it there and every
example follows. Try the same prompt against `gemini-2.5-flash` to
*feel* the difference — 3.5 Flash is noticeably better at multi-step
reasoning and code generation.

Next: [05-generation-basics.md](05-generation-basics.md).
