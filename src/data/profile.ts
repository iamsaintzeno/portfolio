export const profile = {
  fullName: 'Rushikesh Surose',
  displayName: 'Rushikesh',
  direction: 'Applied AI & Backend Engineering',
  introduction: "I'm a computer engineering student who enjoys understanding how software works and building practical, reliable systems.",
  about: 'I’m a second-year computer engineering student in Pune. I explore backend systems and applied AI by building tools like Document Analyzer, which summarizes documents locally.',
  availability: 'Open to opportunities',
  education: {
    degree: 'B.Tech in Computer Engineering',
    institution: 'AISSMS Institute of Information Technology, Pune',
    cgpa: 9.35,
    // Expected year supplied in the portfolio brief.
    expectedGraduationYear: 2029,
  },
  experience: {
    organization: 'CampusCode',
    role: 'Frontend Developer · Present',
    summary: 'Contributing to the development of CampusCode\'s student platform, building responsive interfaces, improving navigation, and refining the student dashboard experience.',
  },
  // Snapshot from the résumé, independent of current profile totals.
  resumeDate: 'December 2026',
  achievements: {
    leetCode: { solved: 85, rating: 1440 },
    hackathon: { name: 'IEEE SYNAPSE 2026', rank: 9, entries: 83 },
  },
  location: 'Pune, Maharashtra, India',
  interests: ['Applied AI', 'Backend engineering', 'Frontend development', 'Problem-solving'],
  links: {
    github: 'https://github.com/iamsaintzeno',
    leetCode: 'https://leetcode.com/u/rushisurose-18',
    takeUForward: 'https://takeuforward.org/profile/rushisurose18',
    portfolio: 'https://portfolio-lime-xi-xdhmcoh9a7.vercel.app/',
    linkedIn: 'https://www.linkedin.com/in/rushikesh-surose-44a651391/',
    x: { url: 'https://x.com/RushiSurose', username: '@RushiSurose' },
    email: 'rushisurose83@gmail.com',
    dsaTracker: 'https://github.com/iamsaintzeno/DSA-Cpp-Tracker',
  },
  resume: {
    fileName: 'Rushikesh Surose - Resume (2026 - DEC).pdf',
    previousLink: 'https://drive.google.com/file/d/1XKWb7VWAnAaanbwNKi_Cuig4HXi-IxOD/view?usp=sharing',
  },
} as const;
