import { useState } from 'react';
import { Check } from 'lucide-react';
import { Card } from '../ui/Card';
import { Badge } from '../ui/Badge';
import { FREE_MODELS } from '../../lib/api/openrouter';
import { LOCAL_MODELS } from '../../lib/api/webllm';

export function Models() {
  const [activeTab, setActiveTab] = useState<'openrouter' | 'local'>('openrouter');

  const models = activeTab === 'openrouter' 
    ? FREE_MODELS.map(m => ({ name: m, type: 'Free API' }))
    : Object.values(LOCAL_MODELS).map(value => ({ name: value, type: 'Local' }));

  return (
    <section id="models" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sloth-900 dark:text-white mb-4">
            Choose your model
          </h2>
          <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-2xl mx-auto">
            Run models in the cloud via OpenRouter or locally on your device.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-sloth-100 dark:bg-sloth-800 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('openrouter')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'openrouter'
                  ? 'bg-white dark:bg-sloth-700 text-sloth-900 dark:text-white shadow-sm'
                  : 'text-sloth-600 dark:text-sloth-300 hover:text-sloth-900 dark:hover:text-white'
              }`}
            >
              OpenRouter (Free)
            </button>
            <button
              onClick={() => setActiveTab('local')}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                activeTab === 'local'
                  ? 'bg-white dark:bg-sloth-700 text-sloth-900 dark:text-white shadow-sm'
                  : 'text-sloth-600 dark:text-sloth-300 hover:text-sloth-900 dark:hover:text-white'
              }`}
            >
              Local (WebLLM)
            </button>
          </div>
        </div>

        {/* Model cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {models.map((model, index) => (
            <Card key={index} variant="bordered" className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-success" />
                <code className="text-sm text-sloth-700 dark:text-sloth-300">
                  {model.name.length > 40 ? model.name.substring(0, 40) + '...' : model.name}
                </code>
              </div>
              <Badge size="sm" variant={activeTab === 'openrouter' ? 'accent' : 'default'}>
                {model.type}
              </Badge>
            </Card>
          ))}
        </div>

        {/* Info boxes */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <Card variant="elevated" className="bg-gradient-to-br from-accent-cream to-white dark:from-sloth-800 dark:to-sloth-900">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-sand/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-accent-sand" />
              </div>
              <div>
                <h3 className="font-semibold text-sloth-900 dark:text-white mb-2">
                  OpenRouter Benefits
                </h3>
                <ul className="text-sm text-sloth-600 dark:text-sloth-300 space-y-1">
                  <li>• No setup required</li>
                  <li>• Access to multiple models</li>
                  <li>• Free tier available</li>
                  <li>• Fast inference</li>
                </ul>
              </div>
            </div>
          </Card>

          <Card variant="elevated" className="bg-gradient-to-br from-sloth-50 to-white dark:from-sloth-800 dark:to-sloth-900">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-accent-moss/20 flex items-center justify-center flex-shrink-0">
                <Check className="w-6 h-6 text-accent-moss" />
              </div>
              <div>
                <h3 className="font-semibold text-sloth-900 dark:text-white mb-2">
                  Local Model Benefits
                </h3>
                <ul className="text-sm text-sloth-600 dark:text-sloth-300 space-y-1">
                  <li>• Complete privacy</li>
                  <li>• No API costs</li>
                  <li>• Works offline</li>
                  <li>• Full control</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
