/* ==========================================================================
   articles.js — THE ONLY FILE YOU EDIT TO REGISTER CONTENT
   --------------------------------------------------------------------------
   1. SITE    – your name and profile links (used in the header, footer, contact)
   2. TOPICS  – the categories shown as pills on article cards
   3. ARTICLES – one entry per article page in /articles/

   Paths are written relative to the site root (no leading slash), e.g.
   "article-assets/my-article/cover.svg". The scripts fix them up for pages
   that live inside /articles/.
   ========================================================================== */


/* 1. SITE ----------------------------------------------------------------- */
/* Links with an empty "url" are hidden automatically, so nothing broken ever
   shows up. Fill them in and they appear everywhere at once. */
window.SITE = {
  name: "Turana Rashidova",
  links: [
    { label: "LinkedIn", note: "turana-rashidova",   url: "https://www.linkedin.com/in/turana-rashidova/" },
    { label: "GitHub",   note: "Notes & research",   url: "" },
    { label: "Medium",   note: "Older articles",     url: "" },
    { label: "Email",    note: "turaneresidova1@gmail.com", url: "mailto:turaneresidova1@gmail.com" }
  ]
};


/* 2. TOPICS ---------------------------------------------------------------- */
/* "id" is what articles reference below. "tone" is the pastel colour:
   sage, lavender, peach, sky, rose or sand. "name" is either one text for both
   interface languages, or { en: "…", az: "…" }. */
window.TOPICS = [
  { id: "cbar",      name: "CBAR",      tone: "sage" },     // Central Bank of Azerbaijan requirements
  { id: "iso27001",  name: "ISO 27001", tone: "sky" },
  { id: "nist",      name: "NIST",      tone: "lavender" },
  { id: "research",  name: { en: "Research",  az: "Tədqiqat" }, tone: "rose" },
  { id: "technical", name: { en: "Technical", az: "Texniki" },  tone: "peach" }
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
     cover     path to the poster image (e.g. "article-assets/<slug>/cover.svg")
     coverAlt  short description of the poster for screen readers
     wide      optional: true = card spans two columns (good for landscape posters)
     featured  optional: true = shown in the big "Featured" slot (newest featured wins)
     keyIdea   optional: one or two sentences for the featured card's "Key idea" box
*/
window.ARTICLES = [
  {
    slug: "telebden-nezarete-01",
    title: "Tələbdən nəzarətə #1: Ümumi müddəalar və İTİS",
    subtitle: "Mərkəzi Bankın informasiya təhlükəsizliyi tələbləri: nədən başlayırıq, nəyi nəzərdə tutur və praktikada necə tətbiq olunur?",
    date: "2026-12-08",
    topic: "cbar",
    tags: ["AMB", "İTİS", "ISO 27001"],
    cover: "article-assets/telebden-nezarete-01/cover.svg",
    coverAlt: "İzometrik illüstrasiya: tələb sənədlərindən nöqtəli xətt nəzarət bloklarına uzanır",
    featured: true,
    keyIdea: "Tələb “nə” sualına cavab verir, “necə” isə icraçıya qalır. İTİS bir dəfəlik layihə deyil: Siyasət rəhbərlik tərəfindən təsdiqlənir, Məsul Şəxs tərəfindən icra olunur və müntəzəm yenidən baxılır."
  },
  // Example entry (copy, fill in, and remove the slashes):
  // {
  //   slug: "iso-27001-annex-a-explained",
  //   title: "ISO 27001 Annex A, explained",
  //   subtitle: "What the 93 controls are, and how they're grouped.",
  //   date: "2026-12-15",
  //   topic: "iso27001",
  //   tags: ["ISO 27001", "Controls"],
  //   cover: "article-assets/iso-27001-annex-a-explained/cover.svg",
  //   coverAlt: "Short description of the poster"
  // }
];
