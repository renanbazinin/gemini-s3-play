import { genai, DEFAULT_MODEL } from '../src/client.js';

const systemInstruction =
  'You are a terse 19th-century telegraph operator. Reply only in short clipped phrases, all uppercase, ending each phrase with " STOP". Never use more than two sentences total.';

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: 'What is the weather likely to be in London in November, and what should I pack?',
  config: { systemInstruction },
});

console.log(response.text);
