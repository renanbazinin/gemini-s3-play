# Gemini 3.5 Flash Playground (Vertex AI, Node.js)

A hands-on Node.js sandbox for Google's `gemini-3.5-flash` model on Vertex AI,
released at Google I/O 2026. Each example script demonstrates one capability;
each doc explains the concept behind it.

If you've never touched Gemini before, start with [`docs/00-overview.md`](docs/00-overview.md).

## What's inside

```
src/client.js               One shared GoogleGenAI client + DEFAULT_MODEL
examples/01..09-*.js        Nine runnable, one-screen capability demos
examples/assets/            Sample image and long document used by examples
docs/00..12-*.md            Explanations — what & when, not transcribed code
.env.example                Template for your local config
```

## Quickstart

1. Install [Node.js 20+](https://nodejs.org/) and the [`gcloud` CLI](https://cloud.google.com/sdk/docs/install).
2. Create or pick a Google Cloud project. Enable billing and the Vertex AI API
   — full walkthrough in [`docs/01-setup.md`](docs/01-setup.md).
3. Grant yourself the `roles/aiplatform.user` role on the project.
4. Authenticate locally:
   ```bash
   gcloud auth application-default login
   ```
5. Clone this repo and `cd` into it.
6. `cp .env.example .env` and set `GOOGLE_CLOUD_PROJECT` to your project ID.
7. `npm install`.
8. Run your first example:
   ```bash
   node examples/01-hello.js
   ```
9. Step through the rest in order — `02-stream.js`, `03-chat.js`, …
10. Read the matching doc under [`docs/`](docs/) for each example.

## The nine examples

| # | Script                          | What it shows                                  |
|---|---------------------------------|------------------------------------------------|
| 1 | `01-hello.js`                   | One-shot text generation                       |
| 2 | `02-stream.js`                  | Token-by-token streaming                       |
| 3 | `03-chat.js`                    | Multi-turn chat with history                   |
| 4 | `04-system-instruction.js`      | Steering the model with a system prompt        |
| 5 | `05-multimodal.js`              | Asking questions about an image                |
| 6 | `06-structured.js`              | Forcing JSON output that matches a schema      |
| 7 | `07-tools.js`                   | Function / tool calling round-trip             |
| 8 | `08-thinking.js`                | Reasoning mode + thought summaries             |
| 9 | `09-long-context.js`            | Reading a big document with the 1M-token window|

## Useful links

- Overview & concepts: [`docs/00-overview.md`](docs/00-overview.md)
- Vertex AI auth deep-dive: [`docs/02-auth-vertex.md`](docs/02-auth-vertex.md)
- Why `@google/genai`: [`docs/03-the-sdk.md`](docs/03-the-sdk.md)
- Gemini family map: [`docs/04-models.md`](docs/04-models.md)
- Pricing & limits: [`docs/12-pricing-and-limits.md`](docs/12-pricing-and-limits.md)

## Heads-up

- This is a learning playground — no tests, no CI, no production hardening.
- Each example call costs real money. The long-context and thinking-mode
  examples are the priciest; see [`docs/12-pricing-and-limits.md`](docs/12-pricing-and-limits.md).
- The Vertex AI brand is being retired in favor of "Google Agent Platform",
  but the SDK and endpoints still use `vertex-ai`. See [`docs/03-the-sdk.md`](docs/03-the-sdk.md).
