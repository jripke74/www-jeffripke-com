import { Link, useParams } from "react-router-dom";
import { collectionForSlug } from "./collections.js";
import { ExternalLink, LoadError, Loading, useDocumentTitle, useFetch, useFocusHeading } from "./ui.jsx";

export default function ProjectDetail() {
  const { slug } = useParams();
  const state = useFetch(`/api/projects/${slug}`);
  const title = state.status === "ready" ? `${state.data.project.title} | Jeff Ripke` : "Project | Jeff Ripke";
  const description =
    state.status === "ready" ? state.data.project.summary : "A software project by Jeff Ripke.";
  useDocumentTitle(title, description);
  useFocusHeading(state.status !== "loading");

  if (state.status === "loading") {
    return <Loading label="Loading project." />;
  }
  if (state.status === "error") {
    return (
      <>
        <h1>Project</h1>
        <LoadError message={state.error} />
        <p>
          <Link to="/projects">Back to projects</Link>
        </p>
      </>
    );
  }

  const project = state.data.project;
  const collection = collectionForSlug(project.slug);
  const paragraphs = project.body.split("\n\n");
  const privacyPath = {
    "map-your-travels": "/map-your-travels/privacy",
    "santa-claus": "/santa-claus/privacy",
    "camp-ducks": "/camp-ducks/privacy",
    "stitch-club-stickers": "/stitch-club-stickers/privacy",
    locus: "/locus/privacy",
    rollbook: "/rollbook/privacy",
    "thread-identifier": "/thread-identifier/privacy",
  }[project.slug];

  return (
    <article>
      <p className="eyebrow">{project.status}</p>
      <h1>{project.title}</h1>
      <p className="lede">{project.summary}</p>
      <ul className="stack-list" aria-label="Technologies">
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {project.images.length > 0 ? (
        <ul className="shot-list">
          {project.images.map((image) => (
            <li key={image.src} className={image.phone ? "shot-phone" : undefined}>
              <figure>
                <img src={image.src} alt={image.alt} width={image.width} height={image.height} />
                <figcaption>{image.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      ) : null}
      <div className="prose">
        {paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {privacyPath ? (
        <p>
          <Link to={privacyPath}>Privacy policy</Link>
        </p>
      ) : null}
      <div className="button-row">
        {project.linkUrl && project.linkLabel ? (
          <ExternalLink className="button primary" href={project.linkUrl}>
            {project.linkLabel}
          </ExternalLink>
        ) : null}
        <Link className="button secondary" to={collection ? collection.path : "/projects"}>
          {collection ? collection.title : "All projects"}
        </Link>
      </div>
    </article>
  );
}
