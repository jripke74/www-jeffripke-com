import { Link } from "react-router-dom";
import pageMeta from "./page-meta.json";
import { useDocumentTitle, useFocusHeading } from "./ui.jsx";

export default function LocusPrivacy() {
  useDocumentTitle(pageMeta["/locus/privacy"].title, pageMeta["/locus/privacy"].description);
  useFocusHeading(true);

  return (
    <article className="prose">
      <p className="eyebrow">Locus</p>
      <h1>Privacy policy</h1>
      <p>Last updated November 30, 2026.</p>
      <p>
        Locus is a catalog for photos you choose from the Photos app. The image
        files stay in Photos. Locus does not upload them. The catalog — camera,
        date, size, location, people, and place names — stays on the phone.
      </p>
      <p>
        The app has no account. It does not use analytics, advertising, or
        tracking. Jeff Ripke does not receive your photos or your catalog.
      </p>
      <p>
        Photo access is used to show the pictures you import and to read details
        such as the camera, lens, and location from the original file. If an
        original is only in iCloud, loading it downloads that file to the phone.
        It is not uploaded.
      </p>
      <p>
        While you type a person’s name, Locus can suggest matching contacts after
        you allow access. That search reads names only. Choosing a contact does
        not read the rest of the address book. Only the name you choose is saved.
        Phone numbers and email addresses are not read.
      </p>
      <p>
        Place names are optional. When that lookup is on, Locus sends the photo’s
        GPS coordinate to Apple to resolve a name. The image is not sent. Turning
        the lookup off stops new lookups. Locus does not ask for the phone’s own
        location. Coordinates come from the photo. Apple’s handling of that lookup
        is covered by Apple’s privacy policy.
      </p>
      <p>
        You can export the catalog as a file of dates, cameras, people, and
        places. That file does not include the photos. It leaves the phone only
        when you share it.
      </p>
      <p>
        Questions about this policy can be sent from the{" "}
        <Link to="/contact?topic=locus">contact page</Link>.
      </p>
      <p>
        <Link to="/projects/locus">Locus project page</Link>
      </p>
    </article>
  );
}
