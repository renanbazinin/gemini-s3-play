# 06 — Streaming responses

Linked example: [`examples/02-stream.js`](../examples/02-stream.js).

## The two calls

```
   genai.models.generateContent(...)         ← waits for the whole reply
   genai.models.generateContentStream(...)   ← yields chunks as they arrive
```

Same parameters. Different return type:

```javascript
const stream = await genai.models.generateContentStream({
  model: DEFAULT_MODEL,
  contents: 'Write a 200-word story about a small robot that learns to bake bread.',
});

for await (const chunk of stream) {
  if (chunk.text) process.stdout.write(chunk.text);
}
```

`stream` is an **async iterable of partial responses**. Each `chunk`
has the same shape as a full `GenerateContentResponse` — but only the
delta. `chunk.text` gives you just the new text in that chunk.

## When to stream

| Situation                            | Stream? |
|--------------------------------------|---------|
| Interactive chat UI                  | Yes — perceived latency matters more than total latency. |
| A short one-shot answer (<100 words) | No — the overhead isn't worth it. |
| Generating long Markdown / a report  | Yes — user sees progress, can stop early. |
| You only care about the final text   | No — buffer it; simpler code. |
| You need to parse JSON / structured output | Usually no — chunks may split tokens mid-string. |
| Function calling                     | No — the tool call arrives whole anyway. |

## What you get per chunk

```
chunk
├── text                  ← delta text (may be empty)
├── candidates[]
│   └── content.parts[]   ← same delta in structured form
└── usageMetadata         ← typically only on the LAST chunk
```

Two consequences of this layout:

1. **Token counts arrive last.** If you want to log usage, capture it
   from the final chunk (or just call non-streaming for the same prompt
   in tests).
2. **`response.text` works on the whole response only.** Per-chunk, you
   use `chunk.text` (the delta).

## Common bugs

- **Awaiting the wrong thing.** `generateContentStream` returns an
  *iterable*, not a Response. `await stream` does nothing useful.
- **Streaming structured JSON.** Don't. The model may split a token
  mid-string; you'd need to assemble it before parsing. Use
  non-streaming for JSON.
- **Stopping mid-stream.** You can `break` out of the `for await` loop
  to stop reading, but the server doesn't always cancel generation
  immediately — you'll keep paying for the rest unless you explicitly
  cancel via an `AbortController` passed in `config.abortSignal`.

## A quick test you can do

Run [`examples/02-stream.js`](../examples/02-stream.js) twice — once as
written, once with `process.stdout.write` swapped to `console.log`.
With `console.log`, each chunk gets its own line and a trailing newline,
which makes the chunking pattern visible: you can *see* the model
emitting text a few tokens at a time.

Next: [07-chat.md](07-chat.md).
