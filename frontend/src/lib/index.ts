// src/lib/index.ts
// SDK exports

// API clients
export { openrouter, FREE_MODELS, chatWithAgent } from './api/openrouter';
export { LocalAgent, LOCAL_MODELS } from './api/webllm';
export type { ChatMessage, ChatResponse, ToolDefinition, ChatOptions } from './api/types';

// Types
export type { FreeModel } from './api/openrouter';
export type { LocalModel } from './api/webllm';

// Config
export { config } from './config';

// Utils
export { cn } from './utils/cn';
export { copyToClipboard } from './utils/clipboard';
export {
  fadeInUp,
  fadeIn,
  slideInLeft,
  slideInRight,
  staggerContainer,
  scaleIn,
} from './utils/animations';
