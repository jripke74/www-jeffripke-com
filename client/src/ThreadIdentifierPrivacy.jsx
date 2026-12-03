import { Link } from "react-router-dom";
import pageMeta from "./page-meta.json";
import { useDocumentTitle, useFocusHeading } from "./ui.jsx";

export default function ThreadIdentifierPrivacy() {
  useDocumentTitle(
    pageMeta["/thread-identifier/privacy"].title,
    pageMeta["/thread-identifier/privacy"].description
  );
  useFocusHeading(true);

  return (
    <article className="prose">
      <p className="eyebrow">Thread Identifier</p>
      <h1>Privacy policy</h1>
      <p>Last updated December 3, 2026.</p>
      <p>
        Thread Identifier matches Isacord polyester thread and keeps a collection
        of the spools you own. The collection, spool counts, storage notes, colors
        you still need, and recent lookups stay on the phone. The app does not
        upload them.
      </p>
      <p>
        The app has no account. It does not use analytics, advertising, or
        tracking. Jeff Ripke does not receive your collection or the pictures
        you use to match a color.
      </p>
      <p>
        The camera is used to read a label, a QR code, or the thread color. A
        photo you pick from the Photos app is used the same way. Those pictures
        stay on the phone. Color matching runs on the phone against the chart
        that ships with the app.
      </p>
      <p>
        You can share a plain list of codes, names, spool counts, storage notes,
        and colors you need. That list is written on the phone. It leaves the
        phone only when you share it.
      </p>
      <p>
        Questions about this policy can be sent from the{" "}
        <Link to="/contact?topic=thread-identifier">contact page</Link>.
      </p>
      <p>
        <Link to="/projects/thread-identifier">Thread Identifier project page</Link>
      </p>
    </article>
  );
}
