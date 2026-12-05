export const COLLECTIONS = [
  {
    path: "/projects/ios-apps",
    title: "iOS apps",
    lede: "Apps I am building for iPhone.",
    summary: "Photo and video catalogs, thread matching, and a recorder for drives.",
    noun: "app",
    linkUrl: "https://apps.apple.com/us/developer/jeff-ripke/id6833191258",
    linkLabel: "View on the App Store",
    slugs: ["locus", "rollbook", "thread-identifier", "map-your-travels"],
  },
  {
    path: "/projects/sticker-packs",
    title: "Sticker packs",
    lede: "Sticker packs I made for Messages.",
    summary: "Christmas, camp, and embroidery art for Messages.",
    noun: "pack",
    slugs: ["santa-claus", "camp-ducks", "stitch-club-stickers"],
  },
];

export function collectionForSlug(slug) {
  return COLLECTIONS.find((collection) => collection.slugs.includes(slug)) || null;
}

export function countLabel(collection, count) {
  const noun = count === 1 ? collection.noun : `${collection.noun}s`;
  return `${count} ${noun}`;
}

export function foldProjects(projects) {
  const placed = new Set();
  const rows = [];

  for (const project of projects) {
    const collection = collectionForSlug(project.slug);
    if (!collection) {
      rows.push({ kind: "project", project });
      continue;
    }
    if (placed.has(collection.path)) {
      continue;
    }
    placed.add(collection.path);
    const members = projects.filter((item) => collection.slugs.includes(item.slug));
    if (members.length === 0) {
      continue;
    }
    rows.push({ kind: "collection", collection, projects: members });
  }

  return rows;
}
