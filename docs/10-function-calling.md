# 10 — Function / tool calling

Linked example: [`examples/07-tools.js`](../examples/07-tools.js).

## The shape of the round-trip

```
   1. You declare tools (name + JSON schema for args).
   2. You send a user prompt + tools.
   3. The model returns either text OR a `functionCall`.
   4. If functionCall: you execute it locally, get the result.
   5. You send the result back as a `functionResponse` part.
   6. The model returns its final natural-language answer.
```

The example walks through exactly these steps with a fake weather
lookup. The point of having a *fake* lookup is to keep the dependency
surface small — the playground stays a `node` + `@google/genai` story.

## Declaring a tool

```javascript
const getCurrentWeather = {
  name: 'get_current_weather',
  description: 'Return the current weather for a given city.',
  parametersJsonSchema: {
    type: 'object',
    properties: {
      city: { type: 'string', description: 'City name, e.g. "Paris"' },
      unit: { type: 'string', enum: ['celsius', 'fahrenheit'] },
    },
    required: ['city'],
  },
};
```

The model uses `description` heavily — write it like you would for a
new human engineer who has never seen the function. The same applies
to `parametersJsonSchema.properties[*].description`.

## The call

```javascript
const first = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: "What's the weather like in Paris right now?",
  config: { tools: [{ functionDeclarations: [getCurrentWeather] }] },
});

const calls = first.functionCalls;   // convenience array
if (calls.length === 0) { /* model answered directly */ }
```

`first.functionCalls` is `undefined` (or empty) when the model decided
prose was the right answer, and an array of `{ name, args }` objects
when it wants you to invoke a tool.

## Sending the result back

You construct the next call with the **full conversation** as `contents`,
including the model's function-call turn and your function-response
turn:

```javascript
await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: [
    { role: 'user',  parts: [{ text: userPrompt }] },
    { role: 'model', parts: [{ functionCall: call }] },
    { role: 'user',  parts: [{ functionResponse: { name: call.name, response: toolResult } }] },
  ],
  config: { tools: [{ functionDeclarations: [getCurrentWeather] }] },
});
```

Two non-obvious points:

- The `functionResponse` turn has `role: 'user'`. It's "the user is the
  one telling the model what the tool returned" from the SDK's
  perspective. Don't try `role: 'tool'` — Gemini doesn't use that role.
- You still pass `tools` on the second call. If you don't, the model
  doesn't know the function exists and may get confused by seeing a
  `functionResponse` for an undeclared tool.

## Controlling when the model calls tools

Add `toolConfig`:

```javascript
import { FunctionCallingConfigMode } from '@google/genai';

config: {
  tools: [{ functionDeclarations: [getCurrentWeather] }],
  toolConfig: {
    functionCallingConfig: {
      mode: FunctionCallingConfigMode.ANY,        // force tool call
      allowedFunctionNames: ['get_current_weather'],
    },
  },
}
```

Modes:

| Mode    | Behavior                                                       |
|---------|----------------------------------------------------------------|
| `AUTO`  | (default) Model decides whether to call a tool.                |
| `ANY`   | Forces the model to call *some* tool. Useful for "must extract." |
| `NONE`  | Disables tool calling for this turn.                           |

`allowedFunctionNames` lets you whitelist a subset.

## Multi-tool, multi-turn

In the real world, the model may call several tools across several
turns. The pattern generalizes:

1. Generate.
2. If `functionCalls.length > 0`: execute each, send each result back
   as a `functionResponse` part in the next turn.
3. Repeat until the model returns natural-language text.

For non-trivial agents this loop wants its own helper — but if you're
just composing 2-3 tools, the explicit form in the example is fine and
keeps the mental model honest.

## When to use this vs structured output

- **Structured output:** "Give me one JSON object shaped like X."
- **Function calling:** "Based on the prompt, decide whether to call
  `searchProducts`, `getOrder`, or `cancelOrder`, and with what args."

Next: [11-thinking-mode.md](11-thinking-mode.md).
