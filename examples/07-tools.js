import { Type } from '@google/genai';
import { genai, DEFAULT_MODEL } from '../src/client.js';

const getCurrentWeather = {
  name: 'get_current_weather',
  description: 'Return the current weather for a given city.',
  parametersJsonSchema: {
    type: 'object',
    properties: {
      city: { type: 'string', description: 'City name, e.g. "Tel Aviv" or "Paris"' },
      unit: { type: 'string', enum: ['celsius', 'fahrenheit'], description: 'Temperature unit' },
    },
    required: ['city'],
  },
};

function fakeWeatherLookup({ city, unit = 'celsius' }) {
  const fakeData = {
    'Tel Aviv': { celsius: 28, condition: 'sunny' },
    Paris: { celsius: 14, condition: 'cloudy' },
    Tokyo: { celsius: 22, condition: 'light rain' },
  };
  const entry = fakeData[city] ?? { celsius: 20, condition: 'unknown' };
  const temp = unit === 'fahrenheit' ? Math.round((entry.celsius * 9) / 5 + 32) : entry.celsius;
  return { city, temperature: temp, unit, condition: entry.condition };
}

const userPrompt = "What's the weather like in Paris right now? Reply in one sentence.";

const first = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: userPrompt,
  config: { tools: [{ functionDeclarations: [getCurrentWeather] }] },
});

const calls = first.functionCalls ?? [];
if (calls.length === 0) {
  console.log('Model answered directly without calling a tool:\n');
  console.log(first.text);
  process.exit(0);
}

const call = calls[0];
console.log(`Model wants to call: ${call.name}(${JSON.stringify(call.args)})\n`);
const toolResult = fakeWeatherLookup(call.args);
console.log('Tool returned:', toolResult, '\n');

const second = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents: [
    { role: 'user', parts: [{ text: userPrompt }] },
    { role: 'model', parts: [{ functionCall: call }] },
    {
      role: 'user',
      parts: [
        {
          functionResponse: {
            name: call.name,
            response: toolResult,
          },
        },
      ],
    },
  ],
  config: { tools: [{ functionDeclarations: [getCurrentWeather] }] },
});

console.log('Final answer:\n', second.text);
