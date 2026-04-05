import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDarkMode } from './hooks/useDarkMode';
import { useCursor } from './hooks/useCursor';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Skills from './components/Skills/Skills';
import Projects from './components/Projects/Projects';
import Resume from './components/Resume/Resume';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer';

// Page Loader
const Loader = ({ onComplete }) => {
  useEffect(() => {
    const t = setTimeout(onComplete, 2200);
    return () => clearTimeout(t);
  }, [onComplete]);

  return (
    <motion.div
      className="page-loader flex-col gap-6"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'backOut' }}
        className="text-center"
      >
        <div className="text-5xl font-display font-extrabold text-gradient mb-2">NB</div>
        <div className="text-sm font-mono text-indigo-400 tracking-[0.3em] uppercase">Loading Portfolio</div>
      </motion.div>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: 200 }}
        transition={{ duration: 1.6, delay: 0.4, ease: 'easeInOut' }}
        className="h-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full"
      />

      <motion.div
        className="loader-ring"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      />
    </motion.div>
  );
};

export default function App() {
  const [loading, setLoading] = useState(true);
  const { isDark, toggle } = useDarkMode();
  useCursor();

  return (
    <div className={isDark ? 'dark' : ''}>
      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-[var(--bg-primary)] text-[var(--text-primary)] min-h-screen"
          >
            <Navbar isDark={isDark} toggleDark={toggle} />
            <main>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Resume />
              <Contact />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
