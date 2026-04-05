import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

const navLinks = ['hero', 'about', 'skills', 'projects', 'resume', 'contact'];
const socialLinks = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
];

export default function Footer() {
  return (
    <footer className="relative bg-[var(--bg-primary)] border-t border-[var(--border)]">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-display font-bold text-xs">NB</span>
              </div>
              <span className="font-display font-bold text-lg text-gradient">Nidhi Bisen</span>
            </div>
            <p className="text-xs text-[var(--text-muted)] font-mono">Full Stack MERN Developer</p>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link}
                smooth
                duration={600}
                className="text-sm capitalize text-[var(--text-secondary)] hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors cursor-pointer"
              >
                {link}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-3">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.9 }}
                className="w-9 h-9 rounded-xl glass-light border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-indigo-500 transition-colors"
              >
                <Icon size={16} />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[var(--text-muted)] text-center">
            © {new Date().getFullYear()} Nidhi Bisen. All rights reserved.
          </p>
          <p className="text-xs text-[var(--text-muted)] flex items-center gap-1">
            Built with <FiHeart className="text-rose-500" size={12} /> using React, Node.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
