import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { genai, DEFAULT_MODEL } from '../src/client.js';

const here = dirname(fileURLToPath(import.meta.url));
const docPath = resolve(here, 'assets', 'long-doc.txt');

const document = await readFile(docPath, 'utf8');
console.log(`Loaded long-doc.txt: ${document.length.toLocaleString()} characters\n`);

const question =
  'Read the document below carefully. Then answer in 2-3 sentences: what is the single most important practical lesson it conveys, and where in the document (near the start, middle, or end) is it most clearly expressed?';

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: `${question}\n\n--- DOCUMENT START ---\n${document}\n--- DOCUMENT END ---`,
});

console.log('--- Answer ---');
console.log(response.text);

if (response.usageMetadata) {
  console.log('\n--- Token usage ---');
  console.log(`Prompt tokens: ${response.usageMetadata.promptTokenCount?.toLocaleString()}`);
  console.log(`Output tokens: ${response.usageMetadata.candidatesTokenCount?.toLocaleString()}`);
  console.log(`Total tokens:  ${response.usageMetadata.totalTokenCount?.toLocaleString()}`);
}
