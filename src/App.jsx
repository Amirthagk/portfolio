import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';

function App() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="relative min-h-screen selection:bg-ocean-700/50 selection:text-white">
      {/* Bioluminescent floating backgrounds */}
      <div className="absolute top-[15%] left-[5%] w-[450px] h-[450px] bg-ocean-600/20 rounded-full blur-[100px] pointer-events-none z-0"></div>
      <div className="absolute top-[45%] right-[5%] w-[400px] h-[400px] bg-biolume-cyan/15 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-[75%] left-[10%] w-[500px] h-[500px] bg-ocean-700/25 rounded-full blur-[100px] pointer-events-none z-0"></div>

      {/* Navigation */}
      <Navbar />

      {/* Layout Content */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-ocean-900/60 bg-ocean-950 py-8 text-center text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {currentYear} Amirtha Varshini G. All rights reserved.</p>
          <div className="flex items-center space-x-2">
            <span>Designed & Built with</span>
            <span className="text-biolume-cyan animate-pulse">💙</span>
            <span>in Perundurai, India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
