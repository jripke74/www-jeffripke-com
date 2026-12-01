import { Link } from "react-router-dom";
import pageMeta from "./page-meta.json";
import { useDocumentTitle, useFocusHeading } from "./ui.jsx";

export default function RollbookPrivacy() {
  useDocumentTitle(pageMeta["/rollbook/privacy"].title, pageMeta["/rollbook/privacy"].description);
  useFocusHeading(true);

  return (
    <article className="prose">
      <p className="eyebrow">Rollbook</p>
      <h1>Privacy policy</h1>
      <p>Last updated December 1, 2026.</p>
      <p>
        Rollbook is a catalog for videos you choose from the Photos app. The
        video files stay in Photos. Rollbook does not upload them. The catalog —
        titles, camera, date, duration, size, location, people, and place names —
        stays on the phone.
      </p>
      <p>
        The app has no account. It does not use analytics, advertising, or
        tracking. Jeff Ripke does not receive your videos or your catalog.
        Rollbook does not scan faces.
      </p>
      <p>
        Photo access is used to read the videos you pick and the details stored
        in each file. Rollbook does not download videos that are only in iCloud.
      </p>
      <p>
        While you type a person’s name, Rollbook can suggest matching contacts
        after you allow access. That search reads names only. Choosing a contact
        does not require access to the whole address book. Only the name you
        choose is saved. Phone numbers and email addresses are not read.
      </p>
      <p>
        Place names are optional. When that lookup is on, Rollbook sends the
        video’s GPS coordinate to Apple to resolve a name. The video is not sent.
        Turning the lookup off stops new lookups. Rollbook does not ask for the
        phone’s own location. Coordinates come from the video. Opening the map
        loads map tiles from Apple. Apple’s handling of that lookup and those
        tiles is covered by Apple’s privacy policy.
      </p>
      <p>
        You can export the catalog as a file of titles, dates, cameras, people,
        and places. That file does not include the videos. It leaves the phone
        only when you share it.
      </p>
      <p>
        Questions about this policy can be sent from the{" "}
        <Link to="/contact?topic=rollbook">contact page</Link>.
      </p>
      <p>
        <Link to="/projects/rollbook">Rollbook project page</Link>
      </p>
    </article>
  );
}
