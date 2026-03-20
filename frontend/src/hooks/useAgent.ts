import { useState, useCallback } from 'react';
import { chatWithAgent, type FreeModel } from '../lib/api/openrouter';
import { LocalAgent, type LocalModel } from '../lib/api/webllm';

export interface Message {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export interface UseAgentOptions {
  mode: 'openrouter' | 'local';
  model?: FreeModel | LocalModel;
}

export function useAgent(options: UseAgentOptions) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const localAgentRef = useState<LocalAgent | null>(null);

  const initLocalAgent = useCallback(async (model: LocalModel) => {
    const agent = new LocalAgent(model);
    localAgentRef[0] = agent;
    await agent.init((p) => setProgress(p));
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    setIsLoading(true);
    setError(null);

    const userMessage: Message = { role: 'user', content };
    setMessages((prev) => [...prev, userMessage]);

    try {
      if (options.mode === 'openrouter') {
        const model = (options.model || 'qwen/qwen-2.5-7b-instruct:free') as FreeModel;
        const response = await chatWithAgent({
          model,
          messages: [...messages, userMessage].map(({ role, content }) => ({ role, content })),
        });
        
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.content || '',
        };
        setMessages((prev) => [...prev, assistantMessage]);
      } else {
        // Local mode
        if (!localAgentRef[0]) {
          throw new Error('Local agent not initialized');
        }
        const response = await localAgentRef[0].chat(content, messages);
        
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.choices?.[0]?.message?.content || '',
        };
        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  }, [messages, options]);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    progress,
    sendMessage,
    clearMessages,
    initLocalAgent,
  };
}
