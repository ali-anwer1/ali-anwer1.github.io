/**
 * Central Portfolio Configuration
 * -------------------------------
 * Edit this file to update profile details, curate which GitHub repositories
 * appear on the site, adjust language/stack items, or enable contact links later.
 */
export const portfolioConfig = {
  profile: {
    name: "Aliuddin Anwer",
    githubHandle: "ali-anwer1",
    githubUrl: "https://github.com/ali-anwer1",
    brandPrompt: "~/ali-anwer1",
    role: "Electrical & Computer Systems Engineer",
    bio: "I build software, and other things too occasionally.",
  },

  projects: {
    // Maximum number of repository cards displayed in the Projects grid.
    maxDisplayed: 3,

    // PICK-AND-CHOOSE CURATION:
    // - Leave empty (`[]`) to automatically show the 3 latest populated, non-fork repos.
    // - Add exact repository names here to pin and order them manually, e.g.:
    //   featuredRepos: [
    //     "Local-Chatbot",
    //     "Outlook-Drafting-Automation-",
    //     "Product-Compliance-Spreadsheet-Maker",
    //   ],
    featuredRepos: [],

    // Repositories listed here are excluded from automatic selection.
    hiddenRepos: ["rars", "ali-anwer1.github.io"],

    // OPTIONAL PER-REPO OVERRIDES:
    // Override a repository's displayed title or description without editing GitHub:
    // repoOverrides: {
    //   "Local-Chatbot": {
    //     title: "Local AI Chatbot",
    //     description: "Privacy-first chat interface powered by locally hosted LLMs.",
    //   },
    // },
    repoOverrides: {},
  },

  // Graceful fallback snapshot used if the GitHub API rate limit is hit or offline.
  fallbackRepos: [
    {
      name: "Product-Compliance-Spreadsheet-Maker",
      description:
        "A program designed to review products of a certain category and grade them based on a client's needs",
      language: "Python",
      stargazers_count: 0,
      pushed_at: "2026-11-28T05:35:56Z",
      homepage: null,
      html_url:
        "https://github.com/ali-anwer1/Product-Compliance-Spreadsheet-Maker",
      fork: false,
      size: 1439,
    },
    {
      name: "Local-Chatbot",
      description:
        "Chatbot powered by locally hosted models on a user's device",
      language: "Python",
      stargazers_count: 0,
      pushed_at: "2026-11-11T08:02:35Z",
      homepage: null,
      html_url: "https://github.com/ali-anwer1/Local-Chatbot",
      fork: false,
      size: 875,
    },
    {
      name: "Outlook-Drafting-Automation-",
      description:
        "A python project intended to automate the drafting of an Outlook email daily",
      language: "Python",
      stargazers_count: 0,
      pushed_at: "2026-10-01T09:40:49Z",
      homepage: null,
      html_url: "https://github.com/ali-anwer1/Outlook-Drafting-Automation-",
      fork: false,
      size: 79,
    },
  ],

  stack: [
    {
      name: "Python",
      level: "Primary focus",
      isPrimary: true,
      color: "#3572A5",
      note: "Workflow automation, local LLM tooling, data processing, and CLI utilities.",
    },
    {
      name: "JavaScript",
      level: "Familiar",
      isPrimary: false,
      color: "#f1e05a",
      note: "Interactive web interfaces, modern browser APIs, and lightweight tooling.",
    },
    {
      name: "C",
      level: "Familiar",
      isPrimary: false,
      color: "#555555",
      note: "Low-level systems fundamentals, memory layout, and embedded programming.",
    },
  ],

  // CONTACT PLACEHOLDERS (currently hidden from UI):
  // 1. Uncomment the fields you want to expose below.
  // 2. Uncomment the corresponding JSX block in `src/components/Footer.jsx`.
  contact: {
    // email: "ali.anwer@example.com",
    linkedin: "https://www.linkedin.com/in/aliuddin-anwer/",
    // resumeUrl: "/resume.pdf",
  },
};
