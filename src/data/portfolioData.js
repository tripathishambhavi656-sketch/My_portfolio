export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

export const HERO_DATA = {
  greeting: "HELLO, I'M",
  name: 'Shambhavi Tripathi',
  headlineStart: 'Building Digital Experiences.',
  headlineAccent: 'Engineering Reliable Solutions.',
  description:
    "I'm a Computer Science undergraduate and Full Stack Developer interested in building responsive applications, backend APIs, and reliable software solutions.",
  status: 'Open to Software Engineering Opportunities',
  resumePath: null, // Set to '/resume.pdf' once the PDF is placed in public/
}

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/tripathishambhavi656-sketch',
    ariaLabel: 'Visit Shambhavi Tripathi on GitHub',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/shambhavi-tripathi25/',
    ariaLabel: 'Visit Shambhavi Tripathi on LinkedIn',
  },
  {
    name: 'LeetCode',
    href: 'https://leetcode.com/u/shambhavii_08/',
    ariaLabel: 'Visit Shambhavi Tripathi on LeetCode',
  },
  {
    name: 'Codeforces',
    href: 'https://codeforces.com/profile/Blackbeard99/',
    ariaLabel: 'Visit Shambhavi Tripathi on Codeforces',
  },
]

export const ABOUT_DATA = {
  eyebrow: 'About',
  title: 'A Little About Me',
  paragraphs: [
    'I am a Computer Science Engineering undergraduate at Ajay Kumar Garg Engineering College, maintaining a current CGPA of 8.18.',
    'I enjoy building full-stack web applications and solving practical software development problems—from designing clean, responsive user interfaces to structuring backend APIs and managing relational databases.',
    'Through hands-on internships and personal projects, I have worked across the stack to ship reliable software while continuously sharpening my programming and problem-solving skills.',
  ],
  highlights: [
    {
      label: 'Education',
      value: 'Ajay Kumar Garg Engineering College',
      detail: 'B.Tech in Computer Science Engineering (Oct 2023 – Present)',
    },
    {
      label: 'Academic Standing',
      value: '8.18 CGPA',
      detail: 'Computer Science & Engineering',
    },
    {
      label: 'Engineering Focus',
      value: 'Full-Stack Development',
      detail: 'Frontend UI, REST APIs, Databases & Reliable Software',
    },
  ],
}

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    items: ['Java', 'JavaScript', 'TypeScript', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React.js', 'Vite', 'Responsive Design'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    items: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Middleware',
      'Authentication',
      'Validation',
      'Error Handling',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: ['SQL', 'MySQL', 'Database Design'],
  },
  {
    id: 'core-cs',
    title: 'Core Computer Science',
    items: [
      'Data Structures and Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    id: 'tools',
    title: 'Development Tools',
    items: ['Git', 'GitHub', 'Vercel', 'VS Code', 'Figma'],
  },
]
