import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from 'react-icons/fi';
import { HiDownload } from 'react-icons/hi';
import { personalInfo, stats } from '../../data/portfolioData';

// Floating particle
const Particle = ({ style, delay }) => (
  <motion.div
    className="absolute rounded-full bg-indigo-500/20 dark:bg-indigo-400/20"
    style={style}
    animate={{
      y: [0, -30, 0],
      x: [0, 10, 0],
      opacity: [0.3, 0.7, 0.3],
      scale: [1, 1.2, 1],
    }}
    transition={{
      duration: 6 + Math.random() * 4,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
);

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  style: {
    width: `${Math.random() * 12 + 4}px`,
    height: `${Math.random() * 12 + 4}px`,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
  },
  delay: Math.random() * 4,
}));

const socialLinks = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-[var(--bg-primary)]"
    >
      {/* Background mesh */}
      <div className="absolute inset-0 mesh-gradient dark:mesh-gradient-dark" />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(to right, #6366f1 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <Particle key={p.id} style={p.style} delay={p.delay} />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 -left-32 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-3/4 left-1/3 w-64 h-64 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 section-padding w-full pt-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — Text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-center lg:text-left"
          >
            {/* Status badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-light border border-emerald-500/30 mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1 variants={itemVariants} className="font-display text-6xl md:text-6xl xl:text-7xl font-extrabold leading-tight mb-4">
              Hi, I'm{' '}
              <span className="text-gradient animated-gradient-text">
                {personalInfo.name}
              </span>
            </motion.h1>

            {/* Typing role */}
            <motion.div variants={itemVariants} className="text-xl md:text-2xl font-display font-semibold text-[var(--text-secondary)] mb-4 h-9">
              <TypeAnimation
                sequence={[
                  'Full Stack Developer 💻',
                  2000,
                  'MERN Stack Engineer ⚛️',
                  2000,
                  'UI/UX Designer 🎨',
                  2000,
                  'App Developer 📱',
                  2000,
                  'Problem Solver 🧩',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p variants={itemVariants} className="text-[var(--text-muted)] text-lg max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              {personalInfo.tagline} — crafting{' '}
              <span className="text-indigo-500 dark:text-indigo-400 font-medium">clean code</span>,{' '}
              <span className="text-purple-500 dark:text-purple-400 font-medium">beautiful UIs</span>, and{' '}
              <span className="text-emerald-500 dark:text-emerald-400 font-medium">impactful products</span>.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <Link to="contact" smooth duration={600}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-primary flex items-center gap-2"
                >
                  <span>Hire Me</span>
                  <span>✨</span>
                </motion.button>
              </Link>

              <motion.a
                href={personalInfo.resumeLink}
                download
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="btn-outline flex items-center gap-2"
              >
                <HiDownload size={18} />
                <span>Download CV</span>
              </motion.a>

              <Link to="projects" smooth duration={600}>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-7 py-3 rounded-xl font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] glass-light transition-all duration-300 hover:-translate-y-0.5"
                >
                  View Work
                </motion.button>
              </Link>
            </motion.div>

            {/* Social links */}
            <motion.div variants={itemVariants} className="flex items-center gap-3 justify-center lg:justify-start">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.15, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 rounded-xl glass-light flex items-center justify-center text-[var(--text-secondary)] hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors duration-200"
                >
                  <Icon size={18} />
                </motion.a>
              ))}
              <span className="text-xs font-mono text-[var(--text-muted)] ml-1">
                @nidhibisen
              </span>
            </motion.div>
          </motion.div>

          {/* Right — Avatar + Stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, x: 60 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
            className="flex flex-col items-center gap-8"
          >
            {/* Avatar card */}
            <div className="relative">
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-4 rounded-full border border-dashed border-indigo-500/30"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-8 rounded-full border border-dashed border-purple-500/20"
              />

              {/* Avatar */}
              <div className="relative gradient-border w-64 h-64 md:w-72 md:h-72 animate-float">
                <div className="w-full h-full rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-600/20 flex items-center justify-center overflow-hidden">
                  <div className="text-center">
                    <div className="text-8xl mb-2">👩‍💻</div>
                    <div className="font-display font-bold text-gradient text-lg">Full Stack Dev</div>
                    <div className="text-xs font-mono text-[var(--text-muted)] mt-1">MERN • React • Node.js</div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 top-8 glass-light rounded-xl px-3 py-2 text-center shadow-xl"
              >
                <div className="text-lg font-bold text-indigo-500">54+</div>
                <div className="text-xs text-[var(--text-muted)]">Repos</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -left-6 bottom-8 glass-light rounded-xl px-3 py-2 text-center shadow-xl"
              >
                <div className="text-lg font-bold text-emerald-500">10+</div>
                <div className="text-xs text-[var(--text-muted)]">Projects</div>
              </motion.div>

              {/* <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-4 bottom-4 glass-light rounded-xl px-3 py-2 shadow-xl"
              >
                <span className="text-sm">🏆 Hackathon Winner</span>
              </motion.div> */}
            </div>

            {/* Stats row */}
            {/* <div className="grid grid-cols-4 gap-3 w-full max-w-sm">
              {stats.map(({ value, label }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="glass-light rounded-xl p-3 text-center"
                >
                  <div className="font-display font-extrabold text-xl text-gradient">{value}</div>
                  <div className="text-[10px] text-[var(--text-muted)] leading-tight mt-0.5">{label}</div>
                </motion.div>
              ))}
            </div> */}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-[var(--text-muted)] tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-[var(--text-muted)]"
          >
            <FiArrowDown size={18} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
