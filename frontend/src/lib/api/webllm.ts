// src/lib/api/webllm.ts
import * as webllm from '@mlc-ai/web-llm';

// Pre-configured local models (Qwen & Llama)
export const LOCAL_MODELS = {
  qwen: 'Qwen2.5-1.5B-Instruct-q4f16_1-MLC',
  llama: 'Llama-3.2-1B-Instruct-q4f16_1-MLC',
} as const;

export type LocalModel = keyof typeof LOCAL_MODELS;

export class LocalAgent {
  private engine: webllm.MLCEngineInterface | null = null;
  private modelId: string;

  constructor(model: LocalModel = 'qwen') {
    this.modelId = LOCAL_MODELS[model];
  }

  async init(onProgress?: (progress: number) => void) {
    this.engine = await webllm.CreateMLCEngine(
      this.modelId,
      {
        initProgressCallback: (report) => {
          onProgress?.(report.progress);
        },
      }
    );
  }

  async chat(prompt: string, history: Array<{ role: string; content: string }> = []) {
    if (!this.engine) throw new Error('Engine not initialized');
    
    const messages = [
      ...history,
      { role: 'user', content: prompt }
    ];
    
    return await this.engine.chat.completions.create({
      messages,
      stream: false,
      temperature: 0.7,
    } as any);
  }

  async destroy() {
    await this.engine?.unload();
    this.engine = null;
  }
}
