import { useState } from 'react';
import { Send, Copy, Check } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { useAgent } from '../../hooks/useAgent';
import { useCopy } from '../../hooks/useCopy';
import { FREE_MODELS } from '../../lib/api/openrouter';
import { LOCAL_MODELS } from '../../lib/api/webllm';

export function CodeDemo() {
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'openrouter' | 'local'>('openrouter');
  const [selectedModel, setSelectedModel] = useState<string>(FREE_MODELS[0]);
  
  const { messages, isLoading, error, sendMessage } = useAgent({
    mode,
    model: selectedModel as any,
  });
  
  const { copied, copy } = useCopy();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    await sendMessage(input);
    setInput('');
  };

  const handleCopyLastMessage = () => {
    const lastMessage = messages[messages.length - 1]?.content;
    if (lastMessage) copy(lastMessage);
  };

  return (
    <section id="demo" className="py-24 bg-sloth-50 dark:bg-sloth-800/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sloth-900 dark:text-white mb-4">
            Try it live
          </h2>
          <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-2xl mx-auto">
            Interact with an AI agent powered by the framework.
          </p>
        </div>

        <Card variant="elevated" className="overflow-hidden">
          {/* Mode selector */}
          <div className="flex items-center justify-between p-4 border-b border-sloth-200 dark:border-sloth-700 bg-white dark:bg-sloth-900">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  setMode('openrouter');
                  setSelectedModel(FREE_MODELS[0]);
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  mode === 'openrouter'
                    ? 'bg-sloth-500 text-white'
                    : 'text-sloth-600 dark:text-sloth-300 hover:bg-sloth-100 dark:hover:bg-sloth-800'
                }`}
              >
                OpenRouter
              </button>
              <button
                onClick={() => {
                  setMode('local');
                  setSelectedModel('qwen');
                }}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  mode === 'local'
                    ? 'bg-sloth-500 text-white'
                    : 'text-sloth-600 dark:text-sloth-300 hover:bg-sloth-100 dark:hover:bg-sloth-800'
                }`}
              >
                Local
              </button>
            </div>
            
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="px-3 py-2 rounded-md bg-sloth-100 dark:bg-sloth-800 text-sm text-sloth-700 dark:text-sloth-300 border-none focus:ring-2 focus:ring-sloth-500"
            >
              {mode === 'openrouter'
                ? FREE_MODELS.map((m) => (
                    <option key={m} value={m}>
                      {m.split('/').pop()?.replace(':free', '')}
                    </option>
                  ))
                : Object.keys(LOCAL_MODELS).map((k) => (
                    <option key={k} value={k}>
                      {k.charAt(0).toUpperCase() + k.slice(1)}
                    </option>
                  ))}
            </select>
          </div>

          {/* Messages */}
          <div className="h-96 overflow-y-auto p-4 space-y-4 bg-sloth-50 dark:bg-sloth-950">
            {messages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-sloth-400 dark:text-sloth-500">
                <p>Send a message to start the conversation...</p>
              </div>
            ) : (
              <>
                {messages.map((msg, index) => (
                  <div
                    key={index}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                        msg.role === 'user'
                          ? 'bg-sloth-500 text-white'
                          : 'bg-white dark:bg-sloth-800 text-sloth-900 dark:text-white'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                    </div>
                  </div>
                ))}
              </>
            )}
            
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-sloth-800 rounded-2xl px-4 py-3">
                  <div className="flex gap-2">
                    <div className="w-2 h-2 rounded-full bg-sloth-400 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-sloth-400 animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <div className="w-2 h-2 rounded-full bg-sloth-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
            
            {error && (
              <div className="flex justify-center">
                <Badge variant="error">{error}</Badge>
              </div>
            )}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-4 border-t border-sloth-200 dark:border-sloth-700 bg-white dark:bg-sloth-900">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                disabled={isLoading}
                className="flex-1 px-4 py-3 rounded-lg bg-sloth-100 dark:bg-sloth-800 text-sloth-900 dark:text-white placeholder-sloth-400 focus:outline-none focus:ring-2 focus:ring-sloth-500"
              />
              <Button type="submit" disabled={isLoading || !input.trim()}>
                <Send className="w-5 h-5" />
              </Button>
              {messages.length > 0 && (
                <Button
                  type="button"
                  variant="ghost"
                  onClick={handleCopyLastMessage}
                >
                  {copied ? (
                    <Check className="w-5 h-5 text-success" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </Button>
              )}
            </div>
          </form>
        </Card>
      </div>
    </section>
  );
}
