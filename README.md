# cloverophile.github.io

My personal GRC publication: articles, research notes and a short profile.
It's a plain static site (HTML, CSS and a little vanilla JavaScript) hosted on GitHub Pages.
There's no build step, no framework and no external services.

```
cloverophile.github.io/
├── index.html                  Homepage: hero, featured article, 3 latest articles, certifications, contact
├── articles.html               Articles page: every article, newest first
├── 404.html                    "Page not found" page (GitHub Pages uses it automatically)
├── articles/
│   ├── _template.html          Copy this to start a new article (not published)
│   └── telebden-nezarete-01.html
├── article-assets/
│   └── <article-slug>/         Cover, diagrams and og.png preview for that article
└── assets/
    ├── css/style.css           All styles. Colours and fonts are at the top.
    ├── js/articles.js          ← THE LIST OF ARTICLES, TOPICS AND PROFILE LINKS
    ├── js/main.js              Builds the article cards, table of contents, prev/next
    ├── js/theme.js             Light / dark mode
    ├── fonts/                  JetBrains Mono + Source Serif 4 (self-hosted)
    └── images/
        ├── favicon.svg
        └── og/site.png         PNG preview of the homepage for LinkedIn / Telegram link cards
```

---

## Preview the site on your computer

From the project folder, run:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>. You can also double-click `index.html`. Everything works that way, except the "Copy link" button, which browsers only allow on real web addresses.

---

## 1. Add a new article

Publishing an article takes **two steps**: create the page, then register it.

**Step 1: create the page**

1. Choose a *slug*: a short, lowercase, hyphenated name, for example `iso-27001-annex-a-explained`.
2. Copy `articles/_template.html` to `articles/iso-27001-annex-a-explained.html`.
3. In the new file, change every place marked `✏️ EDIT`:
   - `<title>`, `<meta name="description">`, the canonical URL and the `og:` tags
   - `data-slug="..."` on `<body>`, which must match the file name
   - the breadcrumb and topic pill (topic name)
   - `<h1>`, the subtitle, the `<time datetime="YYYY-MM-DD">` date and the tags
   - the cover image path and its `alt` text
4. Write the article inside `<div class="prose" id="article-body">`. The template contains an example of every element (headings, lists, a key-idea box, a quote, code, a table, a figure and references), so copy what you need and delete the rest. Also delete the `<meta name="robots" content="noindex">` line, because it's only there for the template.

The reading time and the table of contents are generated automatically. Every `<h2>` and `<h3>` is added to the table of contents. Give each heading an `id` so the links stay stable even if you rename it later.

**Step 2: register it in `assets/js/articles.js`**

Add an entry to the `ARTICLES` list:

```js
{
  slug: "iso-27001-annex-a-explained",
  title: "ISO 27001 Annex A, explained",
  subtitle: "What the 93 controls are, and how they're grouped.",
  date: "2026-12-15",
  topic: "iso27001",
  tags: ["ISO 27001", "Controls"],
  cover: "article-assets/iso-27001-annex-a-explained/cover.svg",
  coverAlt: "Short description of the poster"
},
```

That's all. The Articles page, the homepage's "Recent articles" (the newest three), the "Latest" date and previous/next links all update automatically. The list order doesn't matter, because the site sorts articles by date.

Optional fields:

| Field      | Effect |
|------------|--------|
| `featured: true` | Shows the article in the large "Featured" block on the homepage. If several articles have it, the newest one wins. If none do, the newest article is featured. |
| `keyIdea: "…"`   | The text in the lavender "Key idea" box on the featured block. |
| `wide: true`     | The card spans two columns. This works well for very wide posters. |

---

## 2. Assign a poster / cover image

1. Put the image in the article's folder `article-assets/<slug>/`, for example `article-assets/iso-27001-annex-a-explained/cover.svg`.
2. Use that path in **both** places: the `cover:` field in `articles.js` and the `<img>` in the article's `<figure class="cover">`.

Recommended sizes:

- **Shape:** 2:1 landscape (e.g. 1600 × 800) looks best in the article header. Homepage cards crop it to 4:3 from the centre, so keep important content in the middle two-thirds. Other sizes work too, because images are cropped to fill and never stretched.
- **Format:** SVG for illustrations (tiny and sharp at any size). For photos or screenshots, use JPG or WebP at around 1600 px wide, ideally under 250 KB. [Squoosh](https://squoosh.app) is a free tool for compressing images.
- **Social preview:** LinkedIn and others can't display SVG. Add a 1200 × 630 PNG or JPG as `article-assets/<slug>/og.png`, and that's the image that appears when someone shares the link.

To match the rest of the site, use an isometric style: light cream-green background, black outlines and pastel fills.

---

## 3. Add images and diagrams inside an article

1. Use the article's folder: `article-assets/<slug>/`.
2. Put the files there (SVG for diagrams; JPG, PNG or WebP for screenshots).
3. In the article, add:

```html
<figure>
  <img src="../article-assets/<slug>/my-diagram.svg"
       alt="What the diagram shows, in one sentence"
       width="960" height="300" loading="lazy">
  <figcaption><b>Fig. 1</b> — Caption text.</figcaption>
</figure>
```

- The path starts with `../` because articles live one folder down.
- Set `width` and `height` to the image's real pixel size. This stops the page from jumping while the image loads.
- Add `class="figure--diagram"` to the `<figure>` for an explanatory diagram: it is shown a little narrower than the text and centred. Wrap the `<img>` in `<a href="…same file…" target="_blank">` so readers can open it full size.
- Add `class="figure--wide"` to the `<figure>` to let a large diagram extend past the text column on desktop.
- Always write `alt` text. Screen readers read it out, and search engines use it.

---

## 4. Update categories and metadata

**Topics** are defined in `TOPICS` at the top of `assets/js/articles.js`:

```js
{ id: "iso27001", name: "ISO 27001", tone: "sky" },
```

- Current topics (`id` → name): `cbar` → CBAR (Central Bank of Azerbaijan requirements), `iso27001` → ISO 27001, `nist` → NIST, `research` → Research, `technical` → Technical.
- `id` is what articles refer to in `topic: "..."`. Changing an `id` means updating every article that uses it.
- `name` is the text shown on the site, so you can rename it freely.
- `tone` is the pastel colour: `sage`, `lavender`, `peach`, `sky`, `rose` or `sand`.
- A topic is shown as a coloured pill on each article card; there is no topic filter.

**Profile links** (LinkedIn, GitHub, Medium, email) are in `SITE.links` in the same file. Links with an empty `url` are hidden, so fill in each one and it appears in both the Contact section and the footer:

```js
{ label: "LinkedIn", note: "Career & updates", url: "https://www.linkedin.com/in/your-handle/" },
{ label: "Email",    note: "Get in touch",       url: "mailto:you@example.com" }
```

**The hero, certifications and frameworks** are ordinary HTML in `index.html`.

**SEO metadata** for each page is in its `<head>`: the title, description, canonical URL and `og:` tags. Keep the description to about 150 characters.

**Colours and fonts** are the CSS variables at the top of `assets/css/style.css` (section 2, "Design tokens").

---

## Interface language (EN / AZ)

The header has an **EN | AZ** switch. It changes the interface only (menus, buttons, labels and the homepage texts); article text stays in the language it was written in. The visitor's choice is remembered, and the first visit follows the browser language.

- All interface texts are in `assets/js/i18n.js`, under `en` and `az`, with the same key in both.
- In HTML, an element is linked to a text with `data-i18n="key"` (text), `data-i18n-html="key"` (text with tags) or `data-i18n-attr="aria-label:key"` (an attribute). The English text stays in the HTML as the default.
- Dates written in HTML get `data-i18n-date`, e.g. `<time datetime="2026-03" data-i18n-date>Mar 2026</time>`.
- A topic name can be translated: `name: { en: "Research", az: "Tədqiqat" }` in `articles.js`.
- On article pages, `data-content-lang="az"` on `<body>` keeps the page marked as Azerbaijani whatever the interface language is.

---

## 5. Publish through GitHub Pages

**First-time setup**

The site is published only through GitHub Pages, at `https://cloverophile.github.io/`. No custom domain is used.

1. The repository must be named `cloverophile.github.io` (a user site), so it is served from the root of that address.
2. Push the contents of this folder to the `main` branch:
   ```bash
   git add .
   git commit -m "First version of the site"
   git branch -M main
   git remote add origin https://github.com/cloverophile/cloverophile.github.io.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages**. Under "Build and deployment", choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then click Save.
4. After a minute or two the site is live at `https://cloverophile.github.io/`.

The canonical and social-preview URLs in each page point to `https://cloverophile.github.io/`. `404.html` uses paths that start with `/`, which works because a user site is served from the root.

**Publishing changes afterwards**

```bash
git add .
git commit -m "New article: ISO 27001 Annex A explained"
git push
```

GitHub Pages redeploys automatically, usually within a minute. You can watch progress in the repository's **Actions** tab.

---

## Checklist before each publish

- [ ] The article file name, `data-slug` and `slug` in `articles.js` all match
- [ ] Date is in `YYYY-MM-DD` format in both places
- [ ] Cover image exists, has `alt` text and is a reasonable size
- [ ] `<title>` and `<meta name="description">` are filled in
- [ ] Previewed locally: the card shows on the homepage, previous/next links work, images load

---

## Credits

- Fonts: [JetBrains Mono](https://www.jetbrains.com/lp/mono/) and [Source Serif 4](https://github.com/adobe-fonts/source-serif), both under the SIL Open Font License (licences are in `assets/fonts/`).
- Design language inspired by isometric, notebook-style technical explainers: paper tones, hard-offset outlines and pastel accents.
