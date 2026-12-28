// Prashant Jatav — skill group definitions.
// Dynamic groups (Programming Languages, Frameworks & Libraries) derive their
// active skills and evidenceProjects automatically from published projects'
// `technologies` (and optional `tools`) arrays in `src/data/projects.js`.
// Static groups (Tools & Platforms) are maintained directly here as shared
// workflow tools used across projects.

export const skillGroups = [
  {
    title: "Programming Languages",
    dynamic: true,
    skills: [
<<<<<<< HEAD
      { name: "Python" },
      { name: "C++", aliases: ["cpp"] },
      { name: "JavaScript", aliases: ["js"] },
      { name: "SQL" },
      { name: "MATLAB" },
=======
      { name: "Python",       evidenceProjects: ["eventlens", "nifty50-investment-intelligence"] },
      { name: "C++",          evidenceProjects: ["DSA"] },
      { name: "JavaScript",   evidenceProjects: ["Portfolio", "eventlens"] },
      { name: "SQL",          evidenceProjects: ["eventlens"] },
      { name: "MATLAB",       evidenceProjects: ["steering-geometry-optimization"] },
>>>>>>> 34ffe766208d1ef5ae74b5e0284edff07a7921e8
    ],
  },
  {
    title: "Frameworks & Libraries",
    dynamic: true,
    skills: [
      { name: "React", aliases: ["reactjs", "react.js"] },
      { name: "Next.js", aliases: ["nextjs"] },
      { name: "FastAPI" },
      { name: "Streamlit" },
      { name: "TensorFlow", aliases: ["tf"] },
      { name: "scikit-learn", aliases: ["sklearn"] },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "OpenCV", aliases: ["cv2"] },
    ],
  },
  {
    title: "Tools & Platforms",
    dynamic: false,
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Linux" },
      { name: "CMake" },
      { name: "VS Code" },
      { name: "Jupyter" },
      { name: "Vercel" },
    ],
  },
];
