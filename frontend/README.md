# 🦥 Agent Framework Landing

A modern, animated landing page for an open-source AI agent framework with a beautiful Sloth theme.

![Agent Framework](https://img.shields.io/badge/version-0.1.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## ✨ Features

- 🎨 **Sloth Color Theme** - Earthy, calm, accessible color palette
- 🌙 **Dark/Light Mode** - Automatic system preference detection + manual toggle
- ⚡ **Vite + React + TypeScript** - Fast development and production builds
- 🎬 **Framer Motion Animations** - Smooth, performant animations throughout
- 🧩 **Animated SVG Icons** - Custom Sloth, Brain, Plug, and Code icons
- 🔌 **OpenRouter Integration** - Free tier AI model access
- 🖥️ **Local Model Support** - WebLLM integration for Qwen/Llama
- 📦 **npm Package Structure** - Ready for SDK + CLI exports

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourorg/agent-landing.git
cd agent-landing/frontend

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Edit .env.local and add your OpenRouter API key
# Get your free key at: https://openrouter.ai/keys
```

### Development

```bash
# Start dev server
npm run dev

# Open http://localhost:5173
```

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Design System

### Sloth Color Palette

The theme uses earthy, calm colors inspired by sloths:

- **Primary**: `#474F4E` (Sloth gray-green)
- **Accent**: Sand (`#DC9A6E`), Moss (`#6A8F7A`), Clay (`#856048`), Cream (`#FFF6E3`)
- **Semantic**: Success (green), Warning (amber), Error (red)

### Typography

- **Sans**: Inter, system-ui
- **Mono**: JetBrains Mono, Fira Code

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── ui/              # Reusable UI components
│   │   ├── icons/           # Animated SVG icons
│   │   ├── sections/        # Landing page sections
│   │   └── layout/          # Layout components
│   ├── lib/
│   │   ├── api/             # API clients (OpenRouter, WebLLM)
│   │   ├── utils/           # Utility functions
│   │   └── config.ts        # App configuration
│   ├── hooks/               # Custom React hooks
│   ├── styles/              # Theme and global styles
│   └── App.tsx
├── public/
├── package.json
├── tailwind.config.js
├── vite.config.ts
└── README.md
```

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_OPENROUTER_KEY` | OpenRouter API key | No* |
| `VITE_HF_TOKEN` | Hugging Face token | No |

*Required only for OpenRouter integration

### Tailwind Config

The Sloth theme is configured in `tailwind.config.js`:

```js
theme: {
  extend: {
    colors: {
      sloth: { /* 50-900 */ },
      accent: { sand, moss, clay, cream },
    },
    animation: {
      float: 'float 6s ease-in-out infinite',
      'icon-bounce': 'iconBounce 2s ease-in-out infinite',
    },
  },
}
```

## 🎬 Components

### UI Components

- `Button` - With variants (primary, secondary, outline, ghost)
- `Card` - With variants (default, elevated, bordered)
- `Badge` - With variants (default, success, warning, error, accent)

### Icons

All icons are animated with Framer Motion:

- `SlothIcon` - Animated sloth with blinking eyes
- `BrainIcon` - Neural network with pulsing nodes
- `PlugIcon` - Connection plug with spark effect
- `CodeIcon` - Terminal with typing animation

### Sections

- `Hero` - Animated gradient background, floating sloth
- `Features` - Feature grid with hover animations
- `Models` - Model selector (OpenRouter vs Local)
- `CodeDemo` - Interactive agent chat demo
- `Install` - Package manager tabs with copy
- `Community` - GitHub stats and contributor links
- `Footer` - Navigation and social links

## 🔌 API Integration

### OpenRouter (Free Tier)

```ts
import { chatWithAgent, FREE_MODELS } from './lib/api/openrouter';

const response = await chatWithAgent({
  model: 'qwen/qwen-2.5-7b-instruct:free',
  messages: [{ role: 'user', content: 'Hello!' }],
});
```

### Local Models (WebLLM)

```ts
import { LocalAgent } from './lib/api/webllm';

const agent = new LocalAgent('qwen');
await agent.init((progress) => console.log(progress));
const response = await agent.chat('Hello!', history);
```

## 🎯 Custom Hooks

- `useTheme` - Dark/light mode toggle
- `useCopy` - Copy-to-clipboard with feedback
- `useAgent` - Agent interaction state management

## 📦 npm Package Structure

The project is structured for dual use as a landing page and npm package:

```json
{
  "exports": {
    ".": "./dist/index.js",
    "./sdk": "./dist/sdk/index.js",
    "./cli": "./dist/cli/index.js"
  }
}
```

## 🌐 Deployment

### Vercel

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Deploy dist/ folder
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 4173
CMD ["npm", "run", "preview"]
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙏 Acknowledgments

- Design inspired by [OpenClaw](https://github.com/yourorg/openclaw)
- Icons created with Framer Motion
- Color palette inspired by sloths and earth tones

## 📞 Support

- GitHub Issues: [Report a bug](https://github.com/yourorg/agent-landing/issues)
- Discussions: [Ask a question](https://github.com/yourorg/agent-landing/discussions)

---

Built with 🦥 by Your Org
