import { Route, Routes } from "react-router-dom";
import Layout from "./Layout.jsx";
import Home from "./Home.jsx";
import Projects, { IosApps, StickerPacks } from "./Projects.jsx";
import ProjectDetail from "./ProjectDetail.jsx";
import Contact from "./Contact.jsx";
import MapYourTravelsPrivacy from "./MapYourTravelsPrivacy.jsx";
import SantaClausPrivacy from "./SantaClausPrivacy.jsx";
import CampDucksPrivacy from "./CampDucksPrivacy.jsx";
import StitchClubPrivacy from "./StitchClubPrivacy.jsx";
import LocusPrivacy from "./LocusPrivacy.jsx";
import RollbookPrivacy from "./RollbookPrivacy.jsx";
import ThreadIdentifierPrivacy from "./ThreadIdentifierPrivacy.jsx";
import { useDocumentTitle, useFocusHeading } from "./ui.jsx";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/ios-apps" element={<IosApps />} />
        <Route path="/projects/sticker-packs" element={<StickerPacks />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/map-your-travels/privacy" element={<MapYourTravelsPrivacy />} />
        <Route path="/santa-claus/privacy" element={<SantaClausPrivacy />} />
        <Route path="/camp-ducks/privacy" element={<CampDucksPrivacy />} />
        <Route path="/stitch-club-stickers/privacy" element={<StitchClubPrivacy />} />
        <Route path="/locus/privacy" element={<LocusPrivacy />} />
        <Route path="/rollbook/privacy" element={<RollbookPrivacy />} />
        <Route path="/thread-identifier/privacy" element={<ThreadIdentifierPrivacy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </Layout>
  );
}

function Missing() {
  useDocumentTitle("Page not found | Jeff Ripke", "That address is not part of this site.");
  useFocusHeading(true);
  return (
    <>
      <h1>Page not found</h1>
      <p>That address is not part of this site.</p>
    </>
  );
}
