const YOUTUBE = {
  channel:   "https://www.youtube.com/@shravilifeinabroad",
  subscribe: "https://www.youtube.com/@shravilifeinabroad?sub_confirmation=1",
  handle:    "@shravilifeinabroad",
};

const SITE = {
  siteUrl: "https://shravilifeinabroad.in",
  disqusShortname: "https-shravilifeinabroad-netlify-app",
  gaMeasurementId: "G-T6DZ6HCG54",
};

// Card tints cycle through the pastel palette (ApeChain-style app cards)
const SERIES = [
  {
    id: "PLQTrE7CzfMgw",
    thumb: "_v_0mkGOZKU",
    title: "Greece",
    sub: "Athens & Ancient Wonders",
    region: "europe",
    flag: "🇬🇷",
    tint: "#98FFF9",
    desc: "From Düsseldorf to Athens — ancient ruins, Aegean blue, Greek food, and our newest full series.",
    hot: true,
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAG94wzaMXeWvc6r12skEfqo",
    thumb: "ioOFl9upwz8",
    title: "Tromsø",
    sub: "Northern Lights · Norway",
    region: "europe",
    flag: "🇳🇴",
    tint: "#89D0FF",
    desc: "Arctic views, snowy streets, and aurora-hunting moments across Norway.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAEihBf0hBbWnNh_jjapaY4n",
    thumb: "U9AVXL3ZSd8",
    title: "Portugal",
    sub: "Coastlines & Cobblestones",
    region: "europe",
    flag: "🇵🇹",
    tint: "#EBBF9A",
    desc: "Coastlines, cobblestone streets, pastéis de nata, and culture across Portugal.",
  },
  {
    id: "PL1fmFICKiHAHjaYi8g9uZKRuOn1-bR9Kl",
    thumb: "zRk-_lJ_YeQ",
    title: "Spain",
    sub: "Tapas & City Stops",
    region: "europe",
    flag: "🇪🇸",
    tint: "#EB8280",
    desc: "Spanish adventures, siestas, tapas, and unforgettable city stops.",
  },
  {
    id: "PL1fmFICKiHAEyYV6XWHSmgS8tM5GADiJY",
    thumb: "I97ipOKgRRE",
    title: "India 2025",
    sub: "Family & Festivals",
    region: "asia",
    flag: "🇮🇳",
    tint: "#FEABFF",
    desc: "Family, festivals, and travel across India in 2025.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAEyYutXsQFG-zUjk6gpMNDz",
    thumb: "HSFwa4FLrKs",
    title: "Paris",
    sub: "City of Light",
    region: "europe",
    flag: "🇫🇷",
    tint: "#A281FF",
    desc: "Streets, sights, croissants, and everyday magic in the City of Light.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAHQbFrpZN-d1W3z_Xb-W-Y9",
    thumb: "1f7XliL1bu8",
    title: "Switzerland",
    sub: "Alps & Scenic Trains",
    region: "europe",
    flag: "🇨🇭",
    tint: "#98FFF9",
    desc: "Alpine views, chocolate, scenic trains, and Swiss city escapes.",
  },
  {
    id: "PL1fmFICKiHAHr_IbaLVipASemtOTEDEHC",
    thumb: "tFDF0Q9-zbM",
    title: "Italy",
    sub: "Food & History",
    region: "europe",
    flag: "🇮🇹",
    tint: "#EBBF9A",
    desc: "Italian food, ancient history, and scenic road-trip moments.",
  },
  {
    id: "PL1fmFICKiHAHQiA6fEqz5e9Rm5dLrK4kx",
    thumb: "D7HwlxuoJ6c",
    title: "Kawaguchiko",
    sub: "Mt. Fuji Reflections",
    region: "japan",
    flag: "🇯🇵",
    tint: "#89D0FF",
    desc: "Lake Kawaguchi, stunning Mount Fuji reflections, and lakeside adventures.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAFk-Q5w3vO1h2232lUrm3aG",
    thumb: "NN8KR5vazsc",
    title: "Hokkaido",
    sub: "Snow & Seafood",
    region: "japan",
    flag: "🇯🇵",
    tint: "#98FFF9",
    desc: "Snow, fresh seafood, and northern Japan road-trip vibes.",
  },
  {
    id: "PL1fmFICKiHAHPW4xvri-NwJxoiadcUinu",
    thumb: "ikdbTeFRpCg",
    title: "Osaka–Nara",
    sub: "Street Food & Deer",
    region: "japan",
    flag: "🇯🇵",
    tint: "#EB8280",
    desc: "Street food, temples, friendly deer parks, and city hopping.",
  },
  {
    id: "PL1fmFICKiHAFHyvlWOCSCCmQlcQA07bD7",
    thumb: "emmjOp0P84w",
    title: "Tokyo Disney Sea",
    sub: "Theme Park Magic",
    region: "japan",
    flag: "🇯🇵",
    tint: "#FEABFF",
    desc: "Theme park magic, thrilling rides, and a full day of Disney fun in Japan.",
  },
  {
    id: "PL1fmFICKiHAF-ghw1s3Kd_kowDxoMeX2D",
    thumb: "kRaGXIwqtJ4",
    title: "Okinawa",
    sub: "Tropical Japan",
    region: "japan",
    flag: "🇯🇵",
    tint: "#A281FF",
    desc: "Turquoise beaches, tropical islands, and the other side of Japan.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAFcUoaX6aHtNIBKEiIKNo2_",
    thumb: "ydBGEAzjXgQ",
    title: "Pregnancy in Germany",
    sub: "Honest Expat Life",
    region: "life",
    flag: "🇩🇪",
    tint: "#EBBF9A",
    desc: "Expecting a baby while living in Germany — healthcare, culture, and honest expat life.",
  },
  {
    id: "PL1fmFICKiHAEDoUvkLO8qtaCiPymD295o",
    thumb: "qIbH_lSGVsE",
    title: "Ganesh Chaturthi",
    sub: "Festival · India 2025",
    region: "asia",
    flag: "🇮🇳",
    tint: "#FEABFF",
    desc: "Celebrating Ganesh Chaturthi 2025 — rituals, colour, music, and family festivities.",
    spotlight: true,
  },
  {
    id: "PL1fmFICKiHAFg_cQnJVZ3V2UOwAtwvQOm",
    thumb: "gTNeA1TiNUU",
    title: "Onjuku Beach",
    sub: "Seaside Japan",
    region: "japan",
    flag: "🇯🇵",
    tint: "#98FFF9",
    desc: "A relaxed seaside escape to Onjuku Beach — sand, surf, and the coastal side of Japan.",
  },
  {
    id: "PL1fmFICKiHAGCsRGC70vT34G48dTEmWxP",
    thumb: "jKJU39Y3jIQ",
    title: "Kawaguchiko by Car",
    sub: "Fuji Road Trip",
    region: "japan",
    flag: "🇯🇵",
    tint: "#89D0FF",
    desc: "Driving around Lake Kawaguchi with Mount Fuji views — a scenic Japan road trip.",
  },
  {
    id: "PL1fmFICKiHAGpQo6UzgFqZzTBAN0Jjbq7",
    thumb: "x-9pY293UDs",
    title: "Gala Trip",
    sub: "A Japan Outing",
    region: "japan",
    flag: "🇯🇵",
    tint: "#A281FF",
    desc: "A memorable gala trip across Japan — highlights, food, and good company.",
  },
  {
    id: "PL1fmFICKiHAHpGU9Y4OSayRQzEnjzIpux",
    thumb: "gD7AXv7P3LE",
    title: "New Year 2020",
    sub: "Hatsumode · Japan",
    region: "japan",
    flag: "🇯🇵",
    tint: "#EB8280",
    desc: "Ringing in the New Year in Japan — shrine visits, traditions, and celebrations.",
  },
];

const REGIONS = {
  europe: "Europe",
  japan:  "Japan",
  asia:   "Asia",
  life:   "Life Abroad",
};

// Card tints are colour-coded by region (Europe = blues, Japan = pinks,
// Asia = marigold, Life Abroad = mint) with a few shades each for rhythm,
// so colour doubles as wayfinding. This overrides each series' `tint`.
const REGION_TINTS = {
  europe: ["#7FC4FF", "#5AA9F5", "#9AD0FF"],
  japan:  ["#F6A8D8", "#F58FC0", "#FBC0E6"],
  asia:   ["#FFC24B", "#FFD27A", "#FFB020"],
  life:   ["#7BE0C0", "#5FD3B0", "#A0EAD5"],
};
(function assignRegionTints() {
  const seen = {};
  SERIES.forEach((s) => {
    const shades = REGION_TINTS[s.region] || ["#89D0FF"];
    const i = seen[s.region] || 0;
    s.tint = shades[i % shades.length];
    seen[s.region] = i + 1;
  });
})();

// Accepts a playlist ID ("PL…") or a single video ID. Playlist entries link/embed
// the whole series; a bare video ID links/embeds just that video (used until a
// series' playlist is created).
function playlistUrl(id) {
  return id && id.startsWith("PL")
    ? `https://www.youtube.com/playlist?list=${id}`
    : `https://www.youtube.com/watch?v=${id}`;
}

function embedUrl(id) {
  return id && id.startsWith("PL")
    ? `https://www.youtube.com/embed/videoseries?list=${id}`
    : `https://www.youtube.com/embed/${id}?`;
}

// size: "mq" = 320×180 (cards), "hq" = 480×360 (featured poster)
function thumbUrl(s, size = "mq") {
  return `https://i.ytimg.com/vi/${s.thumb}/${size}default.jpg`;
}

// Consistent, descriptive alt text for series thumbnails — used by the hero
// ring, trending carousel, and series grid so destination images carry real
// keyword/context signal instead of empty alt attributes.
function seriesAlt(s) {
  return `${s.flag} ${s.title} — ${s.sub} (${REGIONS[s.region]}) — Shravi Life in Abroad travel series`;
}

// Matches the slugs used to generate /destinations/*.html — keep in sync
// with gen_destinations.py's slugify() if either one changes.
function slugify(title) {
  return title
    .replace(/ø/gi, "o")
    .normalize("NFKD")
    .replace(new RegExp("[\\u0300-\\u036f]", "g"), "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Each series now has a real on-site landing page (own meta tags, embed,
// VideoObject schema) instead of only ever linking straight out to YouTube.
function destinationUrl(s) {
  return `destinations/${slugify(s.title)}.html`;
}
