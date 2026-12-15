export interface EducationEntry {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  detail: string;
}

export const PROFILE = {
  availability: 'Open to Internships & Remote Opportunities',
  name: 'Roshan Jagdesh',
  role: 'BS Computer Science Student · FAST-NUCES Peshawar',
  graduation: '2023–Present',
  location: 'Peshawar, Pakistan',
  coordinates: '34.0151° N, 71.5249° E',
  email: 'roshanbheel160@gmail.com',
  githubEmail: 'roshanjagdesh13@gmail.com',
  phone: '+92 341 3467134',
  githubUsername: 'roshanjagdesh13',
  githubUrl: 'https://github.com/roshanjagdesh13',
  linkedinUrl: 'https://www.linkedin.com/in/roshan-jagdesh/',
  cvPath: import.meta.env.BASE_URL + 'Roshan_Jagdesh_CV.pdf',
  photoPath: import.meta.env.BASE_URL + 'profile.webp',
  headline: 'Engineering intelligent systems from telemetry to full-stack.',
  subheadline:
    'Computer Science undergraduate at FAST-NUCES Peshawar building AI-powered risk engines, civic-tech platforms, secure backends, and interactive 3D software.',
  summaryFromCV:
    'Strong programming foundation in C, C++, Java, and Python with hands-on experience building independent AI-powered systems, full-stack applications, and relational database platforms on Linux and modern web stacks.',
  aboutParagraphs: [
    'I am a Computer Science undergraduate at FAST National University (FAST-NUCES), Peshawar Campus (2023–Present), grounded in core systems and programming fundamentals across C, C++, Java, and Python.',
    'My work spans practical software systems: from training machine-learning models to score banking transaction risk and classify Cherenkov gamma-ray telescope showers, to building SQL-backed web platforms, Java desktop architectures, and Flutter mobile development kits.',
    'Outside coursework in Operating Systems, Database Systems, Computer Networks, and Artificial Intelligence, I explore cybersecurity engineering, WebXR 3D graphics, competitive programming on Codeforces and LeetCode, and space technology applications.',
  ],
  education: [
    {
      degree: 'BS Computer Science',
      institution: 'FAST National University (FAST-NUCES)',
      location: 'Peshawar, Pakistan',
      duration: '2023 – Present',
      detail:
        'Coursework: Data Structures, OOP, Database Systems, Operating Systems, Artificial Intelligence, Computer Networks, Software Engineering, Software Design & Architecture.',
    },
    {
      degree: 'Intermediate (Pre-Engineering / FSc)',
      institution: 'Government Boys Degree College',
      location: 'Mithi, Sindh',
      duration: '2021 – 2023',
      detail: 'Completed higher secondary education with strong analytical and mathematics foundations.',
    },
    {
      degree: 'Matriculation (Science)',
      institution: 'South City High School',
      location: 'Mithi, Sindh',
      duration: '2019 – 2021',
      detail: 'Completed secondary schooling in science.',
    },
  ] satisfies EducationEntry[],
};
