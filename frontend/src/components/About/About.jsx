import { motion } from 'framer-motion';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { personalInfo, achievements } from '../../data/portfolioData';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
  }),
};

const techHighlights = [
  { icon: '⚛️', label: 'React.js', color: 'from-blue-500/10 to-cyan-500/10 border-blue-500/20' },
  { icon: '🟢', label: 'Node.js', color: 'from-green-500/10 to-emerald-500/10 border-green-500/20' },
  { icon: '🍃', label: 'MongoDB', color: 'from-emerald-500/10 to-teal-500/10 border-emerald-500/20' },
  { icon: '🚂', label: 'Express', color: 'from-gray-500/10 to-slate-500/10 border-gray-500/20' },
  { icon: '🎨', label: 'Tailwind', color: 'from-cyan-500/10 to-sky-500/10 border-cyan-500/20' },
  { icon: '🤖', label: 'Android Dev', color: 'from-orange-500/10 to-amber-500/10 border-orange-500/20' },
];

export default function About() {
  const { ref: sectionRef, inView } = useScrollAnimation(0.15);

  return (
    <section id="about" className="relative py-24 bg-[var(--bg-secondary)]">
      {/* Subtle divider */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />

      <div ref={sectionRef} className="section-padding">
        {/* Section Header */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3 block">
            Get to know me
          </span>
          <h2 className="section-title">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Bio */}
          <div>
            <motion.div
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="relative"
            >
              {/* Large decorative letter */}
              <div className="absolute -top-6 -left-4 text-[120px] font-display font-extrabold text-indigo-500/5 dark:text-indigo-400/8 select-none leading-none pointer-events-none">
                Hi
              </div>

              <div className="relative space-y-5">
                <p className="text-lg text-[var(--text-primary)] font-medium leading-relaxed">
                  {personalInfo.shortBio}
                </p>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {personalInfo.longBio}
                </p>

                {/* Info grid */}
                <div className="grid grid-cols-2 gap-3 pt-4">
                  {[
                    { label: '📍 Location', value: 'Indore, MP' },
                    { label: '🎓 Institution', value: 'SGSITS, Indore' },
                    { label: '🗓️ Batch', value: '2024 – 2027' },
                    { label: '💡 Focus', value: 'MERN + UI/UX + Android Dev' },
                  ].map(({ label, value }) => (
                    <div key={label} className="glass-light rounded-xl p-3">
                      <div className="text-xs text-[var(--text-muted)] mb-1">{label}</div>
                      <div className="text-sm font-semibold text-[var(--text-primary)]">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Tech highlights */}
            <motion.div
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="mt-8"
            >
              <p className="text-sm font-mono text-[var(--text-muted)] mb-4 uppercase tracking-widest">
                Tech I work with
              </p>
              <div className="flex flex-wrap gap-2">
                {techHighlights.map(({ icon, label, color }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.05, y: -2 }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl border bg-gradient-to-br ${color} text-sm font-medium text-[var(--text-primary)] transition-all duration-200`}
                  >
                    <span>{icon}</span>
                    <span>{label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right — Achievements */}
          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <p className="text-sm font-mono text-[var(--text-muted)] mb-6 uppercase tracking-widest">
              Achievements & Recognition
            </p>

            <div className="space-y-4">
              {achievements.map(({ icon, title, year, desc }, i) => (
                <motion.div
                  key={title}
                  custom={i}
                  variants={fadeUp}
                  initial="hidden"
                  animate={inView ? 'visible' : 'hidden'}
                  whileHover={{ x: 6 }}
                  className="flex items-start gap-4 glass-light rounded-2xl p-5 border border-[var(--border)] hover:border-indigo-500/30 transition-all duration-300 group"
                >
                  <div className="text-3xl shrink-0 group-hover:scale-110 transition-transform duration-200">
                    {icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-display font-semibold text-[var(--text-primary)] group-hover:text-indigo-500 transition-colors">
                        {title}
                      </h4>
                      <span className="tag shrink-0 ml-2">{year}</span>
                    </div>
                    <p className="text-sm text-[var(--text-secondary)]">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <motion.div
              custom={5}
              variants={fadeUp}
              initial="hidden"
              animate={inView ? 'visible' : 'hidden'}
              className="mt-8 glass-light rounded-2xl p-6 border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-purple-500/5"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">🚀</span>
                <h4 className="font-display font-bold text-[var(--text-primary)]">
                  Currently Looking For
                </h4>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Internship opportunities and full-time roles where I can contribute, grow, and build impactful products.
              </p>
              <div className="flex gap-2 flex-wrap">
                {['Full Stack Dev', 'React Developer', 'UI/UX Designer', 'App Developer'].map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent" />
    </section>
  );
}
