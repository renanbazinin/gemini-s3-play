## Context

The repository `C:\dev\geminiPlayground` is empty apart from an OpenSpec scaffold. We want a self-contained Node.js playground for the newly-released `gemini-3.5-flash` model (GA on Vertex AI since 2026-05-19), used for learning and as a reference. The audience is a single developer comfortable with Node.js but newly working with Vertex AI; there are no production deployment, multi-user, or compliance concerns. The playground is small enough that a long design doc would be overkill, but several decisions affect every file, so capturing them here keeps the implementation phase decision-free.

## Goals / Non-Goals

**Goals:**

- Make every official capability of `gemini-3.5-flash` reachable through one short, runnable script.
- Keep the friction between "clone" and "first response from the model" to under ten minutes for someone who already has a GCP project.
- Produce documentation that a reader can follow linearly to *understand*, not just transcribed code snippets.
- Use the SDK Google currently recommends for new projects, not the legacy one.

**Non-Goals:**

- A web UI, chat frontend, or hosted demo.
- TypeScript, a build step, or a test framework.
- A CLI router/dispatcher in front of the examples — each example is its own entry point on purpose, so the developer reads exactly the code that runs.
- Coverage of Gemini features unrelated to `gemini-3.5-flash` (image generation via Nano Banana, video via Veo, TTS via Gemini Flash TTS — these are separate models and out of scope).
- Production-grade error handling, retries, or rate-limit logic.
- Cost monitoring or quota dashboards.

## Decisions

### Decision 1: Use `@google/genai` in Vertex AI mode, not `@google-cloud/vertexai`

The unified `@google/genai` SDK is Google's currently-recommended Node.js client; it supports both the Gemini Developer API and Vertex AI through a single configuration switch (`vertexai: true` + `project` + `location`). The older `@google-cloud/vertexai` package still works but is on a maintenance path and lacks day-one support for the newest features.

**Alternatives considered:** (a) `@google-cloud/vertexai` — rejected for the reason above. (b) Raw REST via `fetch` — rejected because hand-rolling auth tokens defeats the point of a learning playground.

### Decision 2: Authenticate via Application Default Credentials only

Local developers run `gcloud auth application-default login` once; the SDK picks up the credentials transparently. No service-account JSON files are referenced anywhere in the repo, and `*.json` credential patterns are listed in `.gitignore`.

**Alternatives considered:** Service-account key files — rejected because they're the most common source of accidentally-committed secrets and add zero value for a single-developer playground.

### Decision 3: Default the Vertex location to `global`

`gemini-3.5-flash` is GA on the `global` endpoint, which avoids region-availability footguns when copying the project between machines. Developers who want a specific region can override `GOOGLE_CLOUD_LOCATION` in `.env`.

**Alternatives considered:** Hardcoding `us-central1` — rejected as more brittle and a less-good default for a non-US developer.

### Decision 4: Flat `examples/` directory with numbered filenames

Each script is fully self-contained except for importing the shared client. Filenames are prefixed `01-`, `02-`, … so `ls examples/` matches the doc reading order. No CLI dispatcher, no menu — `node examples/05-multimodal.js` runs the multimodal example, full stop. This keeps each example readable in one screen and turns the file listing into the table of contents.

**Alternatives considered:** A single CLI with subcommands — rejected because indirection hides the code the reader came to study.

### Decision 5: Shared client in `src/client.js`, model name as a constant

The client module is the only file that touches SDK configuration. It exports a `genai` instance and a `DEFAULT_MODEL` constant (`"gemini-3.5-flash"`). Changing the model later is a one-line change in one file; examples are insulated.

### Decision 6: ESM only, Node 20+

Top-level `await` in scripts, native `fetch` for the multimodal example's image fetch (if needed), and stable ESM resolution remove the need for any build tooling. `package.json` sets `"type": "module"` and `"engines": { "node": ">=20" }`.

### Decision 7: `dotenv` for env loading, no further config layer

`dotenv` keeps `.env` out of source while letting examples read `process.env.*` directly. No `config` package, no schema validation library — for a playground, a thrown error on a missing variable is sufficient feedback.

### Decision 8: Docs are explanatory prose, not transcribed code

Each `docs/NN-topic.md` explains *why* and *when* to use a capability, what's special about it on Gemini 3.5 Flash, and what pitfalls to expect. A short snippet is fine, but if a reader wants the full runnable code, the doc links to the matching `examples/` file rather than duplicating it. This keeps the docs and code from drifting and matches the "playground + explanations" framing the user asked for.

### Decision 9: Capability scope = nine examples, no more

The chosen nine — hello, stream, chat, system instruction, multimodal, structured output, tools, thinking, long context — cover the *modalities and patterns* a developer needs to evaluate Gemini 3.5 Flash for real work. Adding more (e.g., batch, context caching, embeddings) would make the playground sprawl without proportional learning value. They can be added later as separate proposals.

## Risks / Trade-offs

- **[GCP setup friction]** A reader without an existing GCP project may stall before reaching example 1. **Mitigation:** `docs/01-setup.md` walks through project creation, billing, API enablement, and IAM as a numbered checklist.

- **[SDK churn]** `@google/genai` is young; APIs may shift. **Mitigation:** Pin the version in `package.json`. If a future SDK release breaks examples, treat it as a new proposal to upgrade rather than papering over with adapter layers.

- **[Thinking-mode API uncertainty]** The exact shape of the thinking/reasoning config and how thought summaries are exposed in `@google/genai` for `gemini-3.5-flash` may be confirmed only at implementation time by reading the SDK source / current docs. **Mitigation:** Implementation phase will verify against the live SDK; if thought summaries are not yet surfaced, the example still demonstrates enabling the mode and prints any usage-metadata that confirms thinking tokens were spent.

- **[Cost surprises]** Long-context and thinking examples are the most expensive calls. **Mitigation:** `docs/12-pricing-and-limits.md` quotes current per-token pricing ($1.50 in / $9.00 out / $0.15 cached in per 1M tokens) and flags which examples are heavier.

- **[Vertex rename]** Google is rebranding Vertex AI to "Google Agent Platform"; endpoint hostnames and SDK names still use `vertex-ai` for now. **Mitigation:** Docs use the current SDK-level terminology (Vertex AI / `vertexai: true`) and note the rebrand in `docs/03-the-sdk.md`.

## Migration Plan

Not applicable — greenfield. To roll back, delete the playground files and `npm uninstall` is not strictly necessary since nothing else depends on them.

## Open Questions

- **Thinking-mode API shape:** confirm at implementation time that `@google/genai`'s `thinkingConfig` and thought-summary fields work as expected against `gemini-3.5-flash`; adjust `examples/08-thinking.js` if the shape differs.
- **Long-context corpus:** the example needs a ≥50K-character document. Decision deferred to implementation — likely a public-domain text (e.g., a Project Gutenberg book excerpt) included verbatim under `examples/data/`. If licensing is unclear at implementation time, fall back to a generated synthetic document.
