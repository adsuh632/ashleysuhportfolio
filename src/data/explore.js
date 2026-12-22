import projects from "./homeProjects.js";

// "Explore more" at the bottom of each case study: the other projects (FilmReel
// is never suggested), with the same titles and tags as the homepage Work section.
// Each page starts from the project after it, so the order changes from page to page.
const HIDDEN = new Set(["filmreel"]);

const IMAGES = {
  "nasa-suits": "/images/lYWZkhvg5z2sAa59HJViDy8Ci8-2048.avif",
  "tinu-ai": "/images/explore-tinuai.webp",
  glinted: "/images/glinted/card-demo-poster.webp",
};

const tagLine = (tags) => (Array.isArray(tags) ? tags : (tags || "").split(",")).map((t) => t.trim()).filter(Boolean).join(" · ");

export function exploreFor(currentId) {
  const i = projects.findIndex((p) => p.id === currentId);
  const others = [...projects.slice(i + 1), ...projects.slice(0, Math.max(i, 0))].filter((p) => p.id !== currentId && !HIDDEN.has(p.id));
  return others.map((p) => ({ id: p.id, title: p.title, subtitle: tagLine(p.tags), to: p.link, image: IMAGES[p.id] }));
}

// Same list in the shape the CLAWS and TinuAI case study components expect.
export function exploreForCaseStudy(currentId) {
  return exploreFor(currentId).map((p) => ({ id: p.id, title: p.title, subtitle: p.subtitle, url: p.to, link: p.to, imageUrl: p.image }));
}
