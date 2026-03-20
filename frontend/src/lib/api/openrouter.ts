import OpenAI from 'openai';
import type { ChatOptions } from './types';

// OpenRouter uses OpenAI SDK with custom baseURL
// Note: dangerouslyAllowBrowser is required for browser usage
// In production, consider proxying requests through a backend
export const openrouter = new OpenAI({
  baseURL: 'https://openrouter.ai/api/v1',
  apiKey: import.meta.env.VITE_OPENROUTER_KEY || '',
  dangerouslyAllowBrowser: true,
  defaultHeaders: {
    'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : '',
    'X-Title': 'Agent Framework Demo',
  },
});

// Free models available on OpenRouter
export const FREE_MODELS = [
  'qwen/qwen-2.5-7b-instruct:free',
  'meta-llama/llama-3.1-8b-instruct:free',
  'google/gemma-2-9b-it:free',
  'mistralai/mistral-7b-instruct:free',
] as const;

export type FreeModel = typeof FREE_MODELS[number];

export async function chatWithAgent({
  model,
  messages,
  tools,
  temperature = 0.7,
  max_tokens = 1024,
}: ChatOptions & { model: FreeModel }) {
  const response = await openrouter.chat.completions.create({
    model,
    messages: messages as any[],
    tools: tools?.map(tool => ({
      type: 'function' as const,
      function: {
        name: tool.name,
        description: tool.description,
        parameters: tool.parameters,
      },
    })),
    temperature,
    max_tokens,
  });

  return response.choices[0].message;
}
