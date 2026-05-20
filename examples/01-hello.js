import { genai, DEFAULT_MODEL } from '../src/client.js';

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: 'In one short paragraph, explain what makes Gemini 3.5 Flash different from earlier Flash models.',
});

console.log(response.text);
