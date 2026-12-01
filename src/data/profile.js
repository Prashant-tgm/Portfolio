// Replace placeholder values with real data before publishing.
// Fields marked [PLACEHOLDER] must be updated by owner before launch.

export const profile = {
  name: "Prashant Jatav",

  // Editable role label shown in nav/hero — pick or refine from the 3 drafts below.
  // Draft A: "AI/ML Engineer & Software Developer"
  // Draft B: "Building Practical AI Systems & Software Solutions"
  // Draft C: "Applied AI · Software Engineering · Data Science"
  headline: "AI/ML Engineer & Software Developer", // [OWNER: pick Draft A, B or C, or write your own]

  // 1-sentence positioning statement shown in the hero — 3 options drafted, pick one or rewrite.
  // Draft A: "I build practical AI/ML systems and software solutions — turning data, algorithms and engineering ideas into tools that work."
  // Draft B: "I engineer end-to-end AI/ML applications and software systems, with a focus on turning technical ideas into real, working solutions."
  // Draft C: "I apply machine learning, data science and software engineering to build practical tools — from intelligent applications to data-driven insights."
  positioningStatement:
    "I build practical AI/ML systems and software solutions — turning data, algorithms and engineering ideas into tools that work.", // [OWNER: confirm or rewrite]

  // 1–2 lines for the homepage hero.
  intro:
    "Mechanical Engineering undergraduate with a focus on AI/ML, applied software and data-driven engineering. I turn technical ideas into working systems.", // [PLACEHOLDER — rewrite in your voice]

  // Short professional story for the About page and Home narrative.
  about:
    "I am a Mechanical Engineering undergraduate interested in building practical AI/ML applications, software systems and data-driven tools. My work spans computer vision, predictive modelling, full-stack development and mechanical engineering research. I am driven by turning technical ideas into real, working solutions that solve concrete problems.",

  education: {
    institution: "IIT Roorkee", // [PLACEHOLDER]
    program: "Mechanical Engineering", // [PLACEHOLDER]
    dates: "2024-2028", // [PLACEHOLDER]
    summary: "" // optional — a brief note such as CGPA, specialisation or relevant coursework
  },

  // Contact
  email: "Prashant.etech@gmail.com", // [PLACEHOLDER — your public professional email]

  location: "", // leave empty if you do not want to publish your location

  // Professional / social links
  socialLinks: {
    github:    "https://github.com/Prashant-tgm",    // [PLACEHOLDER]
    linkedin:  "https://www.linkedin.com/in/prashant-jatav-iitr/", // [PLACEHOLDER]
    instagram: "https://www.instagram.com/prashant_j_1729/",   // [PLACEHOLDER — only if used professionally]
    other: null
  },

  // Competitive programming and data-science community profiles
  codingProfiles: {
    codeforces: "https://codeforces.com/profile/Prashant_tgm", // [PLACEHOLDER]
    codechef:   "https://www.codechef.com/users/prashant_tgm", // [PLACEHOLDER]
    leetcode:   "https://leetcode.com/u/Prashant-tgm/",           // [PLACEHOLDER]
    kaggle:     "https://www.kaggle.com/prashant75",         // [PLACEHOLDER]
  },

  // Resume PDF — place the file at public/resume.pdf and set this path.
  resumePath: "/public/Resume.pdf" // set to null if no resume is ready yet
};
