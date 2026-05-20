## Why

Gemini 3.5 Flash shipped on May 19, 2026 at Google I/O 2026 — a Flash-tier model that outperforms the previous-generation 3.1 Pro on coding and agentic benchmarks while running ~4x faster. The repo `geminiPlayground` is empty, and we want a hands-on Node.js sandbox that lets us exercise every major capability of the model through Vertex AI, backed by clear documentation we can refer to later.

## What Changes

- Add a Node.js (ESM, Node 20+) playground project at the repo root.
- Use the unified `@google/genai` SDK in Vertex AI mode (not the legacy `@google-cloud/vertexai` package).
- Provide a single shared client module and a numbered set of self-contained example scripts, each demonstrating one capability of `gemini-3.5-flash`.
- Cover these capabilities through examples: basic generation, streaming, multi-turn chat, system instructions, multimodal (image input), structured JSON output, function/tool calling, thinking/reasoning mode, and long-context (1M tokens).
- Provide a `/docs` folder with one Markdown file per concept (overview, setup, Vertex auth, SDK choice, model family, and one per capability), written so a reader new to Gemini can follow the playground end-to-end.
- Add `.env.example`, `package.json`, and `README.md` with a quickstart.
- No tests, no CI, no UI — this is a learning playground, not a product.

## Capabilities

### New Capabilities

- `gemini-playground`: A Node.js sandbox project that demonstrates `gemini-3.5-flash` through Vertex AI via runnable example scripts and topic-organized Markdown documentation.

### Modified Capabilities

_None — this is a greenfield project; no existing specs to modify._

## Impact

- **New files**: `package.json`, `README.md`, `.env.example`, `src/client.js`, nine scripts under `examples/`, thirteen Markdown files under `docs/`.
- **Dependencies added**: `@google/genai` (runtime), `dotenv` (runtime). No dev dependencies — no test framework, no linter, no TypeScript.
- **External requirements**: A Google Cloud project with the Vertex AI API enabled, billing enabled, and `roles/aiplatform.user` granted to the running principal. Local `gcloud` CLI for Application Default Credentials.
- **Runtime requirements**: Node.js 20 or newer (native `fetch`, top-level await, stable ESM).
- **Region note**: `gemini-3.5-flash` is GA across global and regional endpoints on Vertex AI; the playground defaults to `global` to avoid region-availability friction.
- **Not affected**: Nothing — the repo is otherwise empty.
