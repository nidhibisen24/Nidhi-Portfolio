import { useState } from 'react';
import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { skills } from '../../data/portfolioData';

const categories = [
  { key: 'frontend', label: 'Frontend', emoji: '🎨', color: 'indigo' },
  { key: 'backend', label: 'Backend', emoji: '⚙️', color: 'emerald' },
  { key: 'mobile', label: 'Mobile', emoji: '📱', color: 'purple' },
  { key: 'tools', label: 'Tools & DevOps', emoji: '🛠️', color: 'rose' },
];

const colorMap = {
  indigo: {
    bar: 'from-indigo-500 to-purple-600',
    pill: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
    active: 'bg-indigo-500 text-white shadow-lg shadow-indigo-500/30',
    inactive: 'glass-light text-[var(--text-secondary)] hover:text-indigo-500',
  },
  emerald: {
    bar: 'from-emerald-500 to-teal-600',
    pill: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
    active: 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30',
    inactive: 'glass-light text-[var(--text-secondary)] hover:text-emerald-500',
  },
  purple: {
    bar: 'from-violet-500 to-purple-700',
    pill: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20',
    active: 'bg-violet-500 text-white shadow-lg shadow-violet-500/30',
    inactive: 'glass-light text-[var(--text-secondary)] hover:text-violet-500',
  },
  rose: {
    bar: 'from-rose-500 to-pink-600',
    pill: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
    active: 'bg-rose-500 text-white shadow-lg shadow-rose-500/30',
    inactive: 'glass-light text-[var(--text-secondary)] hover:text-rose-500',
  },
};

function SkillBar({ name, level, icon, color, inView, index }) {
  const colors = colorMap[color];
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg group-hover:scale-110 transition-transform duration-200">{icon}</span>
          <span className="text-sm font-medium text-[var(--text-primary)]">{name}</span>
        </div>
        <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md border ${colors.pill}`}>
          {level}%
        </span>
      </div>
      <div className="h-2 bg-[var(--border)] rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colors.bar} relative overflow-hidden`}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: 0.3 + index * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, delay: 1 + index * 0.08, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const { ref, inView } = useScrollAnimation(0.1);

  const activeCategory = categories.find((c) => c.key === activeTab);
  const activeSkills = skills[activeTab] || [];

  return (
    <section id="skills" className="relative py-24 bg-[var(--bg-primary)]">
      <div ref={ref} className="section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-mono text-sm text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3 block">
            What I know
          </span>
          <h2 className="section-title">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Tab buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map(({ key, label, emoji, color }) => {
            const isActive = activeTab === key;
            const colors = colorMap[color];
            return (
              <motion.button
                key={key}
                onClick={() => setActiveTab(key)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-300 ${
                  isActive ? colors.active : colors.inactive
                }`}
              >
                <span>{emoji}</span>
                <span>{label}</span>
                <span className={`text-xs px-1.5 py-0.5 rounded-md ${isActive ? 'bg-white/20' : 'bg-[var(--border)]'}`}>
                  {skills[key]?.length || 0}
                </span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* Skill bars */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="glass-light rounded-2xl p-6 border border-[var(--border)] space-y-5"
          >
            <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[var(--border)]">
              <span className="text-2xl">{activeCategory?.emoji}</span>
              <div>
                <h3 className="font-display font-bold text-lg text-[var(--text-primary)]">
                  {activeCategory?.label}
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  {activeSkills.length} skills
                </p>
              </div>
            </div>
            {activeSkills.map((skill, i) => (
              <SkillBar
                key={skill.name}
                {...skill}
                color={activeCategory?.color}
                inView={inView}
                index={i}
              />
            ))}
          </motion.div>

          {/* All skills overview - hexagon/card grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            {/* Overall proficiency */}
            <div className="glass-light rounded-2xl p-6 border border-[var(--border)]">
              <h4 className="font-display font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span>📊</span> Overall Proficiency
              </h4>
              {categories.map(({ key, label, emoji, color }) => {
                const avg = Math.round(
                  (skills[key] || []).reduce((s, sk) => s + sk.level, 0) / (skills[key]?.length || 1)
                );
                const colors = colorMap[color];
                return (
                  <div key={key} className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[var(--text-secondary)]">{emoji} {label}</span>
                      <span className={`font-mono font-bold px-1.5 rounded border text-[10px] ${colors.pill}`}>{avg}%</span>
                    </div>
                    <div className="h-1.5 bg-[var(--border)] rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${colors.bar}`}
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${avg}%` } : { width: 0 }}
                        transition={{ duration: 1, delay: 0.6, ease: 'easeOut' }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick skill tags */}
            <div className="glass-light rounded-2xl p-6 border border-[var(--border)]">
              <h4 className="font-display font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span>🔖</span> All Technologies
              </h4>
              <div className="flex flex-wrap gap-2">
                {Object.values(skills).flat().map(({ name, icon }) => (
                  <motion.span
                    key={name}
                    whileHover={{ scale: 1.08, y: -2 }}
                    className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1.5 rounded-lg glass-light border border-[var(--border)] hover:border-indigo-500/30 hover:text-indigo-500 dark:hover:text-indigo-400 transition-all duration-200 cursor-default"
                  >
                    <span>{icon}</span>
                    <span>{name}</span>
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
