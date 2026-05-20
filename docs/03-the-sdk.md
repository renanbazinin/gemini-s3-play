# 03 — The SDK we're using (`@google/genai`)

There are several ways to call Gemini from Node.js. This doc explains
which one the playground uses and why.

## Three SDKs in the wild

| Package                       | Status        | Targets                          |
|-------------------------------|---------------|----------------------------------|
| **`@google/genai`** (we use)  | Active        | Gemini Developer API *and* Vertex AI |
| `@google-cloud/vertexai`      | Legacy / maintenance | Vertex AI only          |
| `@google/generative-ai`       | Deprecated    | Gemini Developer API only        |

`@google/genai` is the **unified Google Gen AI SDK** — Google's
current-generation client. It supports both deployment backends through
a single `vertexai: true` flag at construction time. New Gemini
features land in it first.

## Initializing for Vertex

The pattern in `src/client.js`:

```javascript
import { GoogleGenAI } from '@google/genai';

const genai = new GoogleGenAI({
  vertexai: true,         // <- this switches to Vertex AI
  project:  'YOUR_PROJECT',
  location: 'global',     // or a region like 'eu', 'us-central1'
});
```

That's it. From here, every call (`genai.models.generateContent`,
`genai.chats.create`, etc.) routes to Vertex.

To target the Gemini Developer API instead (free tier, API-key auth),
you'd construct the client with `apiKey: '...'` and no `vertexai` flag.
That's a one-file change in `src/client.js`.

## Two top-level surfaces you'll actually use

```
genai.models       ← one-shot calls: generateContent, generateContentStream, …
genai.chats        ← stateful sessions: create() → chat.sendMessage()
```

The playground touches both. Everything else (`genai.files`, `genai.batches`,
`genai.tunings`, …) is out of scope.

## The "Vertex AI → Google Agent Platform" rebrand

At I/O 2026, Google announced that the Vertex AI brand is being retired
in favor of "Google Agent Platform." Two things to know:

1. **Nothing in your code changes today.** The SDK is still `@google/genai`.
   The `vertexai: true` flag is still the right thing. URLs still contain
   `vertex-ai`. The IAM role is still `roles/aiplatform.user`.
2. **Documentation is mid-migration.** Some pages now say "Agent Platform,"
   others still say "Vertex AI." Treat them as synonyms for now.

If and when the SDK introduces a new flag, the change in `src/client.js`
will be one line.

## Why not `@google-cloud/vertexai`?

You'll still find it in older tutorials. It works. But:

- Day-one support for new models (e.g. `gemini-3.5-flash`) lands in
  `@google/genai` first.
- The API shape is increasingly diverging — `@google/genai` is what the
  Gemini team uses in their own samples.
- Maintaining two clients in one app for no reason is just friction.

If you find a snippet using the old SDK that you want to reuse, the
mapping is mostly mechanical:

| Old (`@google-cloud/vertexai`)          | New (`@google/genai`)                |
|-----------------------------------------|--------------------------------------|
| `new VertexAI({ project, location })`   | `new GoogleGenAI({ vertexai: true, project, location })` |
| `vertex.preview.getGenerativeModel({...})` | `genai.models.generateContent({...})` |
| `model.generateContent(...)`            | `genai.models.generateContent({ model, contents, config })` |
| `model.startChat(...)`                  | `genai.chats.create({ model, config })` |

Next: [04-models.md](04-models.md).
