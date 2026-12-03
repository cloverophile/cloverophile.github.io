/* ==========================================================================
   main.js — small enhancements on top of plain HTML.
   Every page works without it; this file only:
     A. fills in your profile links (from SITE in articles.js)
     B. builds the homepage: featured article, topic list, article cards
     C. on article pages: reading time, table of contents, previous / next
   No libraries. Each part only runs if its element exists on the page.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || { links: [] };
  var TOPICS = window.TOPICS || [];
  var ARTICLES = (window.ARTICLES || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;   // newest first
  });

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

  // "2026-11-30" -> "30 Nov 2026" (parsed as a local date, so no timezone shift)
  function formatDate(iso) {
    var p = iso.split("-");
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function articleUrl(a) { return ROOT + "articles/" + a.slug + ".html"; }

  var ICON_ARROW = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg>';
  var ICON_SPARK = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 1.5v3M8 11.5v3M1.5 8h3M11.5 8h3M3.4 3.4l2 2M10.6 10.6l2 2M12.6 3.4l-2 2M5.4 10.6l-2 2"/></svg>';
  var ICON_FOLDER = '<svg class="folder" viewBox="0 0 18 15" aria-hidden="true"><path d="M1 2.5c0-.8.6-1.5 1.5-1.5h4l1.6 1.8h7.4c.8 0 1.5.7 1.5 1.5v8.2c0 .8-.7 1.5-1.5 1.5h-13C1.6 14 1 13.3 1 12.5z"/></svg>';


  /* ---------- A. profile links ---------- */
  // <ul data-links="buttons"> -> large buttons (contact section)
  // <ul data-links>           -> plain text links (footer)
  document.querySelectorAll("[data-links]").forEach(function (list) {
    var asButtons = list.getAttribute("data-links") === "buttons";
    var html = SITE.links.filter(function (l) { return l.url; }).map(function (l) {
      var external = /^https?:/.test(l.url);
      var attrs = external ? ' target="_blank" rel="noopener me"' : "";
      if (asButtons) {
        return '<li><a class="btn" href="' + esc(l.url) + '"' + attrs + '><span>' + esc(l.label) +
               ' <small>' + esc(l.note || "") + '</small></span>' + ICON_ARROW + '</a></li>';
      }
      return '<li><a href="' + esc(l.url) + '"' + attrs + '>' + esc(l.label) + '</a></li>';
    }).join("");
    if (html) list.innerHTML = html;
    else list.hidden = true;
  });

  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });


  /* ---------- B. homepage ---------- */

  // B1. Numbers in the hero board
  var statArticles = $("[data-stat='articles']");
  if (statArticles) {
    statArticles.textContent = ARTICLES.length;
    var used = {};
    ARTICLES.forEach(function (a) { used[a.topic] = true; });
    $("[data-stat='topics']").textContent = Object.keys(used).length;
    if (ARTICLES[0]) $("[data-stat='latest']").textContent = formatDate(ARTICLES[0].date);
  }

  // B2. Featured article (newest one marked featured: true, otherwise the newest)
  var featuredSlot = $("[data-featured]");
  if (featuredSlot && ARTICLES.length) {
    var f = ARTICLES.filter(function (a) { return a.featured; })[0] || ARTICLES[0];
    var ft = topicById(f.topic);
    featuredSlot.innerHTML =
      '<article class="featured panel">' +
        '<a class="featured__cover" href="' + articleUrl(f) + '" tabindex="-1" aria-hidden="true">' +
          '<img src="' + ROOT + esc(f.cover) + '" alt="" width="1600" height="1000" loading="eager"></a>' +
        '<div class="featured__body">' +
          '<div class="featured__top"><span class="label">Featured · ' + formatDate(f.date) + '</span>' +
          '<span class="pill pill--flat tone-' + ft.tone + '">' + esc(ft.name) + '</span></div>' +
          '<h3><a href="' + articleUrl(f) + '">' + esc(f.title) + '</a></h3>' +
          '<p class="featured__subtitle">' + esc(f.subtitle) + '</p>' +
          (f.keyIdea ? '<div class="callout tone-lavender"><span class="callout__icon">' + ICON_SPARK + '</span>' +
            '<div><span class="label">Key idea</span><p>' + esc(f.keyIdea) + '</p></div></div>' : '') +
          '<a class="btn btn--primary" href="' + articleUrl(f) + '">Read the article ' + ICON_ARROW + '</a>' +
        '</div>' +
      '</article>';
  }

  // B3. Topic list + article cards, with filtering
  var cardsEl = $("[data-cards]");
  var topicsEl = $("[data-topics]");
  if (cardsEl && topicsEl) {
    var params = new URLSearchParams(location.search);
    var active = params.get("topic") || "all";

    var counts = {};
    ARTICLES.forEach(function (a) { counts[a.topic] = (counts[a.topic] || 0) + 1; });

    // Sidebar buttons
    var topicItems = [{ id: "all", name: "All articles", tone: "sage" }].concat(TOPICS);
    topicsEl.innerHTML = topicItems.map(function (t) {
      var n = t.id === "all" ? ARTICLES.length : (counts[t.id] || 0);
      return '<li><button type="button" class="topic-btn tone-' + t.tone + '" data-topic="' + esc(t.id) + '"' +
             (n ? '' : ' disabled') + ' aria-pressed="false">' + ICON_FOLDER +
             '<span>' + esc(t.name) + '</span><small>' + n + '</small></button></li>';
    }).join("");

    function renderCards() {
      var list = active === "all" ? ARTICLES : ARTICLES.filter(function (a) { return a.topic === active; });
      cardsEl.innerHTML = list.length ? list.map(function (a) {
        var t = topicById(a.topic);
        return '<article class="card panel' + (a.wide ? ' card--wide' : '') + '">' +
          '<div class="card__cover"><img src="' + ROOT + esc(a.cover) + '" alt="' + esc(a.coverAlt || "") + '" width="1600" height="800" loading="lazy"></div>' +
          '<div class="card__body">' +
            '<div class="card__meta"><span class="pill pill--flat tone-' + t.tone + '">' + esc(t.name) + '</span>' +
            '<time datetime="' + esc(a.date) + '">' + formatDate(a.date) + '</time></div>' +
            '<h3><a href="' + articleUrl(a) + '">' + esc(a.title) + '</a></h3>' +
            '<p>' + esc(a.subtitle) + '</p>' +
            '<span class="card__more" aria-hidden="true">Read ' + ICON_ARROW + '</span>' +
          '</div></article>';
      }).join("") : '<p class="empty">No articles in this topic yet.</p>';

      topicsEl.querySelectorAll(".topic-btn").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-topic") === active));
      });
      var count = $("[data-cards-count]");
      if (count) count.textContent = list.length + (list.length === 1 ? " article" : " articles");
    }

    topicsEl.addEventListener("click", function (e) {
      var btn = e.target.closest(".topic-btn");
      if (!btn || btn.disabled) return;
      active = btn.getAttribute("data-topic");
      // keep the filter in the address bar so it can be shared / bookmarked
      var url = active === "all" ? location.pathname : location.pathname + "?topic=" + encodeURIComponent(active);
      history.replaceState(null, "", url + "#library");
      renderCards();
    });

    renderCards();
  }


  /* ---------- C. article page ---------- */

  var prose = $(".prose");
  var slug = document.body.getAttribute("data-slug");

  // C1. Reading time (≈ 220 words per minute)
  var rt = $("[data-reading-time]");
  if (prose && rt) {
    var words = prose.textContent.trim().split(/\s+/).length;
    rt.querySelector("span").textContent = Math.max(1, Math.round(words / 220)) + " min read";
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
      var count = $("[data-toc-count]");
      if (count) count.textContent = prose.querySelectorAll("h2").length + " sections";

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
  if (pager && slug) {
    var i = -1;
    ARTICLES.forEach(function (a, n) { if (a.slug === slug) i = n; });
    if (i !== -1) {
      var older = ARTICLES[i + 1], newer = ARTICLES[i - 1];
      var cell = function (a, kind) {
        if (!a) return '<span class="pager__placeholder"></span>';
        return '<a class="panel pager__' + kind + '" href="' + a.slug + '.html">' +
               '<span class="label">' + (kind === "prev" ? "← Previous" : "Next →") + '</span>' +
               '<strong>' + esc(a.title) + '</strong></a>';
      };
      pager.innerHTML = cell(older, "prev") + cell(newer, "next");
      if (!older && !newer) pager.hidden = true;
    } else {
      pager.hidden = true; // article not registered in articles.js yet
    }
  }

  // C5. Copy-link button
  var copyBtn = $("[data-copy-link]");
  if (copyBtn && navigator.clipboard) {
    copyBtn.addEventListener("click", function () {
      navigator.clipboard.writeText(location.href).then(function () {
        var label = copyBtn.querySelector("span");
        var old = label.textContent;
        label.textContent = "Link copied";
        setTimeout(function () { label.textContent = old; }, 1800);
      });
    });
  } else if (copyBtn) {
    copyBtn.hidden = true;
  }

  var shareLi = $("[data-share-linkedin]");
  if (shareLi) shareLi.href = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(location.href);
})();
