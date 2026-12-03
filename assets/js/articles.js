/* ==========================================================================
   articles.js — THE ONLY FILE YOU EDIT TO REGISTER CONTENT
   --------------------------------------------------------------------------
   1. SITE    – your name and profile links (used in the header, footer, contact)
   2. TOPICS  – the categories shown in the homepage sidebar
   3. ARTICLES – one entry per article page in /articles/

   Paths are written relative to the site root (no leading slash), e.g.
   "assets/images/covers/my-article.svg". The scripts fix them up for pages
   that live inside /articles/.
   ========================================================================== */


/* 1. SITE ----------------------------------------------------------------- */
/* Links with an empty "url" are hidden automatically, so nothing broken ever
   shows up. Fill them in and they appear everywhere at once. */
window.SITE = {
  name: "Clover",
  links: [
    { label: "LinkedIn", note: "Career & updates",   url: "" },
    { label: "GitHub",   note: "Labs & notes",       url: "" },
    { label: "Medium",   note: "Older articles",     url: "" },
    { label: "Email",    note: "hello@cloverlog.io", url: "" }  // e.g. "mailto:hello@cloverlog.io"
  ]
};


/* 2. TOPICS ---------------------------------------------------------------- */
/* "id" is what articles reference below. "tone" is the pastel colour:
   sage, lavender, peach, sky, rose or sand. */
window.TOPICS = [
  { id: "grc",           name: "GRC",                  tone: "sage" },
  { id: "infosec",       name: "Information Security", tone: "sky" },
  { id: "cybersecurity", name: "Cybersecurity",        tone: "lavender" },
  { id: "compliance",    name: "Compliance",           tone: "sand" },
  { id: "risk",          name: "Risk Management",      tone: "peach" },
  { id: "research",      name: "Research",             tone: "rose" }
];


/* 3. ARTICLES -------------------------------------------------------------- */
/* Order doesn't matter: the site sorts by date (newest first).

   Fields:
     slug      file name in /articles/ without ".html"
     title     article title
     subtitle  one-sentence summary (shown on cards)
     date      "YYYY-MM-DD"
     topic     one of the TOPICS ids above
     tags      optional list of short tags
     cover     path to the poster image
     coverAlt  short description of the poster for screen readers
     wide      optional: true = card spans two columns (good for landscape posters)
     featured  optional: true = shown in the big "Featured" slot (newest featured wins)
     keyIdea   optional: one or two sentences for the featured card's "Key idea" box
*/
window.ARTICLES = [
  {
    slug: "reading-regulatory-requirements",
    title: "How to read a regulator's security requirements",
    subtitle: "Turning a dense regulatory text into a control map you can actually audit against.",
    date: "2026-11-30",
    topic: "grc",
    tags: ["Compliance", "Control mapping", "Financial sector"],
    cover: "assets/images/covers/reading-regulatory-requirements.svg",
    coverAlt: "A stack of regulation pages connected by a line to a grid of control blocks",
    featured: true,
    keyIdea: "A requirement is not a control. Your job is to break each obligation into testable statements, then map every statement to a control that produces evidence."
  },
  {
    slug: "from-alert-to-risk",
    title: "From alert to risk: GRC language for SOC analysts",
    subtitle: "What you already do on shift maps onto risk, control and residual risk. You just need the vocabulary.",
    date: "2026-11-12",
    topic: "risk",
    tags: ["Career", "SOC", "Risk assessment"],
    cover: "assets/images/covers/from-alert-to-risk.svg",
    coverAlt: "Three rising blocks labelled event, alert and risk"
  },
  {
    slug: "pipe-by-pipe-01-stats",
    title: "Pipe by Pipe #1: thinking in stats",
    subtitle: "Reading Splunk SPL left to right, one pipe at a time, using the Boss of the SOC dataset.",
    date: "2026-10-20",
    topic: "cybersecurity",
    tags: ["Splunk", "SPL", "Threat hunting"],
    cover: "assets/images/covers/pipe-by-pipe-01-stats.svg",
    coverAlt: "A large slab of events narrowing through pipes into a small results table"
  }
];
