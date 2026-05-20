import { genai, DEFAULT_MODEL } from '../src/client.js';

const stream = await genai.models.generateContentStream({
  model: DEFAULT_MODEL,
  contents: 'Write a 200-word story about a small robot that learns to bake bread. Keep it warm-hearted.',
});

for await (const chunk of stream) {
  if (chunk.text) {
    process.stdout.write(chunk.text);
  }
}
process.stdout.write('\n');
