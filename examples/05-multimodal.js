import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { genai, DEFAULT_MODEL } from '../src/client.js';

const here = dirname(fileURLToPath(import.meta.url));
const imagePath = resolve(here, 'assets', 'sample.png');

const imageBytes = await readFile(imagePath);

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: [
    {
      role: 'user',
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: imageBytes.toString('base64'),
          },
        },
        {
          text: 'Describe what is in this image in two sentences, then suggest a witty caption.',
        },
      ],
    },
  ],
});

console.log(response.text);
