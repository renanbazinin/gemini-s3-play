# 05 — Generation basics + system instructions

Two related concepts, one doc — because once you understand
`generateContent`, system instructions are just one more config field.

Linked examples: [`examples/01-hello.js`](../examples/01-hello.js),
[`examples/04-system-instruction.js`](../examples/04-system-instruction.js).

## The shape of a call

Every one-shot call to the model goes through `genai.models.generateContent`:

```javascript
const response = await genai.models.generateContent({
  model:    DEFAULT_MODEL,        // 'gemini-3.5-flash'
  contents: 'Tell me a haiku.',   // string, parts array, or full Content[]
  config:   { /* optional */ },
});

console.log(response.text);       // the convenience accessor
```

Three things matter:

- **`model`** — the model ID. We always import `DEFAULT_MODEL` from the
  shared client so swapping models is one edit.
- **`contents`** — the prompt. The simplest form is a string. More
  expressive forms (with roles, multiple parts, image parts) are covered
  in [08-multimodal.md](08-multimodal.md).
- **`config`** — everything else: temperature, system instruction,
  response schema, tools, thinking config. We'll touch each in turn.

`response.text` is a *string* — it concatenates all text parts of the
first candidate. If you need the full structure (for tool calls,
thinking summaries, citations), iterate `response.candidates[0].content.parts`.

## The response object, just enough of it

```
response
├── text                           ← convenience: joined text of first candidate
├── candidates[]                   ← usually length 1
│   └── content.parts[]            ← text, functionCall, inlineData, etc.
├── functionCalls                  ← convenience: tool calls if any
└── usageMetadata
    ├── promptTokenCount
    ├── candidatesTokenCount
    └── totalTokenCount
```

Print `response.usageMetadata` whenever you're trying to debug cost —
it tells you exactly how many tokens went in and came back.

## System instructions

A system instruction is a string that *frames* every turn of the
conversation. The model treats it as standing direction: persona, style,
constraints, refusal policy. It's not a regular message and it doesn't
appear in `getHistory()` on a chat.

```javascript
await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: 'What is the weather likely to be in London in November?',
  config: {
    systemInstruction: 'Reply only in uppercase telegraph-style phrases ending with " STOP".',
  },
});
```

Look at [`examples/04-system-instruction.js`](../examples/04-system-instruction.js)
and you'll see a 19th-century telegraph operator persona shape the
entire reply — useful illustration, but also a real pattern. Production
uses include:

- "You are an assistant for our finance app. Refuse anything not
  related to personal finance."
- "Output must always be valid Markdown with no trailing whitespace."
- "If asked for medical advice, recommend consulting a professional and
  do not give specific dosages."

## System instructions vs. user prompts vs. chat history

Mental model:

```
   systemInstruction       (set once, framing rule)
   ───────────────────
   role: 'user'      ┐
   role: 'model'     │  the back-and-forth, mutable
   role: 'user'      ┘
```

Differences worth internalizing:

- The system instruction is *not* in the chat history. Calling
  `chat.getHistory()` won't show it.
- The model weighs it heavily. A short system instruction can override
  hundreds of tokens of user text.
- It survives every turn until you create a new chat.

## Other useful `config` keys

| Key                | What it does                                                  |
|--------------------|---------------------------------------------------------------|
| `temperature`      | 0 = nearly deterministic; 1 = creative. Default ~1.           |
| `topP`, `topK`     | Other sampling controls. Usually leave default.               |
| `maxOutputTokens`  | Hard cap on output length. Useful for cost control.           |
| `stopSequences`    | Array of strings; generation halts on any of them.            |
| `safetySettings`   | Per-category harm thresholds (see SDK docs).                  |
| `responseMimeType` | e.g. `"application/json"` — see [09-structured-output.md](09-structured-output.md). |
| `tools`            | Function declarations — see [10-function-calling.md](10-function-calling.md). |
| `thinkingConfig`   | Reasoning mode — see [11-thinking-mode.md](11-thinking-mode.md). |

Next: [06-streaming.md](06-streaming.md).
