import { About } from './components/About';
import { Certifications } from './components/Certifications';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { ResumeContact } from './components/ResumeContact';
import { Skills } from './components/Skills';
import { profile } from './data/profile';

function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 dark:bg-slate-950 dark:text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certifications />
        <ResumeContact />
      </main>
      <footer className="border-t border-slate-200 bg-white py-8 dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8 dark:text-slate-400">
          <p>&copy; {new Date().getFullYear()} {profile.name}. Built for GitHub Pages.</p>
          <p>AI/ML Integration Architecture | Data Engineering | Enterprise Delivery</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
