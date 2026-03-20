import { BrainIcon } from '../icons/BrainIcon';
import { PlugIcon } from '../icons/PlugIcon';
import { CodeIcon } from '../icons/CodeIcon';
import { SlothIcon } from '../icons/SlothIcon';
import { Card } from '../ui/Card';

const features = [
  {
    icon: <BrainIcon className="w-8 h-8" />,
    title: 'Multi-Model Support',
    desc: "Use OpenRouter's free tier or run Qwen/Llama locally via WebLLM",
    color: 'text-accent-moss',
  },
  {
    icon: <PlugIcon className="w-8 h-8" />,
    title: 'Plug & Play Tools',
    desc: 'Connect any API, database, or service with our MCP-compatible tool system',
    color: 'text-accent-sand',
  },
  {
    icon: <CodeIcon className="w-8 h-8" />,
    title: 'Developer First',
    desc: 'TypeScript SDK, Python bindings, Rust core — built for your stack',
    color: 'text-sloth-500',
  },
  {
    icon: <SlothIcon className="w-8 h-8" />,
    title: 'Local-First & Private',
    desc: 'Your data stays on your device. No telemetry, no tracking.',
    color: 'text-accent-clay',
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-sloth-50 dark:bg-sloth-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sloth-900 dark:text-white mb-4">
            Everything you need to build AI agents
          </h2>
          <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-2xl mx-auto">
            A complete framework designed for developers who want flexibility and control.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} variant="elevated" className="h-full">
              <div className={`${feature.color} mb-4`}>{feature.icon}</div>
              <h3 className="text-xl font-semibold text-sloth-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sloth-600 dark:text-sloth-300">{feature.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
