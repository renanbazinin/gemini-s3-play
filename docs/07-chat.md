# 07 — Multi-turn chat

Linked example: [`examples/03-chat.js`](../examples/03-chat.js).

## When to use `chats` vs `models`

```
genai.models.generateContent(...)   ← stateless. You pass the whole prompt every time.
genai.chats.create({...})           ← stateful. The SDK keeps history for you.
```

If you've ever had to manually concatenate prior turns into a
`contents` array — that's exactly what `chats` automates.

## The lifecycle

```
   ┌───────────────────────────────────────────────────────────┐
   │  const chat = genai.chats.create({ model, config? });     │  ← create once
   └────────────────────────┬──────────────────────────────────┘
                            │
                            ▼
              ┌──────────────────────────┐
              │  chat.sendMessage({...}) │  ← per turn
              └──────────┬───────────────┘
                         │ updates history internally
                         ▼
              ┌──────────────────────────┐
              │  response.text           │  ← per-turn answer
              └──────────────────────────┘
                         │
                         ▼
              ┌──────────────────────────┐
              │  chat.getHistory()       │  ← introspect anytime
              └──────────────────────────┘
```

In the example we make three turns:

1. Tell the model about two pets.
2. Ask it to caption a photo of both — by name.
3. Ask which of the two is the dog.

Turns 2 and 3 only work because the chat session carries forward the
information from turn 1. With `models.generateContent`, you'd have to
manually feed turn 1's content into turn 2's prompt.

## Config: where do safety settings, system instructions, tools live?

There are two layers:

- `chats.create({ model, config })` — the **session-wide** config.
  Applied to every turn unless overridden.
- `chat.sendMessage({ message, config })` — **per-turn** config.

Important gotcha from the SDK docs: per-turn config does **not inherit
from** or **modify** the session config. If you set a system instruction
at session level and then pass `config: { temperature: 0.2 }` per-turn,
the system instruction is dropped for that turn unless you copy it in.

In practice: set things you want for the whole chat at session level,
and only use per-turn config for actual deviations (e.g., one turn
where you want a tool enabled and the rest where you don't).

## Where does history live?

In memory. The chat object holds an array of past turns. Two things
follow from that:

- **Sessions don't persist across script runs.** Re-running the script
  creates a fresh chat. If you want persistence, call
  `chat.getHistory()` and serialize it yourself, then pass it as
  `history: [...]` when you next `chats.create(...)`.
- **Long sessions accumulate cost.** Every turn pays for the full
  history as input tokens. A 50-turn chat is 50 turns of prompt tokens
  each call. For long-running agents you typically summarize older
  turns and replace them with a synthesized summary turn — sometimes
  called "context compaction."

## When you don't need a chat object at all

If you're building a single-page demo or a one-shot request flow,
`models.generateContent` is enough — the chat abstraction is just
sugar over "remember the previous messages." Pick `chats` when:

- The UX is conversational.
- You want the SDK to handle turn formatting for you.
- You want `getHistory()` for debugging or display.

Otherwise, stick with `models.generateContent` and pass history
explicitly. It's more code but more transparent.

Next: [08-multimodal.md](08-multimodal.md).
