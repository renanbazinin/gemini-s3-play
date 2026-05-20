# 09 — Structured output (JSON that matches a schema)

Linked example: [`examples/06-structured.js`](../examples/06-structured.js).

## The problem

Free-text answers are hard to parse. The classic hack is to ask the
model to "respond in JSON" and then hope:

```
Sometimes you get:    {"name": "...", "value": 42}
Sometimes you get:    Sure! Here's your JSON:\n```json\n{"name": ...
Sometimes you get:    {"name": "...", value: 42}     ← invalid JSON
```

## The fix

Tell the model the shape you want and ask Vertex to **enforce** it:

```javascript
import { Type } from '@google/genai';

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: 'List three classic Italian pasta dishes.',
  config: {
    responseMimeType: 'application/json',
    responseJsonSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dish:        { type: Type.STRING },
          origin:      { type: Type.STRING },
          ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
        },
        propertyOrdering: ['dish', 'origin', 'ingredients'],
        required: ['dish', 'origin', 'ingredients'],
      },
    },
  },
});

const data = JSON.parse(response.text);   // guaranteed to parse
```

Two switches together do the work:

- **`responseMimeType: 'application/json'`** — tells the model "no prose,
  no code fences, no surrounding text. Output JSON."
- **`responseJsonSchema: {...}`** — tells the model *which* JSON. Vertex
  uses constrained decoding to enforce the schema.

`response.text` is now a string that's guaranteed to be valid JSON
matching the schema. Parse it with `JSON.parse`.

## The schema dialect

It's a subset of JSON Schema. The shapes you'll use most:

```javascript
import { Type } from '@google/genai';

Type.STRING       // "foo"
Type.NUMBER       // 42 or 3.14
Type.INTEGER      // 42 (no decimals)
Type.BOOLEAN      // true / false
Type.ARRAY        // requires `items`
Type.OBJECT       // requires `properties` (and usually `required`)
```

Useful extras:

```javascript
{ type: Type.STRING, enum: ['red', 'yellow', 'blue'] }     // fixed set
{ type: Type.STRING, description: 'ISO 8601 date' }        // hint to the model
{ type: Type.ARRAY, items: {...}, minItems: 1, maxItems: 5 }
```

## `propertyOrdering` — small thing, big effect

`propertyOrdering: ['dish', 'origin', 'ingredients']`

Two reasons to set it:

1. The model emits keys in this order, which makes responses
   diff-friendly and snapshot-testable.
2. It improves quality. Earlier-emitted fields condition later ones —
   asking for `origin` before `ingredients` lets the model think
   "Carbonara → Rome → guanciale, eggs, pecorino…" rather than starting
   with a random ingredients guess.

When in doubt, put **classification/identification fields first** and
**dependent/derived fields last**.

## When *not* to use structured output

- The answer is genuinely prose (an essay, a summary).
- You're streaming. Constrained decoding works with streaming, but you
  can't usefully parse partial JSON anyway.
- You'd rather give the model freedom and post-process — sometimes the
  best schema is no schema.

## Schemas vs function calling

Both shape the output. Choose:

- **Structured output** — you want one JSON object that *is* the answer.
- **Function calling** — you want the model to decide *which* of several
  tools to call, with structured arguments for each.

If your "function" is just "return JSON like this," use structured output.

Next: [10-function-calling.md](10-function-calling.md).
