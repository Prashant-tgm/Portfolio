#  Personal Portfolio

### A personal space for projects, experiments, engineering and ideas.

A modern, project-first portfolio built to showcase my work across **AI/ML, Software Engineering and Technical Research**.

The repository contains the complete website source code, project content, assets, design specifications and development documentation.

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-App%20Router-black?logo=next.js" />
  <img src="https://img.shields.io/badge/React-UI-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Tailwind-CSS-06B6D4?logo=tailwindcss&logoColor=white" />
  <img src="https://img.shields.io/badge/Deployment-Vercel-black?logo=vercel" />
  <img src="https://img.shields.io/badge/Repository-Private-blue" />
</p>

> 🚧 **Status:** Under Development  
> 🔒 **Source code:** Private GitHub Repository  
> 🌐 **Deployment:** Vercel

---

## ✨ About the Project

This portfolio is being developed as a professional platform to present technical projects, engineering work, research, skills and achievements.

The focus is on demonstrating **what I build, how I build it, the technical decisions behind it, and the problems I solve.**

### Goals

- Showcase selected AI/ML and software engineering projects.
- Present detailed technical case studies.
- Highlight practical engineering and problem-solving skills.
- Organize projects, skills, experience and achievements.
- Maintain a fast, responsive and accessible experience.
- Make website content easy to update without modifying reusable UI components.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|:---|:---|
| **Next.js** | Application framework and routing |
| **React** | Component-based UI development |
| **JavaScript** | Primary programming language |
| **Tailwind CSS** | Styling and responsive layouts |
| **shadcn/ui** | Reusable UI components |
| **Motion** | Animations and interactions |
| **Lucide React** | Icons |
| **MDX** | Optional detailed project case studies |
| **Git & GitHub** | Version control |
| **Vercel** | Deployment and hosting |

---

## 🧩 Featured Projects

The initial project collection includes:

| Project | Focus | Status |
|:---|:---|:---|
| **EventLens** | AI/ML · Computer Vision · Software | 📝 Content pending |
| **Frugal Agrokart** | Frugal Innovation · Engineering | 📝 Content pending |
| **Investment Intelligence** | Data Science · NIFTY-50 · ML | 📝 Content pending |
| **Steering Geometry Optimization** | Mechanical Engineering · Computational Modelling | 📝 Content pending |

*Detailed descriptions, screenshots, architecture diagrams, results and project links will be added as each case study is prepared.*

---

## 🏗️ Project Architecture

The website follows a modular, content-driven architecture.

```text
portfolio/
│
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── certificates/
│   └── resume.pdf
│
├── src/
│   ├── app/                 # Pages and routing
│   ├── components/          # Reusable UI components
│   ├── data/                # Portfolio content
│   └── styles/              # Global styling
│
├── docs/                    # Project documentation
│   ├── PRD.md
│   ├── DESIGN.md
│   ├── TECH_STACK.md
│   ├── CONTENT_MODEL.md
│   └── DEPLOYMENT.md
│
├── package.json
├── package-lock.json
├── next.config.mjs
└── README.md
```

*The structure is the intended architecture; directory names may differ slightly depending on the actual Next.js setup.*

### Content-Driven Design

Website content is maintained separately from UI components.

```text
src/data/
├── profile.js
├── projects.js
├── skills.js
├── experience.js
└── achievements.js
```

Adding a project should be as simple as:

1. Adding its information to `projects.js`.
2. Uploading its images to `public/images/projects/`.
3. Adding a case study when applicable.
4. Committing and pushing the changes.

Reusable components handle the rendering automatically.

No database or admin dashboard is required initially.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Prashant-tgm/Portfolio.git
```

### 2. Navigate to the project

```bash
cd Portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** to view the website.

Changes are automatically reflected by the Next.js development server.

---

## 📜 Available Commands

| Command | Description |
|:---|:---|
| `npm run dev` | Start development server |
| `npm run build` | Create production build |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint (if configured in package.json) |

---

## 🔄 Development Workflow

The repository uses Git for version control and Vercel for deployment.

```text
       LOCAL DEVELOPMENT
               │
               ▼
       PRIVATE GITHUB REPO
               │
               ▼
         VERCEL BUILD
               │
               ▼
       PUBLIC PORTFOLIO
```

### Git workflow

```bash
# Check changes
git status

# Stage changes
git add .

# Commit changes
git commit -m "feat: update portfolio projects"

# Push to GitHub
git push origin main
```

Changes pushed to the connected production branch trigger an automatic Vercel deployment.

---

## 🎨 Design Principles

The interface will follow these principles:

- **Minimal:** Keep the interface clean and focused.
- **Project-first:** Give technical work the highest priority.
- **Responsive:** Support mobile, tablet and desktop.
- **Accessible:** Maintain readable typography, contrast and navigation.
- **Consistent:** Use reusable components and design tokens.
- **Purposeful motion:** Use subtle animations without compromising performance.

---

## 🗺️ Development Roadmap

- [ ] Initial Next.js project setup
- [ ] Configure Tailwind CSS and UI components
- [ ] Establish design system and typography
- [ ] Build responsive navigation and layout
- [ ] Develop homepage and introduction
- [ ] Build project listing and reusable project cards
- [ ] Implement individual project case studies
- [ ] Add About and Skills sections
- [ ] Add Experience and Contact sections
- [ ] Integrate assets and resume
- [ ] Improve SEO, accessibility and performance
- [ ] Deploy through Vercel
- [ ] Final cross-device testing

---

## 📚 Project Documentation

Detailed planning and implementation references are maintained in the `docs/` directory.

| Document | Description |
|:---|:---|
| `PRD.md` | Product requirements and scope |
| `DESIGN.md` | Design system and interface guidelines |
| `DECISIONS_LOG.md` | Architecture and product decisions |
| `TECH_STACK.md` | Technology choices |
| `CONTENT_MODEL.md` | Content structure and data definitions |
| `DEPLOYMENT.md` | Deployment instructions |
| `ROADMAP.md` | Development plan |
| `LAUNCH_CHECKLIST.md` | Pre-launch verification |

---

## 🔐 Security & Repository Notes

- This repository is private; the deployed website is public.
- Never commit API keys, passwords or private credentials.
- Keep environment variables in `.env.local`.
- Do not expose confidential documents or personal information through public website assets.
- Commit `package.json`, `package-lock.json` and project configuration files.
- Keep project claims and published content accurate and verifiable.

---

<div align="center">

### Built with curiosity. Driven by engineering.

**Personal Portfolio · 2026**

*Turning ideas into practical solutions.*

<<<<<<< HEAD
</div>
=======
</div>
>>>>>>> 23653ab96870fe5b145a3a7c9973c3bb27ff5af2
