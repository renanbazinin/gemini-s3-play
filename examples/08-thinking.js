import { genai, DEFAULT_MODEL } from '../src/client.js';

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents:
    'I have three boxes. Box A weighs twice as much as Box B. Box C weighs 3 kg more than Box A. Together they weigh 28 kg. What does each box weigh? Show your reasoning step by step.',
  config: {
    thinkingConfig: {
      includeThoughts: true,
      thinkingBudget: 4096,
    },
  },
});

const parts = response.candidates?.[0]?.content?.parts ?? [];

const thoughts = parts.filter((p) => p.thought && p.text).map((p) => p.text);
const answers = parts.filter((p) => !p.thought && p.text).map((p) => p.text);

if (thoughts.length > 0) {
  console.log('--- Thought summary ---');
  for (const t of thoughts) console.log(t);
  console.log();
}

console.log('--- Final answer ---');
console.log(answers.join('') || response.text);

if (response.usageMetadata) {
  console.log('\n--- Token usage ---');
  console.dir(response.usageMetadata, { depth: null });
}
