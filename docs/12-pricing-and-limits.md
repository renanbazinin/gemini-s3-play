# 12 — Pricing and limits

Linked example: [`examples/09-long-context.js`](../examples/09-long-context.js).

## The numbers (as of 2026-05)

**`gemini-3.5-flash` on Vertex AI:**

| What             | Price                       |
|------------------|-----------------------------|
| Input tokens     | $1.50  per 1,000,000 tokens |
| Cached input     | $0.15  per 1,000,000 tokens |
| Output tokens    | $9.00  per 1,000,000 tokens |
| Context window   | 1,048,576 input tokens      |
| Max output       | 65,536 tokens               |

Always re-check at
[cloud.google.com/vertex-ai/generative-ai/pricing](https://cloud.google.com/vertex-ai/generative-ai/pricing).
Prices move.

## What "expensive" actually means

A rough mental conversion: **1 token ≈ 4 characters of English**, or
**~0.75 words**.

So:

- A 200-word user question ≈ 270 input tokens ≈ **$0.0004**.
- A 500-word answer ≈ 670 output tokens ≈ **$0.006**.
- Total per typical Q&A ≈ less than a cent.

You can run all nine examples in this playground for well under a dollar
unless you crank the long-context example up.

## What each example actually costs (rough)

| Example | Approx. input | Approx. output | Approx. cost |
|---|---|---|---|
| 01 hello | ~30 tok | ~150 tok | ~$0.0014 |
| 02 stream | ~50 tok | ~250 tok | ~$0.0023 |
| 03 chat (3 turns) | ~300 tok | ~250 tok | ~$0.0027 |
| 04 system-instruction | ~80 tok | ~100 tok | ~$0.0010 |
| 05 multimodal (small PNG) | ~300 tok | ~150 tok | ~$0.0018 |
| 06 structured | ~80 tok | ~250 tok | ~$0.0024 |
| 07 tools (2 calls) | ~200 tok | ~120 tok | ~$0.0014 |
| **08 thinking** | ~120 tok | up to ~4K (mostly thoughts) | **~$0.036** |
| **09 long-context** | ~15K tok | ~100 tok | **~$0.024** |

So thinking + long-context together: still under a nickel.

## Caching: the cheap win you'll want eventually

Repeating the same large prompt prefix? Use **context caching**.
Inputs that hit the cache are billed at **$0.15/M instead of $1.50/M**
— a 10× discount. We don't demo it in this playground because it's
mostly a production-scale optimization, but for any RAG-style app
where the system prompt + reference docs are reused, it's the first
optimization to reach for.

## Context window math

The window is **1,048,576 input tokens** — close to a full Project
Gutenberg novel of ~750K words.

The long-context example loads `examples/assets/long-doc.txt`
(an excerpt from *The Adventures of Tom Sawyer* — public domain,
about 60K characters / ~15K tokens) and asks a question about it. The
model has to read the whole document to answer well.

You can replace `long-doc.txt` with anything you want and the example
keeps working — try a long contract, an API spec, your repo's full
README chain.

## Hard limits worth knowing

| Limit                            | Value                       |
|----------------------------------|-----------------------------|
| Context window                   | 1,048,576 tokens (input)    |
| Max output tokens                | 65,536                      |
| Image size (inline)              | ~20 MB                      |
| Video tokens per second @1FPS    | ~263                        |
| Per-project requests/minute      | Quota-dependent (see [Vertex quotas](https://cloud.google.com/vertex-ai/generative-ai/docs/quotas)) |

## Watching your spend

The easiest path is the GCP billing console, which has a per-API
breakdown. For a learning playground that's overkill — just keep an
eye on your monthly billing summary. If you accidentally loop the
long-context example a few thousand times in a script, that's the
class of bug that costs noticeable money. Add `maxOutputTokens` caps
in `config` if you ever wire up a loop.

That's the end of the guided tour. The [README](../README.md) has the
example/doc map if you want to re-read any of them out of order.
