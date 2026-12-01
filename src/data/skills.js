// Prashant Jatav — verified skill groups.
// Each skill record connects to at least one real project slug listed in projects.js.
// Only add skills you can confidently discuss and that are evidenced by actual project work.

export const skillGroups = [
  {
    title: "Programming Languages",
    skills: [
      { name: "Python",       evidenceProjects: ["eventlens", "nifty50-investment-intelligence", "frugal-agrokart"] },
      { name: "C++",          evidenceProjects: ["steering-geometry-optimization"] },
      { name: "JavaScript",   evidenceProjects: ["frugal-agrokart", "eventlens"] },
      { name: "SQL",          evidenceProjects: ["frugal-agrokart"] },
      { name: "MATLAB",       evidenceProjects: ["steering-geometry-optimization"] },
    ],
  },
  {
    title: "AI / Machine Learning",
    skills: [
      { name: "Computer Vision",   evidenceProjects: ["eventlens"] },
      { name: "Semantic Search",   evidenceProjects: ["eventlens"] },
      { name: "scikit-learn",      evidenceProjects: ["nifty50-investment-intelligence"] },
      { name: "Pandas / NumPy",    evidenceProjects: ["nifty50-investment-intelligence", "eventlens"] },
      { name: "Recommendation Systems", evidenceProjects: ["eventlens"] },
      { name: "Data Modelling",    evidenceProjects: ["nifty50-investment-intelligence"] },
    ],
  },
  {
    title: "Web & Software Engineering",
    skills: [
      { name: "React",             evidenceProjects: ["frugal-agrokart"] },
      { name: "Next.js",           evidenceProjects: ["frugal-agrokart"] },
      { name: "Node.js",           evidenceProjects: ["frugal-agrokart"] },
      { name: "Streamlit",         evidenceProjects: ["eventlens", "nifty50-investment-intelligence"] },
      { name: "FastAPI",           evidenceProjects: ["eventlens"] },
      { name: "REST APIs",         evidenceProjects: ["eventlens", "frugal-agrokart"] },
    ],
  },
  {
    title: "Data & Analysis Tools",
    skills: [
      { name: "Jupyter Notebooks", evidenceProjects: ["nifty50-investment-intelligence"] },
      { name: "Matplotlib / Seaborn", evidenceProjects: ["nifty50-investment-intelligence"] },
      { name: "PostgreSQL",        evidenceProjects: ["frugal-agrokart"] },
      { name: "Git / GitHub",      evidenceProjects: ["eventlens", "frugal-agrokart"] },
    ],
  },
  {
    title: "Engineering & Research",
    skills: [
      { name: "Kinematic Modelling",    evidenceProjects: ["steering-geometry-optimization"] },
      { name: "Parametric Optimization",evidenceProjects: ["steering-geometry-optimization"] },
      { name: "Technical Writing",      evidenceProjects: ["steering-geometry-optimization", "nifty50-investment-intelligence"] },
    ],
  },
];

// Example skill record format:
// { name: "Python", evidenceProjects: ["eventlens"], note: "Used for data pipelines and ML modelling" }
