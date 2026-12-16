export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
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

export const PROJECTS_SECTION = {
  eyebrow: 'Projects',
  title: 'Selected Projects',
  subtitle:
    "Some of the applications I've built while exploring full-stack development, APIs, and practical software solutions.",
}

export const PROJECTS_DATA = [
  {
    id: 'design-forge',
    title: 'DesignForge',
    subtitle: 'Full-Stack LLD Practice Platform',
    description:
      'A full-stack platform for practicing low-level design challenges, with user authentication, personalized attempt history, and structured problem-solving workflows.',
    technologies: ['React.js', 'JavaScript', 'Node.js', 'Express.js', 'MySQL'],
    liveUrl: 'https://design-forge-pied.vercel.app/',
    githubUrl: 'https://github.com/tripathishambhavi656-sketch/design-forge',
    featured: true,
  },
  {
    id: 'resume-bullet-generator',
    title: 'Resume Bullet Generator',
    subtitle: 'AI-Powered Resume Assistant',
    description:
      'An application that generates ATS-friendly resume bullet points using AI, with a responsive interface and reusable React components.',
    technologies: ['React.js', 'JavaScript', 'CSS'],
    liveUrl: 'https://resume-bullet-generator-three.vercel.app/',
    githubUrl:
      'https://github.com/tripathishambhavi656-sketch/resume-bullet-generator',
    featured: true,
  },
  {
    id: 'weather-app',
    title: 'Weather Application',
    subtitle: 'Real-Time Weather Application',
    description:
      'A weather application that retrieves weather information for searched cities and displays temperature, conditions, humidity, and wind details.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API'],
    liveUrl: 'https://weather-app-nu-neon-62.vercel.app',
    githubUrl: 'https://github.com/tripathishambhavi656-sketch/weather_app',
    featured: false,
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Task Management Application',
    description:
      'A simple task management application that allows users to add tasks, mark them as complete, and delete tasks with input validation.',
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    liveUrl: 'https://task-flow-five-plum.vercel.app',
    githubUrl: 'https://github.com/tripathishambhavi656-sketch/TaskFlow',
    featured: false,
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    subtitle: 'URL Shortening Application',
    description:
      'A web application that shortens long URLs using the TinyURL API, with input validation and a copy-to-clipboard feature.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'TinyURL API'],
    liveUrl: 'https://url-shortener-liard-rho.vercel.app',
    githubUrl: 'https://github.com/tripathishambhavi656-sketch/url-shortener',
    featured: false,
  },
]

export const EXPERIENCE_SECTION = {
  eyebrow: 'Career & Collaboration',
  title: 'Experience',
  subtitle:
    'Practical experience through internships, technical collaboration, and design-focused work.',
}

export const EXPERIENCE_DATA = [
  {
    id: 'wellbridge',
    organization: 'Wellbridge Global Solutions',
    role: 'Full Stack Web Development Intern',
    duration: 'July 2026 – September 2026',
    description:
      'Worked on responsive web application features across frontend and backend, integrated REST APIs, and debugged issues to improve application reliability.',
  },
  {
    id: 'developers-arena',
    organization: 'The Developers Arena',
    role: 'Web Development Intern',
    duration: 'April 2026 – June 2026',
    description:
      'Developed responsive web interfaces using HTML, CSS, and JavaScript, while debugging UI issues and improving code maintainability.',
  },
  {
    id: 'csi',
    organization: 'CSI',
    role: 'UX Designer',
    duration: 'September 2024 – November 2024',
    description:
      'Contributed to user research and interface design, using feedback and usability considerations to improve user experience.',
  },
]

export const ACHIEVEMENTS_SECTION = {
  eyebrow: 'Recognition',
  title: 'Achievements & Certifications',
  subtitle:
    'Milestones and certifications reflecting my commitment to continuous learning and technical growth.',
}

export const ACHIEVEMENTS_DATA = [
  {
    id: 'competitive-programming',
    title: 'Competitive Programming',
    description: 'Solved 1500+ DSA problems across LeetCode and Codeforces.',
    links: [
      { label: 'LeetCode', href: 'https://leetcode.com/u/shambhavii_08/' },
      { label: 'Codeforces', href: 'https://codeforces.com/profile/Blackbeard99/' },
    ],
  },
  {
    id: 'technical-leadership',
    title: 'Technical Leadership',
    description:
      'Delivered 10+ workshops and technical sessions as CSI Trainee and Team Leader.',
    links: [],
  },
  {
    id: 'project-development',
    title: 'Project Development',
    description:
      'Successfully deployed DesignForge and Resume Bullet Generator.',
    links: [
      { label: 'DesignForge', href: 'https://design-forge-pied.vercel.app/' },
      {
        label: 'Resume Bullet Generator',
        href: 'https://resume-bullet-generator-three.vercel.app/',
      },
    ],
  },
]

export const CERTIFICATIONS_DATA = [
  {
    id: 'java-hackerrank',
    title: 'Java Certification',
    issuer: 'HackerRank',
  },
  {
    id: 'fullstack',
    title: 'Full-Stack Certification',
    issuer: null,
  },
  {
    id: 'genai-microsoft',
    title: 'Gen AI and AI Agents Certification',
    issuer: 'Microsoft',
  },
]

export const CONTACT_SECTION = {
  eyebrow: 'Contact',
  title: "Let's Connect",
  subtitle:
    "I'm open to software engineering opportunities and meaningful conversations about technology and development. Feel free to reach out.",
  email: 'shambhavi.tripathi656@gmail.com',
  mailto: 'mailto:shambhavi.tripathi656@gmail.com',
}

export const FOOTER_DATA = {
  name: 'Shambhavi Tripathi',
  tagline: 'Building thoughtful digital experiences through software engineering.',
}
