import { Github, Users, Star, GitFork } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

export function Community() {
  const stats = [
    { icon: Star, label: 'Stars', value: '2.5k+' },
    { icon: GitFork, label: 'Forks', value: '350+' },
    { icon: Users, label: 'Contributors', value: '50+' },
    { icon: Github, label: 'GitHub', value: 'Active' },
  ];

  return (
    <section className="py-24 bg-sloth-50 dark:bg-sloth-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-sloth-900 dark:text-white mb-4">
            Built by the community
          </h2>
          <p className="text-xl text-sloth-600 dark:text-sloth-300 max-w-2xl mx-auto">
            Join thousands of developers building the future of AI agents.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} variant="elevated" className="text-center">
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-sloth-500" />
              <div className="text-3xl font-bold text-sloth-900 dark:text-white mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-sloth-600 dark:text-sloth-300">
                {stat.label}
              </div>
            </Card>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={() => window.open('https://github.com/yourorg/agent-framework', '_blank')}>
              <Github className="mr-2 w-5 h-5" />
              Contribute on GitHub
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              onClick={() => window.open('https://github.com/yourorg/agent-framework/issues', '_blank')}
            >
              Report an Issue
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
