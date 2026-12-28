// All 4 projects are published and featured (visible on the site).
// Content is placeholder — owner has full details and will update each field before final launch.
// Fields marked [PLACEHOLDER] should be replaced with real, verified content.
// Never publish unsupported metrics, results or contribution claims.
// Keep `technologies` focused on the core stack shown on cards and quick facts.
// Dynamic groups in `src/data/skills.js` derive evidence links from `technologies`
// (and an optional `tools` array if added); algorithms/models belong in the overview or approach.

export const projects = [
  {
    slug: "eventlens",
    title: "EventLens",
    category: "AI / ML",
    shortDescription:
      "An intelligent event discovery platform powered by computer vision, clustering and personalised recommendations.", // [PLACEHOLDER — replace with your verified one-sentence outcome]
    description:
      "EventLens helps users discover, explore and personalise events through AI-driven visual analysis and intelligent clustering. [PLACEHOLDER — describe the actual problem, intended users and implemented solution in your own words.]",
    status: "in-progress", // [PLACEHOLDER — set to 'in-progress' or 'completed' based on actual status]
    published: true,
    featured: true,
    year: 2026, // [PLACEHOLDER — add the verified completion/project year, e.g. 2024]
    role: "i designed pipeline from photo upload to retrival using selfie by guests.",
    collaboration: "Individual Project",
    technologies: [
      "Python",
      "Streamlit",
      "FastAPI",
      "PostgreSQL",
      "pgvector",
      "Redis",
      "Celery",
      "scikit-learn",
    ],
    coverImage: null, // { src: "/images/projects/eventlens/cover.webp", alt: "...", caption: "..." }
    gallery: [],
    links: {
      github: "https://github.com/Prashant-tgm/EventLens", // [PLACEHOLDER — public GitHub repo URL, or null if private]
      demo:   null, // [PLACEHOLDER — live demo URL, or null]
      report: null,
      video:  null
    },
    caseStudy: {
      problem:
        "[PLACEHOLDER — What problem does EventLens solve? Who experiences it and why does it matter?]",
      contextOrUser:
        "[PLACEHOLDER — Who are the target users? What is the broader context?]",
      myContribution:
        "[PLACEHOLDER — What did you personally design, implement, test or analyse?]",
      approach:
        "End-to-end photo upload to guest selfie-retrieval pipeline combining RetinaFace, ArcFace, and DBSCAN for visual analysis and clustering.", // [PLACEHOLDER — expand with verified implementation rationale]
      architecture:
        "[PLACEHOLDER — Key components, data flow, model choices and reasons for important decisions.]",
      architectureImage: null,
      implementation:
        "[PLACEHOLDER — The most meaningful technical work. What was the hardest part?]",
      evaluation:
        "[PLACEHOLDER — Tests, metrics, observations or demonstrated capability — with dataset/split/context.]",
      results:
        "[PLACEHOLDER — What did the evaluation show? Use only verified numbers.]",
      limitations:
        "[PLACEHOLDER — Known gaps, constraints and what has not been implemented.]",
      learnings:
        "[PLACEHOLDER — Important lessons learned technically and professionally.]",
      futureWork:
        "[PLACEHOLDER — Realistic next steps — clearly labelled as future work, not completed features.]"
    },
    metrics: []
    // Example metric: { name: "Accuracy", value: "92%", context: "Evaluated on [dataset], [split], [method]" }
  },

  {
    slug: "frugal-agrokart",
    title: "Frugal Agrokart",
    category: "Engineering / Product",
    shortDescription:
      "A cost-conscious agricultural e-commerce prototype designed to connect small-scale farmers with affordable inputs and buyers.", // [PLACEHOLDER]
    description:
      "Frugal Agrokart addresses affordability and accessibility challenges in agricultural supply chains. [PLACEHOLDER — describe the actual problem, intended users and implemented solution.]",
    status: "completed", // [PLACEHOLDER]
    published: true,
    featured: true,
    year: null, // [PLACEHOLDER]
    role: "[PLACEHOLDER — your exact contribution]",
    collaboration: "[PLACEHOLDER — Individual / Team]",
    technologies: [], // [PLACEHOLDER]
    coverImage: null,
    gallery: [],
    links: { github: null, demo: null, report: null, video: null },
    caseStudy: {
      problem:        "[PLACEHOLDER]",
      contextOrUser:  "[PLACEHOLDER]",
      myContribution: "[PLACEHOLDER]",
      approach:       "[PLACEHOLDER]",
      architecture:   "[PLACEHOLDER]",
      architectureImage: null,
      implementation: "[PLACEHOLDER]",
      evaluation:     "[PLACEHOLDER]",
      results:        "[PLACEHOLDER]",
      limitations:    "[PLACEHOLDER]",
      learnings:      "[PLACEHOLDER]",
      futureWork:     "[PLACEHOLDER]"
    },
    metrics: []
  },

  {
    slug: "nifty50-investment-intelligence",
    title: "Data-Driven Investment Intelligence Using NIFTY-50 Market Data",
    category: "Data Science / ML",
    shortDescription:
      "A data-driven analysis and modelling pipeline for NIFTY-50 market data to surface investment signals and trend insights.", // [PLACEHOLDER]
    description:
      "This project applies machine learning and statistical analysis to NIFTY-50 historical market data to identify patterns and generate data-driven insights. [PLACEHOLDER — describe the actual dataset, research question and implemented analysis. Add a disclaimer: this is technical/educational research and does not constitute financial advice.]",
    status: "completed", // [PLACEHOLDER]
    published: true,
    featured: true,
    year: null, // [PLACEHOLDER]
    role: "[PLACEHOLDER — your exact contribution]",
    collaboration: "[PLACEHOLDER — Individual / Team]",
    technologies: [], // [PLACEHOLDER]
    coverImage: null,
    gallery: [],
    links: { github: null, demo: null, report: null, video: null },
    caseStudy: {
      problem:        "[PLACEHOLDER]",
      contextOrUser:  "[PLACEHOLDER — Note: technical/educational research; not financial advice.]",
      myContribution: "[PLACEHOLDER]",
      approach:       "[PLACEHOLDER]",
      architecture:   "[PLACEHOLDER]",
      architectureImage: null,
      implementation: "[PLACEHOLDER]",
      evaluation:     "[PLACEHOLDER — include dataset period, split and evaluation method]",
      results:        "[PLACEHOLDER — verified numbers with context only]",
      limitations:    "[PLACEHOLDER]",
      learnings:      "[PLACEHOLDER]",
      futureWork:     "[PLACEHOLDER]"
    },
    metrics: []
  },

  {
    slug: "steering-geometry-optimization",
    title: "Kinematic Modeling and Optimization of Steering Geometry",
    category: "Mechanical Engineering / Research",
    shortDescription:
      "Kinematic modelling and parametric optimization of vehicle steering geometry to reduce tyre scrub and improve handling.", // [PLACEHOLDER]
    description:
      "This research project develops a kinematic model of steering geometry, analyses Ackermann conditions and applies optimization to minimise tyre scrub and improve vehicle handling performance. [PLACEHOLDER — describe the actual engineering problem, model and analysis.]",
    status: "completed", // [PLACEHOLDER]
    published: true,
    featured: true,
    year: null, // [PLACEHOLDER]
    role: "[PLACEHOLDER — your exact contribution]",
    collaboration: "[PLACEHOLDER — Individual / Team / Research group]",
    technologies: [], // [PLACEHOLDER — e.g. MATLAB, Python, SolidWorks, ADAMS, etc.]
    coverImage: {
      src: "/images/projects/steering-geometry-optimization/image.png",
      alt: "Kinematic modelling and parametric optimization results for vehicle steering geometry",
      caption: "Kinematic analysis and parametric optimization of steering geometry",
    },
    gallery: [],
    links: { github: null, demo: null, report: null, video: null },
    caseStudy: {
      problem:        "[PLACEHOLDER — What steering geometry problem were you solving?]",
      contextOrUser:  "[PLACEHOLDER — Context: vehicle type, competition, research lab, etc.]",
      myContribution: "[PLACEHOLDER]",
      approach:       "[PLACEHOLDER — Model, assumptions, optimization method]",
      architecture:   "[PLACEHOLDER — Model structure, key parameters, simulation/analysis setup]",
      architectureImage: null,
      implementation: "[PLACEHOLDER]",
      evaluation:     "[PLACEHOLDER — Validation approach, test conditions, results]",
      results:        "[PLACEHOLDER — Verified engineering results with units and context]",
      limitations:    "[PLACEHOLDER]",
      learnings:      "[PLACEHOLDER]",
      futureWork:     "[PLACEHOLDER]"
    },
    metrics: []
  }
];

// Selectors used by Next.js pages
export const publishedProjects = projects.filter((p) => p.published);
export const featuredProjects  = projects.filter((p) => p.published && p.featured);
