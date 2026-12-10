/* =====================================================================
   THIS IS THE ONLY FILE YOU NEED TO EDIT.

   - Anything marked  sample: true  shows a small dashed "SAMPLE" tag on the site.
     Replace the text with your real details, then DELETE the  sample: true  part.
   - To remove a whole section, set its list to []  (e.g. hobbies: []).
   - Icons are Google "Material Symbols" names: https://fonts.google.com/icons
   ===================================================================== */

window.DATA = {

  profile: {
    name: "B.M Nafizur Rahman",
    title: "Computer Science Student",
    status: "Open to learning & collaboration",
    tagline: "Computer Science student at BRAC University.",
    intro: "Computer Science student at BRAC University who loves solving problems, designing databases and building things for the web.",
    aboutHeadline: "Who's behind the code",
    aboutTitle: "A little about me",
    aboutParagraphs: [
      "I'm a Computer Science student at BRAC University. I enjoy turning problems into clean, working solutions, whether that's an algorithm on Codeforces, a database schema or a small web app.",
      "I'm always keen to learn new technologies, work with other people and take on new challenges."
    ],
    badgeText: "BRAC UNIVERSITY • COMPUTER SCIENCE • ",
    photo: "photo.png",
    email: "b.m.nafiz.r10@gmail.com",
    contactHeadline: "Let's build something together.",
    contactText: "Have a question, an idea or an opportunity? My inbox is open."
  },

  socials: [
    { label: "LinkedIn",   url: "https://www.linkedin.com/in/b-m-nafizur-rahman-9896ab275/", icon: "badge" },
    { label: "GitHub",     url: "https://github.com/BM-Nafizur-Rahman",                       icon: "code" },
    { label: "Codeforces", url: "https://codeforces.com/profile/Nafiz_Rahman07",             icon: "terminal" },
    { label: "Email",      url: "mailto:b.m.nafiz.r10@gmail.com",                             icon: "mail" }
  ],

  /* Words that scroll across the colored ticker strip */
  keywords: ["Problem Solving", "Algorithms", "Databases", "Web Development", "Competitive Programming", "Clean Code", "Always Learning"],

  /* The blue "Currently exploring" box in About */
  now: ["Data structures & algorithms", "Database design with MySQL", "Building this portfolio"],

  /* Quick fact tiles in About */
  facts: [
    { icon: "school",       label: "University", value: "BRAC University" },
    { icon: "computer",     label: "Department", value: "Computer Science" },
    { icon: "history_edu",  label: "College",    value: "Cantonment College Jashore" },
    { icon: "terminal",     label: "Codeforces", value: "Nafiz_Rahman07" }
  ],

  /* "What I do" cards */
  focus: [
    { icon: "account_tree", title: "Problem Solving & Algorithms", description: "Breaking hard problems into clear steps and writing efficient code for them.", sample: true },
    { icon: "database",     title: "Database Design",              description: "Modelling data with ER/EER diagrams and writing SQL that answers real questions.", sample: true },
    { icon: "web",          title: "Web Development",              description: "Building clean, responsive pages and small full-stack apps.", sample: true },
    { icon: "groups",       title: "Teamwork & Learning",          description: "Collaborating on projects and picking up new tools quickly.", sample: true }
  ],

  education: [
    {
      school: "BRAC University",
      degree: "Bachelor of Science in Computer Science",
      location: "Dhaka, Bangladesh",
      period: "20XX – Present",
      status: "Present",
      courses: ["Database Systems", "Add your favorite courses"],
      sample: true
    },
    {
      school: "Cantonment College Jashore",
      degree: "Higher Secondary Certificate (HSC)",
      location: "Jashore, Bangladesh",
      period: "20XX – 20XX",
      status: "Completed",
      sample: true
    }
  ],

  experience: [
    {
      role: "Your Role (internship, part-time, volunteer)",
      org: "Organization name",
      location: "City, Country",
      period: "Month 20XX – Present",
      status: "Present",
      description: "One or two lines about what you did and what you learned.",
      points: ["Something you built or improved", "A result you're proud of"],
      sample: true
    }
  ],

  projects: [
    {
      title: "Personal Portfolio Website",
      type: "Web",
      icon: "web",
      year: "2026",
      description: "This site: a responsive, dark-mode-ready portfolio driven by a single content file.",
      tech: ["HTML", "CSS", "JavaScript"],
      url: "https://github.com/BM-Nafizur-Rahman",
      linkLabel: "View on GitHub"
    },
    {
      title: "House Rent Database",
      type: "Database",
      icon: "home_work",
      year: "20XX",
      description: "A PHP and database project for managing house rentals. Edit this description to say what it does.",
      tech: ["PHP", "MySQL"],
      url: "https://github.com/BM-Nafizur-Rahman/house_rent_db",
      linkLabel: "View on GitHub"
    },
    {
      title: "Library Management Database",
      type: "Database",
      icon: "local_library",
      year: "2026",
      description: "A relational database for books, members and loans, with joins that answer questions like who has what and what is overdue.",
      tech: ["MySQL", "SQL", "Joins"],
      url: "https://github.com/BM-Nafizur-Rahman",
      sample: true
    },
    {
      title: "Fuel Station Management System",
      type: "Design",
      icon: "local_gas_station",
      year: "2026",
      description: "An EER diagram covering admin, users, accounts and payments for a fuel station.",
      tech: ["EER Diagram", "Database Design"],
      url: "https://github.com/BM-Nafizur-Rahman",
      sample: true
    },
    {
      title: "Your Next Project",
      type: "Idea",
      icon: "lightbulb",
      year: "2026",
      description: "Replace this card with something you've built: a game, an app, an algorithm visualizer.",
      tech: ["Your", "Tech", "Stack"],
      sample: true
    }
  ],

  skills: [
    { group: "Programming Languages", icon: "terminal", items: ["C", "C++", "Python", "Java", "PHP", "SQL"], sample: true },
    { group: "Web",                   icon: "public",   items: ["HTML", "CSS", "JavaScript"], sample: true },
    { group: "Databases",             icon: "database", items: ["MySQL", "ER / EER Modelling"], sample: true },
    { group: "Tools",                 icon: "handyman", items: ["Git", "GitHub", "VS Code"], sample: true }
  ],

  coding: [
    { platform: "Codeforces", handle: "Nafiz_Rahman07", url: "https://codeforces.com/profile/Nafiz_Rahman07", note: "Practicing algorithms and taking part in contests." },
    { platform: "LeetCode",   handle: "your-username",  url: "https://leetcode.com/", note: "Add your handle, or delete this card.", sample: true }
  ],

  research: [
    { title: "Your research idea or thesis topic", status: "Ongoing", description: "Describe the problem, your approach and what you hope to find.", sample: true }
  ],

  achievements: [
    { title: "Contest participation", description: "Add a contest you took part in, with the rank or year.", icon: "military_tech", sample: true },
    { title: "Academic recognition", description: "Dean's list, scholarship or similar.", icon: "emoji_events", sample: true },
    { title: "Project milestone", description: "A project that got used, shared or praised.", icon: "rocket_launch", sample: true }
  ],

  certifications: [
    { title: "Certificate name", issuer: "Coursera / Platform", year: "2026", url: "", sample: true },
    { title: "Another certificate", issuer: "Issuer", year: "2026", url: "", sample: true }
  ],

  activities: [
    { text: "Member of a university club or society", icon: "groups", sample: true },
    { text: "Took part in a hackathon, workshop or seminar", icon: "event", sample: true },
    { text: "Volunteering or community work", icon: "volunteer_activism", sample: true }
  ],

  /* Family gallery: add image paths (e.g. "family/photo-1.jpg"), captions and dates here. */
  familyGallery: [],

  hobbies: [
    { title: "Movies & Series", icon: "movie", description: "Write a line about what you watch.", genres: ["Thriller", "Sci-Fi"], links: [], sample: true },
    { title: "Video Games", icon: "sports_esports", description: "Write a line about what you play.", genres: ["Action", "RPG"], links: [], sample: true },
    { title: "Reading", icon: "menu_book", description: "Write a line about what you read.", genres: ["Tech", "Fiction"], links: [], sample: true }
  ]
};
