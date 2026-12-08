/* ==========================================================================
   main.js — small enhancements on top of plain HTML.
   Every page works without it; this file only:
     A. fills in your profile links (from SITE in articles.js)
     B. builds the homepage (featured article, latest cards) and the articles page
     C. on article pages: reading time, table of contents, previous / next
     M. quiet motion: the typed hero name and sections fading in on scroll
   Interface texts come from i18n.js (English / Azerbaijani); everything built
   here is rebuilt when the visitor switches language.
   No libraries. Each part only runs if its element exists on the page.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || { links: [] };
  var TOPICS = window.TOPICS || [];
  var ARTICLES = (window.ARTICLES || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;   // newest first
  });

  // Fallback if i18n.js is missing: English text, simple dates.
  var I = window.I18N || {
    lang: "en", t: function (k) { return k; }, date: function (d) { return d; },
    apply: function () {}, onChange: function () {}
  };
  var t = function (key, vars) { return I.t(key, vars); };

  // Pages inside /articles/ set <body data-root="../"> so shared paths still work.
  var ROOT = document.body.getAttribute("data-root") || "";


  /* ---------- helpers ---------- */

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }

  // Escape text before putting it inside HTML strings.
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function topicById(id) {
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i].id === id) return TOPICS[i];
    return { id: id, name: id, tone: "sand" };
  }

  // A topic name is either "Text" or { en: "Text", az: "Mətn" }.
  function topicName(tp) {
    return typeof tp.name === "object" ? (tp.name[I.lang] || tp.name.en) : tp.name;
  }

  function articleUrl(a) { return ROOT + "articles/" + a.slug + ".html"; }

  var ICON_ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var ICON_SPARK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.4 3.4l2 2M10.6 10.6l2 2M12.6 3.4l-2 2M5.4 10.6l-2 2"/></svg>';
  

  // Translate the static HTML first, so the hero name is typed in the right language.
  I.apply(document);


  /* ---------- A. profile links ---------- */
  // <ul data-links="buttons"> -> large buttons (contact section)
  // <ul data-links>           -> plain text links (footer)
  function renderLinks() {
    document.querySelectorAll("[data-links]").forEach(function (list) {
      var asButtons = list.getAttribute("data-links") === "buttons";
      var html = SITE.links.filter(function (l) { return l.url; }).map(function (l) {
        var external = /^https?:/.test(l.url);
        var attrs = external ? ' target="_blank" rel="noopener me"' : "";
        var label = t("link." + l.label);
        if (label === "link." + l.label) label = l.label;
        if (asButtons) {
          return '<li><a class="btn" href="' + esc(l.url) + '"' + attrs + '><span>' + esc(label) +
                 ' <small>' + esc(l.note || "") + '</small></span>' + ICON_ARROW + '</a></li>';
        }
        return '<li><a href="' + esc(l.url) + '"' + attrs + '>' + esc(label) + '</a></li>';
      }).join("");
      if (html) list.innerHTML = html;
      else list.hidden = true;
    });
  }

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });


  /* ---------- B. homepage ---------- */

  // B1. Numbers in the hero board
  function renderStats() {
    var statArticles = $("[data-stat='articles']");
    if (!statArticles) return;
    statArticles.textContent = ARTICLES.length;
    $("[data-stat='topics']").textContent = TOPICS.length;
    $("[data-stat='latest']").textContent = ARTICLES[0] ? I.date(ARTICLES[0].date) : "—";
  }

  // B2. Featured article (newest one marked featured: true, otherwise the newest)
  function renderFeatured() {
    var slot = $("[data-featured]");
    if (!slot || !ARTICLES.length) return;
    var f = ARTICLES.filter(function (a) { return a.featured; })[0] || ARTICLES[0];
    var ft = topicById(f.topic);
    slot.innerHTML =
      '<article class="featured panel">' +
        '<a class="featured__cover" href="' + articleUrl(f) + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + ROOT + esc(f.cover) + '" alt="" width="1600" height="1000" loading="eager"></a>' +
        '<div class="featured__body">' +
          '<div class="featured__top"><span class="label">' + esc(t("featured.label")) + ' · ' + I.date(f.date) + '</span>' +
          '<span class="pill pill--flat tone-' + ft.tone + '">' + esc(topicName(ft)) + '</span></div>' +
          '<h3><a href="' + articleUrl(f) + '">' + esc(f.title) + '</a></h3>' +
          '<p class="featured__subtitle">' + esc(f.subtitle) + '</p>' +
          (f.keyIdea ? '<div class="callout tone-lavender"><span class="callout__icon">' + ICON_SPARK + '</span>' +
            '<div><span class="label">' + esc(t("featured.keyIdea")) + '</span><p>' + esc(f.keyIdea) + '</p></div></div>' : '') +
          '<a class="btn btn--primary" href="' + articleUrl(f) + '">' + esc(t("featured.read")) + ' ' + ICON_ARROW + '</a>' +
        '</div>' +
      '</article>';
  }

  // B3. Article cards, newest first.
  //     <div data-cards data-limit="3"> on the homepage shows only the latest few;
  //     without data-limit (articles.html) every article is listed.
  var cardsEl = $("[data-cards]");

  function renderCards() {
    if (!cardsEl) return;
    var limit = parseInt(cardsEl.getAttribute("data-limit"), 10);
    var list = limit > 0 ? ARTICLES.slice(0, limit) : ARTICLES;
    cardsEl.innerHTML = list.length ? list.map(function (a) {
      var tp = topicById(a.topic);
      return '<article class="card panel' + (a.wide ? ' card--wide' : '') + '">' +
        '<div class="card__cover"><img src="' + ROOT + esc(a.cover) + '" alt="' + esc(a.coverAlt || "") + '" width="1600" height="800" loading="lazy"></div>' +
        '<div class="card__body">' +
          '<div class="card__meta"><span class="pill pill--flat tone-' + tp.tone + '">' + esc(topicName(tp)) + '</span>' +
          '<time datetime="' + esc(a.date) + '">' + I.date(a.date) + '</time></div>' +
          '<h3><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3>' +
          '<p>' + esc(a.subtitle) + '</p>' +
          '<span class="card__more" aria-hidden="true">' + esc(t("library.read")) + ' ' + ICON_ARROW + '</span>' +
        '</div></article>';
    }).join("") : '<p class="empty">' + esc(t("library.empty")) + '</p>';

    var count = $("[data-cards-count]");
    if (count) count.textContent = t(ARTICLES.length === 1 ? "library.count1" : "library.countN", { n: ARTICLES.length });
  }


  /* ---------- C. article page ---------- */

  var prose = $(".prose");
  var slug = document.body.getAttribute("data-slug");

  // C1. Reading time (≈ 220 words per minute)
  var rt = $("[data-reading-time]");
  var minutes = prose ? Math.max(1, Math.round(prose.textContent.trim().split(/\s+/).length / 220)) : 0;
  function renderReadingTime() {
    if (!prose || !rt) return;
    rt.querySelector("span").textContent = t("article.minRead", { n: minutes });
    rt.hidden = false;
  }

  // C2. Table of contents from the article's <h2> and <h3> headings
  var tocEl = $("[data-toc]");
  if (prose && tocEl) {
    var heads = prose.querySelectorAll("h2, h3");
    if (heads.length < 2) {
      tocEl.closest(".toc").hidden = true;               // not worth a TOC
    } else {
      var html = "";
      heads.forEach(function (h) {
        if (!h.id) h.id = h.textContent.toLowerCase().trim()
          .replace(/[^\wÀ-ɏ\s-]/g, "").replace(/\s+/g, "-");
        var text = h.cloneNode(true);
        var num = text.querySelector(".num"); if (num) num.remove();
        html += '<li' + (h.tagName === "H3" ? ' class="toc-sub"' : '') + '><a href="#' + h.id + '">' +
                '<span>' + esc(text.textContent.trim()) + '</span></a></li>';
      });
      tocEl.innerHTML = html;

      // Highlight the section currently being read
      var links = tocEl.querySelectorAll("a");
      if ("IntersectionObserver" in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            links.forEach(function (l) {
              l.classList.toggle("is-active", l.getAttribute("href") === "#" + entry.target.id);
            });
          });
        }, { rootMargin: "-90px 0px -70% 0px" });
        heads.forEach(function (h) { io.observe(h); });
      }
    }
  }
  function renderTocCount() {
    var count = $("[data-toc-count]");
    if (prose && count) count.textContent = t("article.sections", { n: prose.querySelectorAll("h2").length });
  }

  // C3. Reading progress bar
  var bar = $("[data-progress]");
  if (prose && bar) {
    var update = function () {
      var r = prose.getBoundingClientRect();
      var total = r.height - window.innerHeight * 0.6;
      var pct = Math.min(100, Math.max(0, (-r.top + 120) / total * 100));
      bar.style.width = pct + "%";
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // C4. Previous / next (by date). "Previous" = older, "Next" = newer.
  var pager = $("[data-pager]");
  function renderPager() {
    if (!pager || !slug) return;
    var i = -1;
    ARTICLES.forEach(function (a, n) { if (a.slug === slug) i = n; });
    if (i === -1) { pager.hidden = true; return; }   // article not registered in articles.js yet
    var older = ARTICLES[i + 1], newer = ARTICLES[i - 1];
    var cell = function (a, kind) {
      if (!a) return '<span class="pager__placeholder"></span>';
      return '<a class="panel pager__' + kind + '" href="' + a.slug + '.html">' +
             '<span class="label">' + esc(t(kind === "prev" ? "article.prev" : "article.next")) + '</span>' +
             '<strong>' + esc(a.title) + '</strong></a>';
    };
    pager.innerHTML = cell(older, "prev") + cell(newer, "next");
    if (!older && !newer) pager.hidden = true;
  }


  /* ---------- build everything, and again when the language changes ---------- */

  function renderAll() {
    renderLinks();
    renderStats();
    renderFeatured();
    renderCards();
    renderReadingTime();
    renderTocCount();
    renderPager();
  }
  renderAll();
  I.onChange(renderAll);


  /* ---------- M. Motion (skipped when the visitor prefers reduced motion) ---------- */

  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // M1. Type the hero name in, letter by letter, when the page opens.
  //     Every letter is already in place (just invisible), so nothing shifts.
  var typeEl = $("[data-type]");
  if (typeEl && !calm) {
    var chars = [];
    (function split(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 3) {
          var frag = document.createDocumentFragment();
          child.textContent.split("").forEach(function (c) {
            var s = document.createElement("span");
            s.className = "ch"; s.setAttribute("aria-hidden", "true"); s.textContent = c;
            frag.appendChild(s); chars.push(s);
          });
          node.replaceChild(frag, child);
        } else if (child.nodeType === 1) {
          split(child);
        }
      });
    })(typeEl);

    var caret = document.createElement("span");
    caret.className = "caret"; caret.setAttribute("aria-hidden", "true");
    typeEl.classList.add("typing", "is-typed");

    var n = 0;
    var step = function () {
      if (!typeEl.classList.contains("typing")) { caret.remove(); return; }   // language switched mid-typing
      var c = chars[n++];
      c.classList.add("on");
      c.parentNode.insertBefore(caret, c.nextSibling);
      if (n < chars.length) setTimeout(step, c.textContent === " " ? 120 : 65);
      else {
        typeEl.classList.remove("typing");                           // sweeps in the highlight
        setTimeout(function () { caret.remove(); }, 2400);
      }
    };
    setTimeout(step, 450);
    I.onChange(function () { typeEl.classList.remove("typing"); });
  } else if (typeEl) {
    typeEl.classList.add("is-typed");
  }

  // M2. Sections fade up once as they scroll into view.
  if (!calm && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll("#library, .creds .panel, .contact");
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        seen.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px" });
    targets.forEach(function (el) {
      el.classList.add("sr");
      el.querySelectorAll(".certs li, .toolbox .pill").forEach(function (item, i) { item.style.setProperty("--n", i); });
      seen.observe(el);
    });
  }
})();
