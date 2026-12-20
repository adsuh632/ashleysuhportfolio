import useBodyBackground from "../useBodyBackground.js";
import SiteNav from "../components/SiteNav.jsx";
import Footer from "../components/Footer.jsx";
import ExploreMore from "../components/ExploreMore.jsx";
import GlintedCaseStudy from "../components/glinted/GlintedCaseStudy.jsx";
import navProps from "../data/navClaws.js";

const EXPLORE = [
  { title: "NASA SUITS — AR Interfaces", subtitle: "Rover dashboard for lunar missions", to: "/claws/", image: "/images/lYWZkhvg5z2sAa59HJViDy8Ci8-2048.avif" },
  { title: "TinuAI", subtitle: "B2B fintech AI assistant", to: "/tinu-ai/", image: "/images/explore-tinuai.webp" },
];

export default function Glinted() {
  useBodyBackground("none");
  return (
    <div className="page-root case-page gl-page">
      <SiteNav props={navProps} sizes={{ phone: "phone" }} />
      <div className="full">
        <GlintedCaseStudy />
      </div>
      <div className="gl-explore">
        <ExploreMore projects={EXPLORE} />
      </div>
      <Footer />
    </div>
  );
}
