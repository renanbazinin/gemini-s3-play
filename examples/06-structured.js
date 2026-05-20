import { GoogleGenAI, Type } from '@google/genai';
import { genai, DEFAULT_MODEL } from '../src/client.js';

void GoogleGenAI; // keep the import grouped if you want to inspect the SDK shape

const response = await genai.models.generateContent({
  model: DEFAULT_MODEL,
  contents:
    'List three classic Italian pasta dishes. For each, give the dish name, the city or region most associated with it, and 3-5 main ingredients.',
  config: {
    responseMimeType: 'application/json',
    responseJsonSchema: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          dish: { type: Type.STRING },
          origin: { type: Type.STRING },
          ingredients: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
        },
        propertyOrdering: ['dish', 'origin', 'ingredients'],
        required: ['dish', 'origin', 'ingredients'],
      },
    },
  },
});

const parsed = JSON.parse(response.text);
console.log('Parsed as a real JS object:\n');
console.dir(parsed, { depth: null });
