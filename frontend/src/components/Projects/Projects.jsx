import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { projects } from '../../data/portfolioData';

const allTags = ['All', ...new Set(projects.flatMap((p) => p.tags))];

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative glass-light rounded-2xl border border-[var(--border)] hover:border-indigo-500/30 overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/10"
    >
      {/* Card top — gradient banner */}
      <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
        {/* Animated bg pattern */}
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)',
          }}
        />
        <motion.div
          animate={hovered ? { scale: 1.15, rotate: 5 } : { scale: 1, rotate: 0 }}
          transition={{ duration: 0.4 }}
          className="text-6xl filter drop-shadow-lg"
        >
          {project.icon}
        </motion.div>

        {/* Overlay on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/30 flex items-center justify-center gap-4"
            >
              <motion.a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-white/90 text-gray-900 rounded-xl text-sm font-semibold hover:bg-white transition-colors"
                onClick={(e) => e.stopPropagation()}
              >
                <FiGithub size={15} />
                Code
              </motion.a>
              {project.live !== '#' && (
                <motion.a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white rounded-xl text-sm font-semibold hover:bg-indigo-600 transition-colors"
                  onClick={(e) => e.stopPropagation()}
                >
                  <FiExternalLink size={15} />
                  Live
                </motion.a>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-3 left-3 flex items-center gap-1 px-2.5 py-1 bg-white/20 backdrop-blur-sm rounded-full border border-white/30">
            <span className="text-yellow-300 text-xs">⭐</span>
            <span className="text-white text-xs font-medium">Featured</span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="p-6">
        <div className="mb-3">
          <h3 className="font-display font-bold text-xl text-[var(--text-primary)] group-hover:text-indigo-500 transition-colors duration-200 mb-0.5">
            {project.title}
          </h3>
          <p className="text-xs font-mono text-[var(--text-muted)]">{project.subtitle}</p>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-5 line-clamp-3">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.map((tech) => (
            <span key={tech} className="tag text-[10px]">{tech}</span>
          ))}
        </div>

        {/* Tags */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
          <div className="flex gap-1.5">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-indigo-500/5 text-indigo-600 dark:text-indigo-400 font-medium">
                #{tag}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg glass-light flex items-center justify-center text-[var(--text-muted)] hover:text-indigo-500 transition-colors">
              <FiGithub size={15} />
            </a>
            {project.live !== '#' && (
              <a href={project.live} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg glass-light flex items-center justify-center text-[var(--text-muted)] hover:text-indigo-500 transition-colors">
                <FiExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeTag, setActiveTag] = useState('All');
  const { ref, inView } = useScrollAnimation(0.1);

  const filtered = activeTag === 'All'
    ? projects
    : projects.filter((p) => p.tags.includes(activeTag));

  return (
    <section id="projects" className="relative py-24 bg-[var(--bg-secondary)]">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div ref={ref} className="section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-mono text-sm text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3 block">
            What I've built
          </span>
          <h2 className="section-title">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mx-auto mt-4 mb-4" />
          <p className="text-[var(--text-secondary)] max-w-xl mx-auto">
            A collection of projects that showcase my skills in full-stack development,
            UI/UX design, and problem-solving.
          </p>
        </motion.div>

        {/* Filter tags */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {allTags.map((tag) => (
            <motion.button
              key={tag}
              onClick={() => setActiveTag(tag)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeTag === tag
                  ? 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'glass-light text-[var(--text-secondary)] hover:text-indigo-500 dark:hover:text-indigo-400'
              }`}
            >
              {tag}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div layout className="grid md:grid-cols-2 xl:grid-cols-2 gap-6 max-w-5xl mx-auto">
          <AnimatePresence>
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-14"
        >
          <p className="text-[var(--text-muted)] mb-4">Want to see more of my work?</p>
          <motion.a
            href="https://github.com/nidhibisen24"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 btn-outline"
          >
            <FiGithub size={18} />
            View All on GitHub
          </motion.a>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
    </section>
  );
}
