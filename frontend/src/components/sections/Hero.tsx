import { ArrowRight, Github } from 'lucide-react';
import { SlothIcon } from '../icons/SlothIcon';
import { Button } from '../ui/Button';

export function Hero() {
  const scrollToInstall = () => {
    document.getElementById('install')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sloth-50 via-accent-cream to-sloth-100 dark:from-sloth-900 dark:via-sloth-800 dark:to-sloth-900 animate-gradient bg-300%" />
      
      {/* Floating background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute top-20 left-10 w-72 h-72 bg-accent-moss/10 rounded-full blur-3xl"
          style={{ animation: 'float 8s ease-in-out infinite' }}
        />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-accent-sand/10 rounded-full blur-3xl"
          style={{ animation: 'float 10s ease-in-out infinite' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Animated Sloth Icon */}
        <div className="mb-8 flex justify-center">
          <SlothIcon className="w-32 h-32 animate-float" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-sloth-900 dark:text-white mb-6">
          Build AI Agents.
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-sloth-500 to-accent-moss">
            Run Anywhere.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-3xl mx-auto mb-10">
          Open-source framework with Rust core, Python tools, TypeScript SDK.
          Multi-model support with OpenRouter and local Qwen/Llama.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" onClick={scrollToInstall} className="group">
            Get Started
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          
          <Button
            size="lg"
            variant="outline"
            onClick={() => window.open('https://github.com/yourorg/agent-framework', '_blank')}
            className="group"
          >
            <Github className="mr-2 w-5 h-5" />
            View on GitHub
          </Button>
        </div>

        {/* Animated code snippet */}
        <div className="mt-16 max-w-2xl mx-auto">
          <div className="bg-sloth-900 dark:bg-sloth-950 rounded-xl p-6 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="text-left text-sm text-sloth-100 font-mono overflow-x-auto">
              <code>{`import { Agent } from '@yourorg/agent-framework';

const agent = new Agent({
  model: 'qwen:free',
  tools: [search, database, api]
});

await agent.run('Analyze my data');`}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
}
