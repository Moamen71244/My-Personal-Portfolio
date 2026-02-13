import React, { Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BackToTop from './components/BackToTop';

// Lazy load non-critical sections
const Skills = React.lazy(() => import('./components/Skills'));
const Projects = React.lazy(() => import('./components/Projects'));
const Experience = React.lazy(() => import('./components/Experience'));
const Contact = React.lazy(() => import('./components/Contact'));

function App() {
  return (
    <div className="relative min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-primary-foreground min-w-[320px]">
      <Navbar />
      
      <main className="flex  flex-col flex-grow">
        <Hero />
        <Suspense fallback={<div className="min-h-[50vh] w-1/2 mx-auto flex items-center justify-center">Loading...</div>}>
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <BackToTop />
        </Suspense>
      </main>

    </div>
  );
}

export default App;
