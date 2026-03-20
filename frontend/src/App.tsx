import { Layout } from './components/layout/Layout';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Models } from './components/sections/Models';
import { CodeDemo } from './components/sections/CodeDemo';
import { Install } from './components/sections/Install';
import { Community } from './components/sections/Community';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <Layout>
      <Header />
      <main>
        <Hero />
        <Features />
        <Models />
        <CodeDemo />
        <Install />
        <Community />
      </main>
      <Footer />
    </Layout>
  );
}

export default App;
