/* ==========================================================================
   i18n.js — interface language (English / Azerbaijani)
   --------------------------------------------------------------------------
   Only the site's interface is translated: menus, buttons, labels, the
   homepage texts. Article text stays in the language it was written in.

   How it works:
     <span data-i18n="nav.articles">Articles</span>      -> text is replaced
     <h1 data-i18n-html="hero.h1">…</h1>                    -> HTML is replaced
     <h1 data-i18n-attr="aria-label:hero.h1Label">       -> attribute(s) replaced
   The English text stays in the HTML as the default.

   To add or change a translation, edit DICT below (same key in "en" and "az").
   Loaded in <head> so the language is known before the page paints.
   ========================================================================== */
(function () {
  var KEY = "cloverophile-lang";

  var DICT = {
    en: {
      "skip.content": "Skip to content",
      "skip.article": "Skip to article",
      "nav.articles": "Articles",
      "nav.contact": "Contact",
      "nav.home": "Home",
      "ui.theme": "Toggle dark mode",
      "ui.lang": "Azərbaycan dilinə keç",
      "ui.writtenBy": "written by",

      "hero.h1": "Hi, I'm <span class=\"mark\">Turana Rashidova</span>",
      "hero.h1Label": "Hi, I'm Turana Rashidova",
      "hero.title": "Governance, Risk & Compliance",
      "hero.intro": "I write about information security in all its breadth: how it is governed and regulated, how risk is weighed, what research shows, and how things work in practice. Whatever I'm learning or thinking through ends up here.",
      "hero.pillInfosec": "Information security",
      "hero.pillCity": "Baku, Azerbaijan",
      "hero.read": "Read the articles",
      "hero.contact": "Get in touch",
      "board.articles": "Articles",
      "board.topics": "Topics",
      "board.latest": "Latest",
      "board.legend": "a new article",
      "board.noteLabel": "In this publication",
      "board.note": "My articles, research and notes on information security.",

      "featured.sr": "Featured article",
      "featured.label": "Featured",
      "featured.keyIdea": "Key idea",
      "featured.read": "Read the article",

      "library.label": "Library",
      "library.title": "Articles & research notes",
      "library.latestLabel": "Latest",
      "library.latestTitle": "Recent articles",
      "library.viewAll": "All articles",
      "library.pageIntro": "Every article and research note, newest first. Pick one and start reading.",
      "library.read": "Read",
      "library.count1": "{n} article",
      "library.countN": "{n} articles",
      "library.empty": "No articles yet. The first ones are on the way.",

      "creds.certs": "Certifications",
      "creds.tools": "Frameworks & tools",

      "contact.label": "Contact",
      "contact.title": "Let's talk security.",
      "contact.text": "I'm open to conversations about GRC, regulatory compliance, and anything I've written here.",
      "link.LinkedIn": "LinkedIn",
      "link.Email": "Email",

      "footer.rights": "All rights reserved",

      "article.inThis": "In this article",
      "article.sections": "{n} sections",
      "article.minRead": "{n} min read",
      "article.prev": "← Previous",
      "article.next": "Next →",
      "article.allArticles": "All articles",

      "404.label": "Error 404",
      "404.title": "No route to host.",
      "404.text": "The page you asked for doesn't exist, or it has moved. Every article is listed on the Articles page.",
      "404.back": "Back to home"
    },

    az: {
      "skip.content": "Məzmuna keç",
      "skip.article": "Məqaləyə keç",
      "nav.articles": "Məqalələr",
      "nav.contact": "Əlaqə",
      "nav.home": "Ana səhifə",
      "ui.theme": "Qaranlıq rejimi aç / bağla",
      "ui.lang": "Switch to English",
      "ui.writtenBy": "müəllif",

      "hero.h1": "Salam, mən <span class=\"mark\">Turanə Rəşidova</span>",
      "hero.h1Label": "Salam, mən Turanə Rəşidova",
      "hero.title": "İdarəetmə, risk və uyğunluq",
      "hero.intro": "İnformasiya təhlükəsizliyi ilə bağlı oxuduğum, öyrəndiyim və araşdırdığım bütün mövzular haqqında qeydlərim burada toplanır.",
      "hero.pillInfosec": "İnformasiya təhlükəsizliyi",
      "hero.pillCity": "Bakı, Azərbaycan",
      "hero.read": "Məqalələri oxu",
      "hero.contact": "Əlaqə saxla",
      "board.articles": "Məqalələr",
      "board.topics": "Kateqoriyalar",
      "board.latest": "Sonuncu",
      "board.legend": "yeni məqalə",
      "board.noteLabel": "Bu nəşrdə",
      "board.note": "İnformasiya təhlükəsizliyi haqqında məqalələr və qeydlərim.",

      "featured.sr": "Seçilmiş məqalə",
      "featured.label": "Seçilmiş",
      "featured.keyIdea": "Əsas fikir",
      "featured.read": "Məqaləni oxu",

      "library.label": "Kitabxana",
      "library.title": "Məqalələr və tədqiqat qeydləri",
      "library.latestLabel": "Ən son",
      "library.latestTitle": "Son məqalələr",
      "library.viewAll": "Bütün məqalələr",
      "library.pageIntro": "Bütün məqalə və tədqiqat qeydləri, ən yenisi əvvəldə. İstədiyinizi seçib oxuyun.",
      "library.read": "Oxu",
      "library.count1": "{n} məqalə",
      "library.countN": "{n} məqalə",
      "library.empty": "Hələ məqalə yoxdur. İlk yazılar yoldadır.",

      "creds.certs": "Sertifikatlar",
      "creds.tools": "Standartlar və alətlər",

      "contact.label": "Əlaqə",
      "contact.title": "Gəlin təhlükəsizlikdən danışaq.",
      "contact.text": "GRC, normativ uyğunluq və burada yazdığım hər şey barədə söhbətə açığam.",
      "link.LinkedIn": "LinkedIn",
      "link.Email": "E-poçt",

      "footer.rights": "Bütün hüquqlar qorunur",

      "article.inThis": "Bu məqalədə",
      "article.sections": "{n} bölmə",
      "article.minRead": "{n} dəq oxu",
      "article.prev": "← Əvvəlki",
      "article.next": "Növbəti →",
      "article.allArticles": "Bütün məqalələr",

      "404.label": "Xəta 404",
      "404.title": "Səhifə tapılmadı.",
      "404.text": "Axtardığınız səhifə mövcud deyil və ya başqa ünvana köçürülüb. Bütün məqalələr “Məqalələr” səhifəsindədir.",
      "404.back": "Ana səhifəyə qayıt"
    }
  };

  var MONTHS = {
    en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    az: ["yanvar", "fevral", "mart", "aprel", "may", "iyun", "iyul", "avqust", "sentyabr", "oktyabr", "noyabr", "dekabr"]
  };

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  var guess = (navigator.language || "").toLowerCase().indexOf("az") === 0 ? "az" : "en";
  var lang = saved();
  if (!DICT[lang]) lang = guess;

  var listeners = [];
  var root = document.documentElement;
  root.setAttribute("data-ui-lang", lang);

  var I = {
    lang: lang,
    applied: false,

    t: function (key, vars) {
      var s = DICT[I.lang][key];
      if (s == null) s = DICT.en[key];
      if (s == null) return key;
      if (vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
      return s;
    },

    // "2026-12-08" -> "8 Dec 2026" / "8 dekabr 2026";  "2026-03" -> "Mar 2026" / "Mart 2026"
    date: function (iso) {
      var p = String(iso).split("-");
      var m = MONTHS[I.lang][(+p[1] || 1) - 1];
      if (!p[2]) return (I.lang === "az" ? m.charAt(0).toUpperCase() + m.slice(1) : m) + " " + p[0];
      return (+p[2]) + " " + m + " " + p[0];
    },

    apply: function (scope) {
      scope = scope || document;
      scope.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = I.t(el.getAttribute("data-i18n")); });
      scope.querySelectorAll("[data-i18n-html]").forEach(function (el) { el.innerHTML = I.t(el.getAttribute("data-i18n-html")); });
      scope.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
          var kv = pair.split(":");
          if (kv.length === 2) el.setAttribute(kv[0].trim(), I.t(kv[1].trim()));
        });
      });
      // Dates written in the HTML: <time datetime="2026-03" data-i18n-date>
      scope.querySelectorAll("[data-i18n-date]").forEach(function (el) { el.textContent = I.date(el.getAttribute("datetime")); });
      root.setAttribute("data-ui-lang", I.lang);
      // Pages whose content has a fixed language (articles) keep their own lang attribute.
      if (document.body && !document.body.hasAttribute("data-content-lang")) root.lang = I.lang;
      document.querySelectorAll("[data-lang-toggle]").forEach(function (b) { b.setAttribute("aria-label", I.t("ui.lang")); });
      I.applied = true;
    },

    set: function (next) {
      if (!DICT[next] || next === I.lang) return;
      I.lang = next;
      try { localStorage.setItem(KEY, next); } catch (e) { /* private mode: ignore */ }
      I.apply(document);
      listeners.forEach(function (fn) { fn(next); });
    },

    onChange: function (fn) { listeners.push(fn); }
  };

  window.I18N = I;

  document.addEventListener("DOMContentLoaded", function () {
    if (!I.applied) I.apply(document);   // pages without main.js (e.g. 404)
    document.querySelectorAll("[data-lang-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () { I.set(I.lang === "az" ? "en" : "az"); });
    });
  });
})();
