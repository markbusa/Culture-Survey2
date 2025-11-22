
import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/googleai';

export const ai = genkit({
  plugins: [
    googleAI({
      // The model to use by default for all generate() calls.
      model: 'gemini-pro',
    }), 
  ],
});
