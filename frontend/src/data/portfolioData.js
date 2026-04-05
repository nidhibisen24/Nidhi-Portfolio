// =============================================
// PORTFOLIO DATA — Edit this file to update content
// =============================================

export const personalInfo = {
  name: 'Nidhi Bisen',
  role: 'Full Stack Developer',
  tagline: 'Building impactful digital experiences',
  shortBio:
    "I'm a passionate Full Stack Developer and UI/UX Designer pursuing B.E. in Information Technology at SGSITS, Indore. I craft clean, performant web and mobile applications using the MERN stack, and I love turning complex problems into elegant solutions.",
  longBio:
    "Currently in my 3rd year at SGSITS Indore, I've been building real-world projects since my Diploma days — from healthcare platforms to smart campus systems. I thrive at the intersection of design and engineering, and I believe great software is both functional and beautiful. When I'm not coding, you'll find me exploring new technologies, mentoring peers, or leading hackathon teams.",
  location: 'Indore, Madhya Pradesh, India',
  email: 'nidhibisen242005@gmail.com',
  phone: '+91 7489275994',
  github: 'https://github.com/nidhibisen24',
  linkedin: 'https://www.linkedin.com/in/nidhi-bisen',
  resumeLink: '/resume.pdf', // Place your actual resume PDF in public/
  availability: 'Open to Internships & Full-time Roles',
};

export const skills = {
  frontend: [
    { name: 'React.js', level: 90, icon: '⚛️' },
    { name: 'JavaScript (ES6+)', level: 88, icon: '🟨' },
    { name: 'Tailwind CSS', level: 92, icon: '🎨' },
    { name: 'HTML5 / CSS3', level: 95, icon: '🌐' },
    { name: 'Framer Motion', level: 75, icon: '✨' },
  ],
  backend: [
    { name: 'Node.js', level: 82, icon: '🟢' },
    { name: 'Express.js', level: 80, icon: '🚂' },
    { name: 'MongoDB', level: 78, icon: '🍃' },
    { name: 'REST APIs', level: 85, icon: '🔌' },
    { name: 'SQL', level: 75, icon: '🗄️' },
  ],
  mobile: [
    { name: 'Android Dev (Java)', level: 80, icon: '🤖' },
    { name: 'FlutterFlow', level: 72, icon: '💙' },
  ],
  tools: [
    { name: 'Git & GitHub', level: 88, icon: '🐙' },
    { name: 'VS Code', level: 95, icon: '💻' },
    { name: 'Postman', level: 85, icon: '📮' },
    { name: 'Figma / UI/UX', level: 80, icon: '🎭' },
    { name: 'Vercel / Netlify', level: 82, icon: '🚀' },
    { name: 'MongoDB Compass', level: 78, icon: '🔭' },
  ],
};

export const projects = [
  {
    id: 1,
    title: 'Karuna Setu',
    subtitle: 'Digital Health Support Platform',
    description:
      'A unified digital health platform connecting patients, therapists, and health assistants. Built during internship at AaKAS.org as a palliative care pilot project. Features include patient registration, real-time monitoring, appointment tracking, and progress reporting.',
    techStack: ['React.js', 'SupaBase', 'Dart', 'Flutter'],
    github: 'https://github.com/nidhibisen24',
    live: '#',
    gradient: 'from-emerald-500 to-teal-600',
    icon: '🏥',
    featured: true,
    tags: ['Healthcare', 'Full Stack', 'Mobile'],
  },
  {
    id: 2,
    title: 'Medifill',
    subtitle: 'Find Doctor & Order Medicine',
    description:
      'A comprehensive healthcare web and mobile app to locate nearby doctors, schedule appointments, view clinic locations via interactive maps, and order medicines online. Built with real-time location services and appointment management.',
    techStack: ['Html', 'CSS', 'Django', 'JS', 'Google Maps API'],
    github: 'https://github.com/nidhibisen24',
    live: '#',
    gradient: 'from-blue-500 to-indigo-600',
    icon: '💊',
    featured: true,
    tags: ['Healthcare', 'Maps', 'MERN'],
  },
  {
    id: 3,
    title: 'Smart Campus System',
    subtitle: 'React.js — ZORO INNOVATION',
    description:
      'Developed modular UI components for a Smart Campus System at ZORO INNOVATION. Improved sprint velocity by 40% through reusable code architecture, GitHub-based agile collaboration, and best-practice component design with React.js, Tailwind CSS, and Axios.',
    techStack: ['React.js', 'Tailwind CSS', 'Axios', 'GitHub', 'Agile'],
    github: 'https://github.com/nidhibisen24',
    live: '#',
    gradient: 'from-violet-500 to-purple-700',
    icon: '🏫',
    featured: true,
    tags: ['React', 'Agile', 'UI/UX'],
  },
  {
    id: 4,
    title: 'Connect-Siksha',
    subtitle: 'Coding School for Rural Students',
    description:
      'A tech education initiative empowering students in rural areas with practical skills in coding, web development, and emerging technologies. Features hands-on projects, interactive learning modules, and real-world coding challenges.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Node.js'],
    github: 'https://github.com/nidhibisen24',
    live: '#',
    gradient: 'from-rose-500 to-pink-600',
    icon: '📚',
    featured: false,
    tags: ['EdTech', 'Social Impact', 'Web Dev'],
  },
];

export const experience = [
  {
    id: 1,
    type: 'work',
    role: 'React.js Developer Intern',
    company: 'ZORO INNOVATION',
    duration: 'Jun 2025 – Jul 2025',
    location: 'Remote',
    description: [
      'Developed modular UI components for a Smart Campus System using React.js, Tailwind CSS, and Axios',
      'Improved sprint velocity by 40% through reusable code practices',
      'Collaborated via GitHub-based agile workflows with the frontend team',
    ],
    color: 'indigo',
  },
  {
    id: 2,
    type: 'work',
    role: 'UI/UX & Web Developer Intern',
    company: 'Aarogyam Knowledge to Action Society (AaKAS)',
    duration: 'Jun 23 – Jul 22, 2025',
    location: 'On-site',
    description: [
      'Built modules for the Karuna Setu mobile app — a home-based palliative care platform',
      'Developed patient registration, monitoring, and reporting features',
      'Collaborated with healthcare team to align app design with community needs',
    ],
    color: 'emerald',
  },
];

export const education = [
  {
    id: 1,
    degree: 'B.E. Information Technology',
    institution: 'SGSITS, Indore',
    board: 'RGPV',
    duration: '2024 – 2027',
    score: '8.19 CGPA',
    icon: '🎓',
    color: 'indigo',
  },
  {
    id: 2,
    degree: 'Diploma in Engineering',
    institution: 'GPC, Balaghat',
    board: 'RGPV',
    duration: '2021 – 2024',
    score: '8.86 CGPA',
    icon: '📜',
    color: 'purple',
  },
  {
    id: 3,
    degree: '10th Standard',
    institution: 'Govt. School Excellence, Katangi',
    board: 'MP Board',
    duration: '2021',
    score: '88%',
    icon: '🏫',
    color: 'emerald',
  },
];

export const achievements = [
  { icon: '🏆', title: 'Flowathon Hackathon Winner', year: '2025', desc: 'Led team to victory in innovation-focused hackathon' },
  { icon: '🌍', title: 'UN Women Recognition', year: '2024', desc: 'Certificate for gender equality & empowerment programs' },
  { icon: '📋', title: 'Head Held High Foundation', year: '2024', desc: 'Employability & personal development training' },
  { icon: '📄', title: "Chief Minister's Job Offer", year: '2024', desc: 'Received offer letter via government employment initiative' },
];

export const stats = [
  { value: '54+', label: 'GitHub Repos' },
  { value: '8.19', label: 'CGPA' },
  { value: '2+', label: 'Internships' },
  { value: '4+', label: 'Projects' },
];
