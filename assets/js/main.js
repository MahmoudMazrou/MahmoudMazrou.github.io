(function () {
  "use strict";

  var D = window.SITE_DATA;
  if (!D) return;
  var root = document.documentElement;
  var C = D.common;
  var lang = "en";
  var repos = null; // null = not loaded / failed, array = loaded

  function store(key, val) {
    try {
      if (val === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, val);
    } catch (e) {}
    return null;
  }

  function h(tag, attrs, children) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
        if (k === "text") n.textContent = attrs[k];
        else n.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function fill(str) {
    return String(str).replace(/\{years\}/g, C.years);
  }

  function ext(href, text, cls) {
    return h("a", { href: href, class: cls, target: "_blank", rel: "noopener noreferrer", text: text });
  }

  function section(id, heading, intro) {
    var s = document.getElementById(id);
    s.textContent = "";
    var wrap = h("div", { class: "container" });
    wrap.appendChild(h("h2", { class: "section-title", id: id + "-title", text: heading }));
    if (intro) wrap.appendChild(h("p", { class: "section-intro", text: intro }));
    s.setAttribute("aria-labelledby", id + "-title");
    s.appendChild(wrap);
    return wrap;
  }

  /* ---------- sections ---------- */

  function renderHeader(t) {
    document.title = t.meta.title;
    var nav = document.getElementById("nav");
    nav.textContent = "";
    nav.setAttribute("aria-label", t.ui.menuLabel);
    t.nav.forEach(function (item) {
      if (item.id === "writing" && !t.writing.items.length) return;
      nav.appendChild(h("a", { href: "#" + item.id, text: item.label }));
    });
    document.querySelector(".skip-link").textContent = t.ui.skip;
    var lb = document.getElementById("lang-toggle");
    lb.textContent = t.ui.langBtn;
    lb.setAttribute("aria-label", t.ui.langLabel);
    document.getElementById("theme-toggle").setAttribute("aria-label", t.ui.themeLabel);
    document.getElementById("footer-text").textContent = t.ui.footer;
    document.getElementById("footer-name").textContent = C.name + " · " + new Date().getFullYear();
  }

  function renderHero(t) {
    var s = document.getElementById("hero");
    s.textContent = "";
    var text = h("div", { class: "hero-text" }, [
      h("p", { class: "eyebrow", text: t.hero.greeting }),
      h("h1", { text: C.name }),
      h("p", { class: "hero-title", text: t.hero.title }),
      h("p", { class: "hero-lead", text: t.hero.valueProp }),
      C.years ? h("p", { class: "hero-meta", text: fill(t.hero.experience) }) : null,
      h("div", { class: "cta-row" }, [
        h("a", { class: "btn btn-primary", href: "#contact", text: t.hero.ctaContact }),
        ext(C.github, t.hero.ctaGithub, "btn btn-ghost"),
        ext(C.linkedin, t.hero.ctaLinkedin, "btn btn-ghost"),
      ]),
    ]);
    var avatar = h("img", {
      class: "avatar",
      src: "assets/img/avatar.jpg",
      alt: t.hero.avatarAlt,
      width: "208",
      height: "208",
    });
    s.appendChild(h("div", { class: "container hero-grid" }, [text, h("div", { class: "hero-media" }, [avatar])]));
  }

  function renderAbout(t) {
    var w = section("about", t.about.heading);
    var body = h("div", { class: "prose" });
    t.about.paragraphs.forEach(function (p) {
      body.appendChild(h("p", { text: p }));
    });
    var f = t.about.facts;
    var rows = [];
    if (C.years) rows.push([f.experience, fill(f.experienceValue)]);
    if (C.startYear) rows.push([f.since, C.startYear]);
    if (t.about.currentRole) rows.push([f.role, t.about.currentRole]);
    if (t.about.education) rows.push([f.education, t.about.education]);
    rows.push([f.location, f.locationValue]);
    var dl = h("dl", { class: "facts" });
    rows.forEach(function (r) {
      dl.appendChild(h("div", null, [h("dt", { text: r[0] }), h("dd", { text: r[1] })]));
    });
    w.appendChild(h("div", { class: "about-grid" }, [body, dl]));
  }

  function renderSkills(t) {
    var w = section("skills", t.skills.heading, t.skills.intro);
    var grid = h("div", { class: "skill-grid" });
    t.skills.groups.forEach(function (g) {
      var ul = h("ul", { class: "chips", role: "list" });
      g.items.forEach(function (i) {
        ul.appendChild(h("li", { text: i }));
      });
      grid.appendChild(h("div", { class: "card" }, [h("h3", { text: g.title }), ul]));
    });
    w.appendChild(grid);
  }

  var showAll = false;
  var VISIBLE = 6;

  function projectCard(t, p, en) {
    var links = p.links || (en && en.links) || {};
    var card = h("article", { class: "card project" }, [
      p.category ? h("p", { class: "eyebrow", text: p.category }) : null,
      h("h3", { text: p.name }),
      h("p", { class: "project-desc", text: p.description }),
    ]);
    var row = h("div", { class: "project-links" });
    ["googlePlay", "appStore", "website"].forEach(function (k) {
      if (links[k]) row.appendChild(ext(links[k], t.work.storeLabels[k], "link-arrow"));
    });
    if (row.childNodes.length) card.appendChild(row);
    return card;
  }

  function renderWork(t) {
    if (!t.work) return; // work section hidden for now
    var w = section("work", t.work.heading, t.work.intro);
    var grid = h("div", { class: "work-grid" });
    var list = t.work.projects.filter(function (p) {
      return p.name;
    });
    list.forEach(function (p, idx) {
      if (!showAll && idx >= VISIBLE) return;
      grid.appendChild(projectCard(t, p, D.en.work.projects[idx]));
    });
    w.appendChild(grid);
    if (list.length > VISIBLE) {
      var btn = h("button", { class: "btn btn-ghost show-all", type: "button", "aria-expanded": String(showAll), text: showAll ? t.work.showLess : t.work.showAll });
      btn.addEventListener("click", function () {
        showAll = !showAll;
        renderWork(D[lang]);
        var b = document.querySelector("#work .show-all");
        if (b) b.focus();
      });
      w.appendChild(h("div", { class: "show-all-row" }, [btn]));
    }
    w.appendChild(h("p", { class: "footnote", text: t.work.footnote }));
    var pers = (t.work.personal.projects || []).filter(function (p) {
      return p.name;
    });
    if (pers.length) {
      var box = h("div", { class: "personal" }, [h("h3", { class: "personal-title", text: t.work.personal.heading })]);
      var pg = h("div", { class: "personal-grid" });
      pers.forEach(function (p, idx) {
        pg.appendChild(projectCard(t, p, D.en.work.personal.projects[idx]));
      });
      box.appendChild(pg);
      w.appendChild(box);
    }
  }

  function repoDate(iso) {
    try {
      return new Date(iso).toLocaleDateString(lang === "ar" ? "ar" : "en", { year: "numeric", month: "short" });
    } catch (e) {
      return "";
    }
  }

  function renderOpenSource(t) {
    var o = t.openSource;
    var w = section("open-source", o.heading, o.intro);
    var pkg = C.openSourcePackage || o.comingSoonDefault;
    var grid = h("div", { class: "os-grid" });
    grid.appendChild(
      h("div", { class: "card coming" }, [
        h("p", { class: "eyebrow", text: o.comingSoon }),
        h("h3", { text: pkg, dir: "ltr", class: "mono" }),
        h("p", { text: o.comingSoonText }),
        h("div", { class: "cta-row" }, [
          ext("https://pub.dev/packages/" + pkg, "pub.dev", "btn btn-primary"),
          ext("https://github.com/" + C.githubUser + "/" + pkg, "GitHub", "btn btn-ghost"),
        ]),
      ])
    );
    var list = h("div", { class: "card repos" }, [h("h3", { text: o.reposHeading })]);
    if (repos && repos.length) {
      var ul = h("ul", { class: "repo-list", role: "list" });
      repos.forEach(function (r) {
        var meta = [];
        if (r.language) meta.push(r.language);
        if (r.stargazers_count) meta.push("★ " + r.stargazers_count);
        var d = repoDate(r.pushed_at || r.updated_at);
        if (d) meta.push(o.updated + " " + d);
        ul.appendChild(
          h("li", null, [
            ext(r.html_url, r.name, "repo-name"),
            r.description ? h("p", { text: r.description }) : null,
            h("small", { text: meta.join(" · ") }),
          ])
        );
      });
      list.appendChild(ul);
    }
    list.appendChild(ext(C.github, o.seeGithub + " →", "link-arrow"));
    grid.appendChild(list);
    w.appendChild(grid);
  }

  function renderWriting(t) {
    var s = document.getElementById("writing");
    if (!t.writing.items.length) {
      s.textContent = "";
      s.hidden = true;
      return;
    }
    s.hidden = false;
    var w = section("writing", t.writing.heading, t.writing.intro);
    var ul = h("ul", { class: "article-list", role: "list" });
    t.writing.items.forEach(function (a) {
      ul.appendChild(
        h("li", { class: "card" }, [
          h("h3", { text: a.title }),
          a.summary ? h("p", { text: a.summary }) : null,
          a.url ? ext(a.url, t.writing.read + " →", "link-arrow") : null,
        ])
      );
    });
    w.appendChild(ul);
  }

  function renderContact(t) {
    var w = section("contact", t.contact.heading);
    w.appendChild(h("p", { class: "section-intro", text: t.contact.text }));
    var row = h("div", { class: "cta-row" });
    if (C.email) row.appendChild(h("a", { class: "btn btn-primary", href: "mailto:" + C.email, text: t.contact.email }));
    row.appendChild(ext(C.linkedin, t.contact.linkedin, C.email ? "btn btn-ghost" : "btn btn-primary"));
    row.appendChild(ext(C.github, t.contact.github, "btn btn-ghost"));
    w.appendChild(row);
    w.appendChild(h("p", { class: "location", text: t.contact.location }));
  }

  function render() {
    var t = D[lang];
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    renderHeader(t);
    renderHero(t);
    renderAbout(t);
    renderSkills(t);
    renderWork(t);
    renderOpenSource(t);
    renderWriting(t);
    renderContact(t);
  }

  /* ---------- GitHub repos ---------- */

  function loadRepos() {
    if (!window.fetch) return;
    fetch("https://api.github.com/users/" + encodeURIComponent(C.githubUser) + "/repos?sort=updated&per_page=30", {
      headers: { Accept: "application/vnd.github+json" },
    })
      .then(function (r) {
        if (!r.ok) throw new Error("status " + r.status);
        return r.json();
      })
      .then(function (list) {
        if (!Array.isArray(list)) return;
        repos = list
          .filter(function (r) {
            // Only curated repos (data.js → featuredRepos); old/demo repos stay off the site.
            return !r.fork && !r.archived && (C.featuredRepos || []).indexOf(r.name) !== -1;
          })
          .slice(0, 6);
        renderOpenSource(D[lang]);
      })
      .catch(function () {
        /* fail silently: static "See GitHub" link stays */
      });
  }

  /* ---------- theme ---------- */

  function applyTheme(th) {
    if (th === "light" || th === "dark") root.setAttribute("data-theme", th);
    else root.removeAttribute("data-theme");
  }

  function currentTheme() {
    var a = root.getAttribute("data-theme");
    if (a) return a;
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  /* ---------- init ---------- */

  var savedLang = store("lang");
  if (savedLang === "ar" || savedLang === "en") lang = savedLang;
  applyTheme(store("theme"));

  document.getElementById("lang-toggle").addEventListener("click", function () {
    lang = lang === "en" ? "ar" : "en";
    store("lang", lang);
    render();
  });
  document.getElementById("theme-toggle").addEventListener("click", function () {
    var next = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    store("theme", next);
  });

  render();
  loadRepos();
})();
