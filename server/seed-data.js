const SEED_VERSION = 19;

const profile = {
  id: 1,
  fullName: "Jeff Ripke",
  location: "Coeur d'Alene, Idaho",
  headline: "Full-stack web developer.",
  summary:
    "I build web applications, iOS apps, and Apple TV apps. This site is the record of that software work. Ripke Media, my media center, lives at ripkemedia.com.",
  linkedinUrl: "https://www.linkedin.com/in/jeffripke/",
  githubUrl: "https://github.com/jripke74",
  mediaUrl: "https://www.ripkemedia.com",
};

const credentials = [
  {
    id: 1,
    title: "Full Stack Web Development Certification",
    provider: "freeCodeCamp",
    dates: "2016 – 2017",
    detail: "Front-end and back-end web development coursework.",
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Programming nanodegrees",
    provider: "Udacity",
    dates: "2015 – 2019",
    detail: "Includes Beginning iOS App Development in 2015–2016.",
    sortOrder: 2,
  },
  {
    id: 3,
    title: "M001: MongoDB Basics",
    provider: "MongoDB University",
    dates: null,
    detail: "Database coursework listed on my LinkedIn profile.",
    sortOrder: 3,
  },
];

const projects = [
  {
    id: 1,
    slug: "ripke-media",
    title: "Personal Media",
    summary:
      "A full-stack home personal media center for your physical movies, TV, music, and photos. For example, visit ripkemedia.com.",
    body: [
      "Ripke Media is the media center I have been building for a home library. Shelves, search, and title pages work as normal web pages. Accounts, favorites, watch history, and continue-watching are stored per person.",
      "Playback runs in the page, with captions, chapter lists, and disc images. The layout is mobile-first and uses a hamburger menu on smaller screens. The application is Node.js, Express, and PostgreSQL, and it is set up to run on Heroku.",
      "Sign-in is an email address and password, followed by a one-time code sent to that inbox. Passwords and codes are stored as hashes. Sign in with Apple is built in and is used when the Apple credentials are configured. A reset link can be emailed, and each login is a server session that can be signed out from other devices.",
      "The public site is www.ripkemedia.com. Library files stay on my home storage. This portfolio only points to that work.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Node.js", "Express", "PostgreSQL", "Heroku", "JavaScript", "CSS", "HTML"],
    linkUrl: "https://www.ripkemedia.com",
    linkLabel: "Open Ripke Media",
    images: [
      {
        src: "/ripke-media-sign-in.png",
        alt: "Ripke Media sign-in page with Sign in with Apple, email, password, forgot password, and create an account.",
        caption: "Sign in",
        width: 1024,
        height: 584,
      },
      {
        src: "/ripke-media-search.png",
        alt: "Ripke Media library search showing four AC/DC titles.",
        caption: "Search",
        width: 1024,
        height: 602,
      },
      {
        src: "/ripke-media-music.jpg",
        alt: "Ripke Media music library, an album grid that can be sorted A to Z, by year, or by newest.",
        caption: "Music",
        width: 1024,
        height: 666,
      },
      {
        src: "/ripke-media-movie.jpg",
        alt: "Ripke Media movie page with the poster, favorites, play disc, and a preview player.",
        caption: "Movie",
        width: 1024,
        height: 1013,
      },
      {
        src: "/ripke-media-phone.png",
        alt: "Ripke Media search on a phone at ripkemedia.com.",
        caption: "Search on a phone",
        width: 472,
        height: 1024,
        phone: true,
      },
    ],
    sortOrder: 1,
  },
  {
    id: 2,
    slug: "map-your-travels",
    title: "Map Your Travels",
    summary:
      "An iOS app that records a drive, names the streets, detects turns, and replays the route.",
    body: [
      "Map Your Travels is a SwiftUI app I am building for the trips I want to remember. It follows the phone’s location, names streets along the way, and marks turns.",
      "A finished drive can be replayed on a map. The app can email the trip and include a CSV of the route, and a trip file can be opened back into the app.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Swift", "SwiftUI", "iOS"],
    linkUrl: null,
    linkLabel: null,
    images: [
      {
        src: "/map-your-travels-record.png",
        alt: "Map Your Travels record screen, watching for the next trip on a map with distance, time, and turns.",
        caption: "Record screen",
        width: 472,
        height: 1024,
        phone: true,
      },
      {
        src: "/map-your-travels-trips.png",
        alt: "Map Your Travels trips screen, listing saved routes with distance, time, and a button to mail each trip.",
        caption: "Trips screen",
        width: 472,
        height: 1024,
        phone: true,
      },
    ],
    sortOrder: 4,
  },
  {
    id: 6,
    slug: "locus",
    title: "Locus",
    summary:
      "An iOS catalog for photos that stay in Photos. Camera, people, places, trips, and a file you can export.",
    body: [
      "Locus is a SwiftUI app for the photos you want to study. You import them from the Photos library. The image files stay there. Locus keeps a catalog on the phone: camera, lens, exposure, date, size, location, people, and place names.",
      "The map groups nearby photos. A trip is photos taken within a few days in the same area. A collection is a saved mix of a person, a place, a year, and a camera. You can tag several photos at once.",
      "Place names are optional. When that lookup is on, the photo’s coordinate goes to Apple. The image does not. The catalog can be exported as a file that lists the metadata and tags, not the pictures.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Swift", "SwiftUI", "SwiftData", "iOS"],
    linkUrl: null,
    linkLabel: null,
    images: [
      {
        src: "/locus-library.png",
        alt: "Locus library, a grid of imported photos with Library, Map, and Browse tabs.",
        caption: "Library",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/locus-detail.png",
        alt: "Locus photo detail showing a Canon EOS R5, a 35mm lens, aperture, shutter speed, ISO, date, and Tunnel View.",
        caption: "Photo",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/locus-people.png",
        alt: "Locus photo with Maya and Jonah tagged and the place St. Johns Bridge.",
        caption: "People and place",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/locus-map.png",
        alt: "Locus map of the western United States with photo clusters in Washington, Oregon, and California.",
        caption: "Map",
        width: 660,
        height: 1434,
        phone: true,
      },
    ],
    sortOrder: 2,
  },
  {
    id: 7,
    slug: "rollbook",
    title: "Rollbook",
    summary:
      "An iOS catalog for videos that stay in Photos. Titles, people, places, trips, and a file you can export.",
    body: [
      "Rollbook is a SwiftUI app for the videos you want to catalog. You pick them from the Photos library. The video files stay there. Rollbook keeps a catalog on the phone: title, camera, date, duration, size, location, people, and place names.",
      "The map shows videos that have a location. A trip is videos taken within a few days in the same area. A collection is a saved mix of a person, a place, a year, and a camera. You can tag several videos at once and play a list in order.",
      "Place names are optional. When that lookup is on, the video’s coordinate goes to Apple. The video does not. Rollbook does not scan faces. The catalog can be exported as a file that lists the metadata and tags, not the videos.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Swift", "SwiftUI", "SwiftData", "iOS"],
    linkUrl: null,
    linkLabel: null,
    images: [
      {
        src: "/rollbook-library.png",
        alt: "Rollbook library, a grid of videos with durations, grouped by month.",
        caption: "Library",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/rollbook-detail.png",
        alt: "Rollbook video detail for Tunnel View, shot on a Canon EOS R5, lasting 7 minutes 42 seconds.",
        caption: "Video",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/rollbook-people.png",
        alt: "Rollbook video with Jonah and Maya tagged and the place St. Johns Bridge.",
        caption: "People and place",
        width: 660,
        height: 1434,
        phone: true,
      },
      {
        src: "/rollbook-map.png",
        alt: "Rollbook map of the western United States with video pins in Washington, Oregon, and California.",
        caption: "Map",
        width: 660,
        height: 1434,
        phone: true,
      },
    ],
    sortOrder: 3,
  },
  {
    id: 4,
    slug: "camp-ducks",
    title: "Camp Ducks",
    summary: "An iOS sticker pack of rubber ducks and outdoor words for Messages.",
    body: [
      "Camp Ducks is a sticker pack I drew for Messages. Fifteen rubber ducks carry outdoor words such as Duck Ride, Tailgate, and Trail Ready.",
      "The stickers send from a conversation in Messages. The app on the Home Screen is a gallery of the same pack.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Swift", "SwiftUI", "iOS"],
    linkUrl: null,
    linkLabel: null,
    images: [
      {
        src: "/camp-ducks-stickers.png",
        alt: "Camp Ducks sticker sheet of fifteen rubber ducks with outdoor words.",
        caption: "Sticker sheet",
        width: 1186,
        height: 834,
      },
    ],
    sortOrder: 5,
  },
  {
    id: 5,
    slug: "stitch-club-stickers",
    title: "Stitch Club Stickers",
    summary: "An iOS sticker pack of embroidery hoops, floss, and sewing words for Messages.",
    body: [
      "Stitch Club Stickers is a sticker pack I made for Messages. Fifteen embroidery stickers carry sewing words such as Sew Happy, Floss Boss, and Knot Today.",
      "The stickers send from a conversation in Messages. The app on the Home Screen is a gallery of the same pack.",
    ].join("\n\n"),
    status: "In progress",
    stack: ["Swift", "SwiftUI", "iOS"],
    linkUrl: null,
    linkLabel: null,
    images: [
      {
        src: "/stitch-club-stickers.png",
        alt: "Stitch Club Stickers sheet of fifteen embroidery stickers with sewing words.",
        caption: "Sticker sheet",
        width: 1208,
        height: 816,
      },
    ],
    sortOrder: 6,
  },
  {
    id: 3,
    slug: "this-website",
    title: "jeffripke.com",
    summary:
      "This portfolio. React on the front, Node.js and PostgreSQL behind it, hosted on Heroku.",
    body: [
      "www.jeffripke.com and www.ripkeenterprises.com both serve this site. The pages are a React application. Express reads the projects from PostgreSQL and accepts notes through the contact form.",
      "The site is mobile-first. The layout starts from a phone screen, with the sections in a hamburger menu. On a wider screen the same links stay in the header. Text, contrast, focus, labels, and keyboard use follow the Web Content Accessibility Guidelines.",
      "An earlier version of this repository was a single Express page with a short reading project and a media form. This version replaces that page with the portfolio.",
    ].join("\n\n"),
    status: "Current",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Heroku", "JavaScript", "CSS", "HTML"],
    linkUrl: null,
    linkLabel: null,
    images: [],
    sortOrder: 7,
  },
];

const interests = [
  {
    id: 1,
    title: "Music and CD collecting",
    detail: "Cataloging music, organizing a personal collection, and learning about artists and releases.",
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Hiking, photography, and coins",
    detail: "Time outside, pictures from those trips, and a coin collection.",
    sortOrder: 2,
  },
];

module.exports = {
  SEED_VERSION,
  profile,
  credentials,
  projects,
  interests,
};
