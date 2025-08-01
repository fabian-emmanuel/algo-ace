import {genkit} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';
import { getModel } from '@/services/llm-service';

export const ai = genkit({
  plugins: [googleAI()],
  model: getModel(),
});
