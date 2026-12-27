import useBodyBackground from "../useBodyBackground.js";
import SiteNav from "../components/SiteNav.jsx";
import Footer from "../components/Footer.jsx";
import ExploreMore from "../components/ExploreMore.jsx";
import { exploreFor } from "../data/explore.js";
import Lightbox from "../components/Lightbox.jsx";
import GlintedCaseStudy from "../components/glinted/GlintedCaseStudy.jsx";
import navProps from "../data/navClaws.js";

const EXPLORE = exploreFor("glinted");

export default function Glinted() {
  useBodyBackground("none");
  return (
    <div className="page-root case-page gl-page">
      <SiteNav props={navProps} sizes={{ phone: "phone" }} />
      <div className="full">
        <Lightbox><GlintedCaseStudy /></Lightbox>
      </div>
      <div className="gl-explore">
        <ExploreMore projects={EXPLORE} />
      </div>
      <Footer />
    </div>
  );
}
