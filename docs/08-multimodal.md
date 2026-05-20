# 08 — Multimodal: images, audio, video

Linked example: [`examples/05-multimodal.js`](../examples/05-multimodal.js).

`gemini-3.5-flash` accepts:

- **text** — obviously
- **images** — JPEG, PNG, WebP, HEIC, HEIF
- **audio** — WAV, MP3, AIFF, AAC, OGG, FLAC
- **video** — MP4, MOV, AVI, FLV, MPG, WMV, 3GP, WebM

It outputs **text only** — for images/audio/video *out*, you use the
specialized models in [04-models.md](04-models.md).

## The `parts` model

The `contents` field can be a string (text only) or a full
`Content[]` array. For multimodal, you want the array form:

```javascript
contents: [
  {
    role: 'user',
    parts: [
      { inlineData: { mimeType: 'image/png', data: base64String } },
      { text: 'Describe this image.' },
    ],
  },
]
```

Each turn is a `Content` with a `role` and `parts[]`. Each `Part` is
exactly one of: `text`, `inlineData`, `fileData`, `functionCall`,
`functionResponse`, or `thought`. Mix freely.

## Sending an image — the simple way

For files up to ~20 MB, just inline the bytes as base64:

```javascript
import { readFile } from 'node:fs/promises';

const bytes = await readFile('cat.jpg');
contents: [{
  role: 'user',
  parts: [
    { inlineData: { mimeType: 'image/jpeg', data: bytes.toString('base64') } },
    { text: 'What breed is this cat?' },
  ],
}]
```

Run [`examples/05-multimodal.js`](../examples/05-multimodal.js) and you'll
see the model describe the bundled `examples/assets/sample.png` — a tiny
scene with a sun, sailboat, and "Gemini Playground" caption — and offer
its own follow-up caption.

## Sending an image — the bigger-files way

For anything bigger than ~20 MB (or files you'll reuse across many
calls), upload it once via `genai.files.upload(...)` and reference the
returned `uri` with a `fileData` part instead of `inlineData`. This
playground sticks to `inlineData` to keep the examples simple, but the
pattern looks like:

```javascript
const file = await genai.files.upload({ file: './big-video.mp4' });
contents: [{
  role: 'user',
  parts: [
    { fileData: { fileUri: file.uri, mimeType: file.mimeType } },
    { text: 'Summarize the video.' },
  ],
}]
```

## Tips for asking the model about images

- **Be specific.** "Describe" gets you a paragraph. "List all visible
  text" gets you structured output. "Is the person wearing a helmet?"
  gets you a yes/no.
- **Order matters.** Putting the question *after* the image generally
  works better than before — the model "looks" then "thinks."
- **One image per question keeps reasoning clean.** Multiple images are
  supported; the model just gets a bit more confused at the margins.
- **OCR-style tasks work.** Reading screenshots, signs, handwriting — all
  in scope, with varying accuracy.

## Audio and video

The shape is identical — just swap the MIME type:

```javascript
{ inlineData: { mimeType: 'audio/mp3',  data: base64 } }
{ inlineData: { mimeType: 'video/mp4',  data: base64 } }
```

Long video burns input tokens *fast* — at roughly 263 tokens per second
of 1FPS video. A 10-minute video can land you north of 150K input
tokens. See [`12-pricing-and-limits.md`](12-pricing-and-limits.md).

Next: [09-structured-output.md](09-structured-output.md).
