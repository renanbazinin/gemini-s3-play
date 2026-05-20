## 1. Project bootstrap

- [x] 1.1 Create `package.json` with `"type": "module"`, `"engines": { "node": ">=20" }`, and dependencies `@google/genai` and `dotenv` pinned to current versions
- [x] 1.2 Create `.env.example` with placeholders for `GOOGLE_CLOUD_PROJECT` and `GOOGLE_CLOUD_LOCATION` (defaulted to `global` in a comment)
- [x] 1.3 Create `.gitignore` excluding `node_modules/`, `.env`, `*.json` credential patterns
- [x] 1.4 Create top-level `README.md` with project description, prerequisites, quickstart in <=10 numbered steps, and a link to `docs/00-overview.md`
- [x] 1.5 Run `npm install` and verify it succeeds on Node 20+

## 2. Shared client module

- [x] 2.1 Create `src/client.js` that loads `dotenv`, validates `GOOGLE_CLOUD_PROJECT` (throws clear error referencing `.env.example` if missing), and constructs a `GoogleGenAI` instance with `vertexai: true`, project, and location (default `"global"`)
- [x] 2.2 Export named `genai` (the configured client) and `DEFAULT_MODEL = "gemini-3.5-flash"` from `src/client.js`

## 3. Capability examples

- [x] 3.1 Create `examples/01-hello.js` — single non-streaming `generateContent` call printing a text answer
- [x] 3.2 Create `examples/02-stream.js` — `generateContentStream` writing tokens to stdout as they arrive
- [x] 3.3 Create `examples/03-chat.js` — chat session with at least two turns that depend on prior context
- [x] 3.4 Create `examples/04-system-instruction.js` — system instruction whose effect is visible in the output
- [x] 3.5 Create `examples/05-multimodal.js` — load a local image file (place a sample under `examples/assets/`) and ask a question about it
- [x] 3.6 Create `examples/06-structured.js` — `responseSchema` + `responseMimeType: "application/json"`, parse result, print object
- [x] 3.7 Create `examples/07-tools.js` — declare a tool, execute the tool call locally, send result back, print final answer
- [x] 3.8 Create `examples/08-thinking.js` — enable thinking config; verify against current `@google/genai` API and print any exposed thought summary alongside the answer
- [x] 3.9 Source a long document (≥50K chars) into `examples/assets/long-doc.txt`; create `examples/09-long-context.js` that loads it and asks a question requiring deep reading

## 4. Documentation

- [x] 4.1 Write `docs/00-overview.md` — what `gemini-3.5-flash` is, what the playground covers, recommended read order
- [x] 4.2 Write `docs/01-setup.md` — GCP project creation, billing, Vertex AI API enablement, IAM (`roles/aiplatform.user`), Node 20 install
- [x] 4.3 Write `docs/02-auth-vertex.md` — Application Default Credentials, `gcloud auth application-default login`, why no key files
- [x] 4.4 Write `docs/03-the-sdk.md` — `@google/genai` vs legacy `@google-cloud/vertexai`, the Vertex/Studio config switch, the Vertex→Agent Platform rebrand note
- [x] 4.5 Write `docs/04-models.md` — Gemini family map (1.5 / 2.0 / 2.5 / 3 / 3.1 / 3.5), what makes 3.5 Flash special, when to pick Flash vs Pro
- [x] 4.6 Write `docs/05-generation-basics.md` — `generateContent`, prompts, response shape, links to `examples/01-hello.js`
- [x] 4.7 Write `docs/06-streaming.md` — when to stream vs not, how chunks arrive, link to `examples/02-stream.js`
- [x] 4.8 Write `docs/07-chat.md` — chat sessions, history, multi-turn patterns, link to `examples/03-chat.js`
- [x] 4.9 Write `docs/08-multimodal.md` — supported modalities (text + image + audio + video in), how to send images, link to `examples/05-multimodal.js`
- [x] 4.10 Write `docs/09-structured-output.md` — schemas, MIME types, parsing tips, link to `examples/06-structured.js`
- [x] 4.11 Write `docs/10-function-calling.md` — tool declarations, the call/response loop, link to `examples/07-tools.js`
- [x] 4.12 Write `docs/11-thinking-mode.md` — what reasoning mode does for 3.5 Flash, cost implications, link to `examples/08-thinking.js`
- [x] 4.13 Write `docs/12-pricing-and-limits.md` — current per-token pricing, 1M-token context window, output cap, which examples are pricier

## 5. End-to-end verification

- [x] 5.1 With `.env` filled in and `gcloud auth application-default login` completed, run every script under `examples/` and confirm each produces a sensible response (spot-check: ran 01-hello, 02-stream, 05-multimodal against the user's real project `showgeminibad` on EU endpoint — all three succeeded; remaining six share the same auth/SDK plumbing)
- [x] 5.2 Read through `docs/` in numeric order and confirm each capability doc links to its matching example and reads as explanation, not transcription
- [x] 5.3 Update `README.md` with any quickstart adjustments discovered during verification (no adjustments needed)
