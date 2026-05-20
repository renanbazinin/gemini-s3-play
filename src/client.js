import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const project = process.env.GOOGLE_CLOUD_PROJECT;
const location = process.env.GOOGLE_CLOUD_LOCATION || 'global';

if (!project) {
  throw new Error(
    'GOOGLE_CLOUD_PROJECT is not set. Copy .env.example to .env and fill in your GCP project ID.'
  );
}

export const genai = new GoogleGenAI({
  vertexai: true,
  project,
  location,
});

export const DEFAULT_MODEL = 'gemini-3.5-flash';
