import { Link } from "react-router-dom";
import { COLLECTIONS, countLabel, foldProjects } from "./collections.js";
import pageMeta from "./page-meta.json";
import { ExternalLink, LoadError, Loading, useDocumentTitle, useFetch, useFocusHeading } from "./ui.jsx";

export function ProjectIndex({ projects, titleLevel = "h2", collections = false }) {
  const Title = titleLevel;
  const rows = collections
    ? foldProjects(projects)
    : projects.map((project) => ({ kind: "project", project }));

  return (
    <ul className="work-list">
      {rows.map((row) =>
        row.kind === "collection" ? (
          <li key={row.collection.path}>
            <article className="work-row work-row-plain">
              <div className="work-copy">
                <p className="work-status">{countLabel(row.collection, row.projects.length)}</p>
                <Title>
                  <Link className="work-link" to={row.collection.path}>
                    {row.collection.title}
                    <span className="visually-hidden">. View the list</span>
                  </Link>
                </Title>
                <p>{row.collection.summary}</p>
                <ul className="stack-list" aria-label={`Projects in ${row.collection.title}`}>
                  {row.projects.map((project) => (
                    <li key={project.slug}>{project.title}</li>
                  ))}
                </ul>
              </div>
            </article>
          </li>
        ) : (
          <li key={row.project.slug}>
            <article className={row.project.coverPhone ? "work-row work-row-phone" : "work-row"}>
              <div className="work-copy">
                <p className="work-status">{row.project.status}</p>
                <Title>
                  <Link className="work-link" to={`/projects/${row.project.slug}`}>
                    {row.project.title}
                    <span className="visually-hidden">. View project</span>
                  </Link>
                </Title>
                <p>{row.project.summary}</p>
                <ul className="stack-list" aria-label={`${row.project.title} technologies`}>
                  {row.project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              {row.project.cover ? (
                <div className={row.project.coverPhone ? "work-shot work-shot-phone" : "work-shot"}>
                  <img src={row.project.cover} alt="" />
                </div>
              ) : null}
            </article>
          </li>
        )
      )}
    </ul>
  );
}

export default function Projects() {
  useDocumentTitle(pageMeta["/projects"].title, pageMeta["/projects"].description);
  const state = useFetch("/api/projects");
  useFocusHeading(state.status !== "loading");

  if (state.status === "loading") {
    return <Loading label="Loading projects." />;
  }
  if (state.status === "error") {
    return <LoadError message={state.error} />;
  }

  return (
    <>
      <header className="hero">
        <p className="eyebrow">Selected work</p>
        <h1>Projects</h1>
        <p className="lede prose">Software I am building.</p>
      </header>
      <ProjectIndex projects={state.data.projects} collections />
    </>
  );
}

export function ProjectCollection({ path }) {
  const collection = COLLECTIONS.find((item) => item.path === path);
  const meta = pageMeta[path];
  useDocumentTitle(meta.title, meta.description);
  const state = useFetch("/api/projects");
  useFocusHeading(state.status !== "loading");

  if (state.status === "loading") {
    return <Loading label={`Loading ${collection.title.toLowerCase()}.`} />;
  }
  if (state.status === "error") {
    return <LoadError message={state.error} />;
  }

  const projects = state.data.projects.filter((project) => collection.slugs.includes(project.slug));

  return (
    <>
      <header className="hero">
        <p className="eyebrow">Selected work</p>
        <h1>{collection.title}</h1>
        <p className="lede prose">{collection.lede}</p>
        {collection.linkUrl && collection.linkLabel ? (
          <div className="button-row hero-actions">
            <ExternalLink className="button primary" href={collection.linkUrl}>
              {collection.linkLabel}
            </ExternalLink>
          </div>
        ) : null}
      </header>
      <ProjectIndex projects={projects} />
      <p>
        <Link to="/projects">All projects</Link>
      </p>
    </>
  );
}

export function IosApps() {
  return <ProjectCollection path="/projects/ios-apps" />;
}

export function StickerPacks() {
  return <ProjectCollection path="/projects/sticker-packs" />;
}
