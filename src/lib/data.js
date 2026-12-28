import fs from "node:fs";
import path from "node:path";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skillGroups } from "@/data/skills";
import { experience } from "@/data/experience";
import { achievements } from "@/data/achievements";
import { isPlaceholder } from "@/lib/format";

const PUBLIC_IMAGES_DIR = path.join(process.cwd(), "public", "images");

const PROFILE_IMAGE_PRIORITY = [
  "avatar.webp",
  "avatar.avif",
  "avatar.png",
  "avatar.jpg",
  "avatar.jpeg",
  "profile.webp",
  "profile.avif",
  "profile.png",
  "profile.jpg",
  "profile.jpeg",
];

const PROJECT_COVER_PRIORITY = [
  "cover.webp",
  "cover.avif",
  "cover.png",
  "cover.jpg",
  "cover.jpeg",
  "image.webp",
  "image.avif",
  "image.png",
  "image.jpg",
  "image.jpeg",
];

function findFirstMatchingFile(dirPath, orderedCandidates) {
  if (!fs.existsSync(dirPath)) return null;
  let entries;
  try {
    entries = fs.readdirSync(dirPath, { withFileTypes: true });
  } catch {
    return null;
  }

  const fileMap = new Map();
  for (const entry of entries) {
    if (entry.isFile()) {
      fileMap.set(entry.name.toLowerCase(), entry.name);
    }
  }

  for (const candidate of orderedCandidates) {
    const actualName = fileMap.get(candidate.toLowerCase());
    if (actualName) return actualName;
  }
  return null;
}

function hydrateProjectCover(project) {
  if (!isPlaceholder(project.coverImage?.src)) {
    return project;
  }
  const projectDir = path.join(PUBLIC_IMAGES_DIR, "projects", project.slug);
  const discovered = findFirstMatchingFile(projectDir, PROJECT_COVER_PRIORITY);
  if (!discovered) {
    return project;
  }
  return {
    ...project,
    coverImage: {
      src: `/images/projects/${project.slug}/${discovered}`,
      alt: project.title,
      caption: null,
    },
  };
}

export function getProfile() {
  return profile;
}

export function getAvailableResumePath() {
  const resumePath = profile.resumePath;
  if (!resumePath || resumePath.startsWith("[")) {
    return null;
  }
  if (resumePath.startsWith("http://") || resumePath.startsWith("https://")) {
    return resumePath;
  }
  const relativePath = resumePath.replace(/^\/+/, "");
  const fullPath = path.join(process.cwd(), "public", relativePath);
  return fs.existsSync(fullPath) ? resumePath : null;
}

export function getAvailableProfileImage() {
  const profileDir = path.join(PUBLIC_IMAGES_DIR, "profile");
  const matched = findFirstMatchingFile(profileDir, PROFILE_IMAGE_PRIORITY);
  return matched ? `/images/profile/${matched}` : null;
}

export function getPublishedProjects() {
  return projects
    .filter((project) => project.published === true)
    .map(hydrateProjectCover);
}

export function getFeaturedProjects() {
  return projects
    .filter((project) => project.published === true && project.featured === true)
    .map(hydrateProjectCover);
}

export function getProjectBySlug(slug) {
  const found = projects.find(
    (project) => project.slug === slug && project.published === true
  );
  return found ? hydrateProjectCover(found) : null;
}

export function getAllPublishedSlugs() {
  return projects
    .filter((project) => project.published === true)
    .map((project) => project.slug);
}

export function getProjectCategories() {
  const categories = new Set(
    getPublishedProjects()
      .map((project) => project.category)
      .filter(Boolean)
  );
  return Array.from(categories);
}

function normalizeTechKey(value) {
  return String(value || "").trim().toLowerCase();
}

function buildTechEvidenceIndex(publishedProjects) {
  const index = new Map();
  for (const project of publishedProjects) {
    const entries = [
      ...(Array.isArray(project.technologies) ? project.technologies : []),
      ...(Array.isArray(project.tools) ? project.tools : []),
    ];
    if (entries.length === 0) continue;

    const seenInProject = new Set();
    for (const rawTech of entries) {
      const key = normalizeTechKey(rawTech);
      if (!key || seenInProject.has(key)) continue;
      seenInProject.add(key);
      if (!index.has(key)) {
        index.set(key, []);
      }
      index.get(key).push(project.slug);
    }
  }
  return index;
}

export function getSkillGroups() {
  const published = getPublishedProjects();
  const publishedSlugs = new Set(published.map((project) => project.slug));
  const techEvidence = buildTechEvidenceIndex(published);

  return skillGroups
    .map((group) => {
      const rawSkills = Array.isArray(group.skills) ? group.skills : [];

      if (group.dynamic === false) {
        const staticSkills = rawSkills
          .map((skill) => {
            const entry = typeof skill === "string" ? { name: skill } : skill;
            const name = String(entry?.name || "").trim();
            if (!name) return null;

            const evidenceProjects = Array.isArray(entry.evidenceProjects)
              ? Array.from(
                  new Set(
                    entry.evidenceProjects.filter((slug) =>
                      publishedSlugs.has(slug)
                    )
                  )
                )
              : [];

            return {
              name,
              ...(entry.note ? { note: entry.note } : {}),
              evidenceProjects,
            };
          })
          .filter(Boolean);
        return { title: group.title, skills: staticSkills };
      }

      const resolvedSkills = rawSkills
        .map((skill) => {
          const entry = typeof skill === "string" ? { name: skill } : skill;
          const name = String(entry?.name || "").trim();
          if (!name) return null;

          const keys = [name, ...(entry.aliases ?? [])]
            .map(normalizeTechKey)
            .filter(Boolean);

          const evidenceSet = new Set();
          for (const key of keys) {
            for (const slug of techEvidence.get(key) ?? []) {
              evidenceSet.add(slug);
            }
          }

          return {
            name,
            ...(entry.note ? { note: entry.note } : {}),
            evidenceProjects: Array.from(evidenceSet),
          };
        })
        .filter((skill) => skill && skill.evidenceProjects.length > 0);

      return { title: group.title, skills: resolvedSkills };
    })
    .filter((group) => group.skills.length > 0);
}

export function getPublishedExperience() {
  return experience.filter((item) => item.published === true);
}

export function getPublishedAchievements() {
  return achievements.filter((item) => item.published === true);
}
