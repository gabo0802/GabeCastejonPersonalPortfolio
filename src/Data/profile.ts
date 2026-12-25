// All of the site's prose lives here — edit this file, not the components.
// Everything below is your original wording from the previous site, moved
// here verbatim. Lines marked TODO are ones you said you want to rewrite or
// that are out of date.
//
// Experiences, projects and skills come from the backend repo's data/*.json.
// The hero's "current role" pill shows the experience whose timeframe says
// "Present", and is hidden when there isn't one.

export type EducationEntry = {
  degree: string;
  honors?: string;
  school: string;
  detail?: string;
  timeframe: string;
};

export type InvolvementEntry = {
  org: string;
  roles: string;
};

type SectionCopy = {
  eyebrow: string;
  title: string;
  /** Optional sub-heading; omitted when empty. */
  description?: string;
};

export const profile = {
  name: "Gabriel Castejon",
  location: "Orlando, FL",
  email: "gabriel.castejon0802@gmail.com",
  links: {
    github: "https://github.com/gabo0802",
    linkedin: "https://www.linkedin.com/in/gabriel-castejon/",
  },

  hero: {
    greeting: "Hi, I'm Gabe",
    tagline: "Incoming Software Engineer @ Foundation Health",
    bullets: [
      "Previously a Software Engineer at EA SPORTS, working on live-content tools and game modes for Madden NFL and College Football",
      "Graduate from the University of Florida 🐊 with a Computer Science Major and Business Administration and Economics Minors",
      "Prev SWE Intern @ Google and Electronic Arts",
      "ColorStack and SHPE Member, HSF Scholar",
      "Mostly full stack, from React and TypeScript to C++ game servers, see some of what I've worked with below ~",
    ],
    /** Organisations listed under the hero. */
    previously: ["Electronic Arts", "Google", "CodePath", "ColorStack"],
  },

  about: [
    "I'm a software engineer joining Foundation Health in January 2027. Before that, I spent a year and a half at EA SPORTS, contributing to College Football 26, College Football 27, and Madden NFL 27. I started on the College Football Modes team while completing the EA SPORTS Academy, then moved to American Football Live Tools in early 2026, where I built tools that help content designers and QA create and test Ultimate Team content. I was also nominated for Rookie of the Year at our studio.",
    "Earlier, I interned with EA's Football SHIELD team after interviewing as an HSF Scholar, and later with Google on the Cloud Storage Encryption team.",
    "I graduated from the University of Florida with a bachelor's degree in Computer Science and minors in Business Administration and Economics. At UF, I served as a Tech Fellow for CodePath, was a founding E-Board member of UF's ColorStack chapter, later became Vice President and National Chapter Ambassador, and conducted undergraduate research applying AI to predict microstructure grain growth in materials science.",
    "I've remained actively involved with the Hispanic Scholarship Fund, attending the HSF STEM Summit as a Scholar in 2023, Mentor-in-Training in 2024, and Mentor in 2025. Currently, I also serve as an Advisory Council Member in Orlando.",
  ],

  education: [
    {
      degree: "Bachelor's Degree",
      honors: "Magna Cum Laude",
      school: "University of Florida",
      detail: "Computer Science, minors in Business Administration and Economics",
      timeframe: "2021 – 2025",
    },
    {
      degree: "Associate Degree",
      honors: "Highest Honors",
      school: "Broward College",
      timeframe: "2017 – 2021",
    },
    {
      degree: "High School",
      honors: "Valedictorian",
      school: "Charles W. Flanagan",
      timeframe: "2017 – 2021",
    },
  ] as EducationEntry[],

  // Pulled from your About paragraph; reword freely.
  involvement: [
    {
      org: "Hispanic Scholarship Fund",
      roles: "Scholar (2023), Mentor-in-Training (2024), Mentor (2025), Advisory Council Member in Orlando",
    },
    {
      org: "ColorStack",
      roles: "Founding E-Board member at UF, Vice President, National Chapter Ambassador",
    },
    { org: "CodePath", roles: "Tech Fellow" },
    { org: "SHPE", roles: "Member" },
  ] as InvolvementEntry[],

  // Section headings. Titles are your originals; add a description to show a
  // sub-heading under any of them.
  sections: {
    experience: { eyebrow: "Experience", title: "My Journey" } as SectionCopy,
    selectedWork: { eyebrow: "Projects", title: "My Latest Projects" } as SectionCopy,
    skills: {
      eyebrow: "Skills",
      title: "Languages & Tools",
      description: "A snapshot of some of the languages and tools I work with most.",
    } as SectionCopy,
    contact: { eyebrow: "Contact", title: "Feel Free to Contact Me!" } as SectionCopy,
    projectsPage: {
      eyebrow: "Projects",
      title: "My Personal Portfolio",
      description:
        "This is a compilation of some of my favorite projects that I've contributed to. Feel free to take a look at these:",
    } as SectionCopy,
    about: { eyebrow: "About", title: "About Gabe..." } as SectionCopy,
    resume: { eyebrow: "Resume", title: "Resume Preview" } as SectionCopy,
  },
};
