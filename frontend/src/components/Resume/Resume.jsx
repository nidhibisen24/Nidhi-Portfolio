import { motion } from 'framer-motion';
import { HiDownload } from 'react-icons/hi';
import { FiBriefcase, FiBook } from 'react-icons/fi';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { experience, education, personalInfo } from '../../data/portfolioData';

const colorMap = {
  indigo: 'bg-indigo-500 shadow-indigo-500/30',
  emerald: 'bg-emerald-500 shadow-emerald-500/30',
  purple: 'bg-violet-500 shadow-violet-500/30',
};
const borderMap = {
  indigo: 'border-indigo-500/20 hover:border-indigo-500/40',
  emerald: 'border-emerald-500/20 hover:border-emerald-500/40',
  purple: 'border-violet-500/20 hover:border-violet-500/40',
};

function TimelineItem({ item, index, type }) {
  const isWork = type === 'work';
  const color = item.color || 'indigo';
  return (
    <motion.div
      initial={{ opacity: 0, x: isWork ? -30 : 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      className={`relative glass-light rounded-2xl p-6 border ${borderMap[color]} transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
    >
      {/* Left accent bar */}
      <div className={`absolute left-0 top-6 bottom-6 w-1 rounded-full ${colorMap[color]}`} />

      <div className="pl-2">
        <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
          <div>
            <h4 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-indigo-500 transition-colors">
              {isWork ? item.role : item.degree}
            </h4>
            <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
              {isWork ? item.company : item.institution}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="tag text-[11px]">{item.duration || item.board}</span>
            {isWork && (
              <span className="text-xs text-[var(--text-muted)] bg-[var(--bg-secondary)] px-2 py-0.5 rounded-lg">
                📍 {item.location}
              </span>
            )}
            {!isWork && (
              <span className="text-xs font-mono font-bold text-emerald-500 dark:text-emerald-400">
                {item.score}
              </span>
            )}
          </div>
        </div>

        {isWork && item.description && (
          <ul className="space-y-1.5">
            {item.description.map((point, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                <span className="text-indigo-500 mt-1 shrink-0">▸</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {!isWork && (
          <div className="flex items-center gap-2 mt-2">
            <span className="text-2xl">{item.icon}</span>
            <span className="text-sm text-[var(--text-secondary)]">
              {item.board} — {item.institution}
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Resume() {
  const { ref, inView } = useScrollAnimation(0.1);

  return (
    <section id="resume" className="relative py-24 bg-[var(--bg-primary)]">
      <div ref={ref} className="section-padding">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="font-mono text-sm text-indigo-500 dark:text-indigo-400 tracking-widest uppercase mb-3 block">
            My journey
          </span>
          <h2 className="section-title">
            Resume & <span className="text-gradient">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full mx-auto mt-4 mb-6" />

          {/* Download button */}
          <motion.a
            href={personalInfo.resumeLink}
            download
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 btn-primary"
          >
            <HiDownload size={18} />
            Download Full Resume
          </motion.a>
        </motion.div>

        {/* Two-column timeline */}
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Experience */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <FiBriefcase className="text-indigo-500" size={18} />
              </div>
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                Work Experience
              </h3>
            </motion.div>

            <div className="space-y-5">
              {experience.map((item, i) => (
                <TimelineItem key={item.id} item={item} index={i} type="work" />
              ))}

              {/* Responsibilities */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-light rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/40 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="absolute-accent" />
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xl">👥</span>
                  <h4 className="font-display font-bold text-lg text-[var(--text-primary)] group-hover:text-purple-500 transition-colors">
                    Leadership
                  </h4>
                  <span className="tag ml-auto">2021–Now</span>
                </div>
                <ul className="space-y-1.5 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1 shrink-0">▸</span>
                    Class Representative at GPC Balaghat (2021–2023)
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1 shrink-0">▸</span>
                    Hackathon team leader — led team to win "Flowathon"
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-500 mt-1 shrink-0">▸</span>
                    Event host for college-level functions
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                <FiBook className="text-emerald-500" size={18} />
              </div>
              <h3 className="font-display font-bold text-2xl text-[var(--text-primary)]">
                Education
              </h3>
            </motion.div>

            <div className="space-y-5">
              {education.map((item, i) => (
                <TimelineItem key={item.id} item={item} index={i} type="edu" />
              ))}
            </div>

            {/* Courses */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="mt-5 glass-light rounded-2xl p-6 border border-[var(--border)]"
            >
              <h4 className="font-display font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                <span>📚</span> Key Courses
              </h4>
              <div className="flex flex-wrap gap-2">
                {[
                  'Data Structures & Algorithms',
                  'DBMS',
                  'OOP with Java',
                  'Web Technologies',
                  'Operating Systems',
                  'Computer Networks',
                  'Software Engineering',
                  'Design & Analysis of Algorithms',
                ].map((course) => (
                  <span key={course} className="tag text-[11px]">{course}</span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
