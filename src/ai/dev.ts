import { config } from 'dotenv';
config();

// Important: This must be the first import
import '@/services/llm-service';

import '@/ai/flows/assess-risk-tolerance.ts';
import '@/ai/flows/analyze-market-data.ts';
import '@/ai/flows/execute-trade.ts';
import '@/ai/flows/auto-trader.ts';
import '@/ai/flows/suggest-stocks-to-trade.ts';

