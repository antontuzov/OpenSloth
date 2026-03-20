import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useCopy } from '../../hooks/useCopy';

const installCommands = {
  npm: 'npm install @yourorg/agent-framework',
  yarn: 'yarn add @yourorg/agent-framework',
  pnpm: 'pnpm add @yourorg/agent-framework',
  cargo: 'cargo add agent-framework-core',
  pip: 'pip install yourorg-agent-python',
};

export function Install() {
  const [activeTab, setActiveTab] = useState<keyof typeof installCommands>('npm');
  const { copied, copy } = useCopy();

  const handleCopy = () => {
    copy(installCommands[activeTab]);
  };

  return (
    <section id="install" className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sloth-900 dark:text-white mb-4">
            Get started in seconds
          </h2>
          <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-2xl mx-auto">
            Install the framework with your favorite package manager.
          </p>
        </div>

        <Card variant="elevated" className="overflow-hidden">
          {/* Tab selector */}
          <div className="flex border-b border-sloth-200 dark:border-sloth-700">
            {Object.keys(installCommands).map((pkg) => (
              <button
                key={pkg}
                onClick={() => setActiveTab(pkg as keyof typeof installCommands)}
                className={`px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === pkg
                    ? 'bg-sloth-100 dark:bg-sloth-800 text-sloth-900 dark:text-white border-b-2 border-sloth-500'
                    : 'text-sloth-600 dark:text-sloth-300 hover:text-sloth-900 dark:hover:text-white'
                }`}
              >
                {pkg.charAt(0).toUpperCase() + pkg.slice(1)}
              </button>
            ))}
          </div>

          {/* Code block */}
          <div className="relative bg-sloth-900 dark:bg-sloth-950 p-6">
            <pre className="text-sloth-100 font-mono text-sm overflow-x-auto">
              <code>{installCommands[activeTab]}</code>
            </pre>
            
            <Button
              variant="ghost"
              size="sm"
              className="absolute top-4 right-4"
              onClick={handleCopy}
            >
              {copied ? (
                <Check className="w-5 h-5 text-success" />
              ) : (
                <Copy className="w-5 h-5" />
              )}
            </Button>
          </div>

          {/* Quick start guide */}
          <div className="p-6 bg-sloth-50 dark:bg-sloth-800/50">
            <h3 className="font-semibold text-sloth-900 dark:text-white mb-4">
              Quick Start Guide
            </h3>
            <ol className="space-y-3 text-sloth-600 dark:text-sloth-300">
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sloth-500 text-white text-sm flex items-center justify-center">
                  1
                </span>
                <span>Install the package using your preferred package manager</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sloth-500 text-white text-sm flex items-center justify-center">
                  2
                </span>
                <span>Set up your OpenRouter API key (optional for local models)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sloth-500 text-white text-sm flex items-center justify-center">
                  3
                </span>
                <span>Create your first agent and start building!</span>
              </li>
            </ol>
          </div>
        </Card>
      </div>
    </section>
  );
}
