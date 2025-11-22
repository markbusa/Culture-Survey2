
import { genkit } from 'genkit';
import { googleAI, gemini15Flash } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI(), 
  ],
  // Set the default model for the instance
  model: gemini15Flash, 
});
