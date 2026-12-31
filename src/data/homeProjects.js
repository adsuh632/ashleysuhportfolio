// Homepage case studies, in display order.
//
// span        "half" or "full" (full = whole row from 768px up)
// company     eyebrow text, shown as "COMPANY · YEAR"
// accent      tile background tint
// hoverColor  title color on hover: the case study's own color, light and dark mode
// image       shown whole, never cropped. animatedSrc = optional animated version (still image with Reduce Motion)
// hoverVideo  optional muted clip, played on hover or keyboard focus (off with Reduce Motion). hoverLoop repeats it
// hoverImage  optional second image. Leave null to lift the image instead.
//             crop = the part to zoom into, in image pixels (keep it 16:9)

const projects = [
  {
    id: "nasa-suits",
    title: "A rover dashboard for navigating the Moon",
    link: "/claws/",
    newTab: false,
    tags: "Software, Pressurized Rover, AR/VR",
    year: "2025 - Present",
    company: "CLAWS · NASA Suits Challenge",
    span: "half",
    accent: "#f2631c",
    hoverColor: { light: "rgb(196, 40, 48)", dark: "rgb(245, 125, 125)" },
    image: {
      src: "/images/claws/card.webp",
      srcSet: "/images/claws/card-1024.webp 1024w,/images/claws/card.webp 2048w",
      width: 2048,
      height: 1152,
    },
    hoverVideo: "/images/claws/home-vitals.mp4", // the readings opening, a little faster than on the case study
    hoverLoop: true,
    hoverImage: { src: "/images/claws/home-vitals-poster.webp", width: 1920, height: 1080 }, // its first frame: shown while the clip loads, and with Reduce Motion
  },
  {
    id: "tinu-ai",
    title: "Preserving context in financial decision-making",
    link: "/tinu-ai/",
    newTab: false,
    tags: "Fintech, Desktop, B2B, Top 3",
    year: "2025",
    company: "TinuAI",
    span: "half",
    accent: "#2d6cdf",
    hoverColor: { light: "rgb(37, 96, 205)", dark: "rgb(96, 145, 240)" },
    image: {
      src: "/images/tinu/home-2048.webp",
      srcSet: "/images/tinu/home-512.webp 512w,/images/tinu/home-1024.webp 1024w,/images/tinu/home-2048.webp 2048w",
      width: 2048,
      height: 1152,
    },
    hoverVideo: "/images/tinu/home-plugin.mp4", // the Excel plugin walkthrough, shorter and faster
    hoverLoop: true,
    hoverImage: { src: "/images/tinu/home-plugin-poster.webp", width: 1920, height: 1080 }, // its first frame
  },
  {
    id: "glinted",
    title: "Turning everyday conversations into speaking practice",
    link: "/glinted/",
    newTab: false,
    tags: "AI, Web App, Designed and built solo",
    year: "2026",
    company: "Glinted",
    span: "half",
    accent: "#8cc63f",
    hoverColor: { light: "#1f9256", dark: "#5fd38d" },
    image: {
      src: "/images/glinted/card-ios.webp", // iPhone recording screen (concept) in front of the web app
      srcSet: "/images/glinted/card-ios-1024.webp 1024w,/images/glinted/card-ios.webp 1920w",
      width: 1920,
      height: 1080,
    },
    hoverVideo: "/images/glinted/home-insights.mp4", // starts on the same frame as the image: Insights on the desktop while the phone records
    hoverLoop: true,
    hoverImage: null,
  },
  {
    id: "filmreel",
    title: "COMING SOON - FilmReel",
    link: "/filmreelpw/",
    newTab: false,
    tags: "Product Design, Digital Media, Shipped 2026",
    year: "2026",
    company: "4um",
    span: "half",
    accent: "#2f8f9d",
    hoverColor: { light: "rgb(2, 131, 131)", dark: "rgb(68, 179, 201)" },
    image: {
      src: "/images/FxmLrjjA61CbHoJI5ZI15GQcY0.avif",
      srcSet:
        "/images/FxmLrjjA61CbHoJI5ZI15GQcY0-512.avif 512w,/images/FxmLrjjA61CbHoJI5ZI15GQcY0-1024.avif 1024w,/images/FxmLrjjA61CbHoJI5ZI15GQcY0.avif 1920w",
      width: 1920,
      height: 1080,
    },
    hoverImage: null, // TODO(asset): second 16:9 image
  },
];

export default projects;
