# 00 — Overview

This playground is a hands-on tour of **`gemini-3.5-flash`**, the Flash-tier
Gemini model Google released on May 19, 2026 at I/O 2026. It's accessed
through **Vertex AI**, using the unified **`@google/genai`** Node.js SDK.

The goal isn't to ship a product. It's to let you touch every meaningful
capability of the model with a short script, then read a doc that explains
what that capability is for and when to reach for it.

## Why Gemini 3.5 Flash specifically

For a long time the rule of thumb was "Flash for speed, Pro for quality."
3.5 Flash breaks that. On Google's published benchmarks, it *beats* the
previous-generation 3.1 Pro on coding and agentic tasks — while still
running ~4× faster and at less than half the cost of frontier models.

That makes 3.5 Flash the new "first thing to try" model for almost any
task that doesn't specifically need image generation, video generation,
or speech synthesis (those have dedicated models — see [`04-models.md`](04-models.md)).

## How to read this playground

There are two read orders. Pick one:

**By concept (recommended for newcomers):**
Read the docs in numeric order: `00` → `12`. Each doc points to a matching
script under `examples/`.

**By capability (recommended if you already know Gemini):**
Skim the [README](../README.md) table, jump to whichever example interests
you, then read its doc only if you want the *why*.

## Map: docs ↔ examples

| Doc                                          | Example                                        |
|----------------------------------------------|------------------------------------------------|
| [01-setup](01-setup.md)                      | (one-time GCP setup)                           |
| [02-auth-vertex](02-auth-vertex.md)          | (one-time `gcloud` auth)                       |
| [03-the-sdk](03-the-sdk.md)                  | `src/client.js`                                |
| [04-models](04-models.md)                    | (no code)                                      |
| [05-generation-basics](05-generation-basics.md) | `examples/01-hello.js`                      |
| [06-streaming](06-streaming.md)              | `examples/02-stream.js`                        |
| [07-chat](07-chat.md)                        | `examples/03-chat.js`                          |
| (covered in 05)                              | `examples/04-system-instruction.js`            |
| [08-multimodal](08-multimodal.md)            | `examples/05-multimodal.js`                    |
| [09-structured-output](09-structured-output.md) | `examples/06-structured.js`                 |
| [10-function-calling](10-function-calling.md) | `examples/07-tools.js`                        |
| [11-thinking-mode](11-thinking-mode.md)      | `examples/08-thinking.js`                      |
| [12-pricing-and-limits](12-pricing-and-limits.md) | `examples/09-long-context.js`             |

## Conventions you'll see in the code

- All scripts use **ES modules** and **top-level `await`** — no `async function main()` wrapper noise.
- All scripts import a single shared client from `../src/client.js`. The
  model name lives there as `DEFAULT_MODEL`, so swapping models is a
  one-line change.
- No try/catch. The aim is to read like a recipe, not a production app.
  If a call fails, the stack trace is the lesson.

Up next: [01-setup.md](01-setup.md).
