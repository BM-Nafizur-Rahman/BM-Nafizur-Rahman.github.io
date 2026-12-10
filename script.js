/* Builds the whole site from DATA (see data.js). You normally never need to edit this file. */
(function () {
  "use strict";
  var D = window.DATA || {};
  var P = D.profile || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function has(a) { return Array.isArray(a) && a.length > 0; }
  function icon(n) { return '<span class="material-symbols-outlined" aria-hidden="true">' + esc(n) + "</span>"; }
  function safe(u) {
    u = String(u || "").trim();
    if (/^javascript:/i.test(u)) return "#";
    return u || "#";
  }
  function ext(u) { return /^https?:/i.test(u) ? ' target="_blank" rel="noopener"' : ""; }
  function sample(o) { return o && o.sample ? '<span class="sample" title="Placeholder - replace with your own">Sample</span>' : ""; }
  function tags(list) {
    return has(list) ? '<div class="tags">' + list.map(function (t) { return '<span class="tag">' + esc(t) + "</span>"; }).join("") + "</div>" : "";
  }
  function meta(items) {
    var out = items.filter(function (i) { return i[1]; }).map(function (i) { return "<span>" + icon(i[0]) + esc(i[1]) + "</span>"; });
    return out.length ? '<div class="meta">' + out.join("") + "</div>" : "";
  }
  function head(eyebrow, title, lead) {
    return '<div class="sec-head"><span class="eyebrow">' + esc(eyebrow) + "</span><h2>" + esc(title) + "</h2>" + (lead ? "<p>" + esc(lead) + "</p>" : "") + "</div>";
  }
  function isNow(s) { return /present|current|ongoing/i.test(s || ""); }

  var S = []; // sections: {id, nav, html, cls}
  function add(id, nav, html, cls) { if (html) S.push({ id: id, nav: nav, html: html, cls: cls || "" }); }

  /* ---------- Hero ---------- */
  var words = String(P.name || "Your Name").split(/\s+/);
  var nameHtml = words.map(function (w, i) {
    return '<span' + (i === words.length - 1 ? ' class="hl"' : "") + ">" + esc(w) + "</span>";
  }).join(" ");
  var initials = words.map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
  var photo = P.photo
    ? '<img src="' + esc(P.photo) + '" alt="Portrait of ' + esc(P.name) + '" onerror="this.outerHTML=\'<div class=&quot;ph&quot;>' + esc(initials) + '</div>\'">'
    : '<div class="ph">' + esc(initials) + "</div>";
  var spin = (P.badgeText || "BRAC UNIVERSITY • COMPUTER SCIENCE • ").toUpperCase();
  var primary = has(D.projects) ? ["#projects", "See my work", "arrow_downward"] : ["#about", "About me", "arrow_downward"];
  var cf = (D.socials || []).filter(function (s) { return /codeforces/i.test(s.label); })[0];
  var socialsHtml = has(D.socials) ? '<div class="socials">' + D.socials.map(function (s) {
    return '<a class="social" href="' + esc(safe(s.url)) + '"' + ext(s.url) + ">" + icon(s.icon || "link") + esc(s.label) + "</a>";
  }).join("") + "</div>" : "";

  add("top", "Home",
    '<div class="wrap hero"><div class="hero-copy">' +
    (P.status ? '<div class="status mono"><span class="dot"></span>' + esc(P.status) + "</div>" : "") +
    '<h1 class="hero-name">' + nameHtml + "</h1>" +
    '<p class="hero-role mono">// ' + esc(P.title) + "</p>" +
    '<p class="hero-lead">' + esc(P.intro || P.tagline) + "</p>" +
    '<div class="btn-row"><a class="btn" href="' + primary[0] + '">' + esc(primary[1]) + " " + icon(primary[2]) + "</a>" +
    (P.email ? '<a class="btn ghost" href="#contact">' + icon("mail") + "Say hello</a>" : "") + "</div>" + socialsHtml + "</div>" +
    '<div class="hero-art"><div class="photo-block">' + photo + "</div>" +
    '<div class="badge-spin" aria-hidden="true"><div class="disc">' + icon("code") + '</div><svg viewBox="0 0 120 120"><defs><path id="circ" d="M60,60 m-47,0 a47,47 0 1,1 94,0 a47,47 0 1,1 -94,0"/></defs><text><textPath href="#circ">' + esc(spin + spin) + "</textPath></text></svg></div>" +
    (cf ? '<a class="chip-float" href="' + esc(safe(cf.url)) + '"' + ext(cf.url) + ">" + icon("terminal") + "Codeforces</a>" : "") + "</div></div>",
    "hero-sec");

  /* ---------- Ticker ---------- */
  var kw = has(D.keywords) ? D.keywords : [];
  if (kw.length) {
    var run = kw.map(function (k) { return "<span>" + esc(k) + "</span>"; }).join("");
    add("ticker", "", '<div class="ticker" aria-hidden="true"><div class="ticker-track">' + run + run + run + run + "</div></div>", "plain");
  }

  /* ---------- About ---------- */
  var aboutParas = has(P.aboutParagraphs) ? P.aboutParagraphs : (P.about ? [P.about] : []);
  var bento = '<div class="bento"><div class="card b-about"><h3>' + esc(P.aboutTitle || "A little about me") + "</h3><p></p>" +
    aboutParas.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>";
  bento = bento.replace("<p></p>", "");
  if (has(D.now)) bento += '<div class="card b-now"><h3>Currently exploring</h3><ul>' + D.now.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>";
  if (has(D.facts)) bento += '<div class="b-facts">' + D.facts.map(function (f) {
    return '<div class="fact"><div class="ico">' + icon(f.icon || "star") + "</div><div><b>" + esc(f.label) + '</b><span class="v">' + esc(f.value) + "</span></div></div>";
  }).join("") + "</div>";
  bento += "</div>";
  add("about", "About", head("About", P.aboutHeadline || "Who's behind the code") + bento);

  /* ---------- Focus ---------- */
  if (has(D.focus)) add("focus", "Focus", head("What I do", "Where I like to spend my time", "The areas I'm building skills in right now.") +
    '<div class="grid">' + D.focus.map(function (f, i) {
      return '<div class="card focus-card"><div class="head-row"><div class="ico' + (i % 2 ? " pop" : "") + '">' + icon(f.icon || "bolt") + "</div>" + sample(f) + "</div><h3>" + esc(f.title) + "</h3><p>" + esc(f.description) + "</p></div>";
    }).join("") + "</div>");

  /* ---------- Education ---------- */
  if (has(D.education)) add("education", "Education", head("Education", "Where I've been learning") +
    '<div class="tl">' + D.education.map(function (e) {
      return '<div class="card' + (isNow(e.status) ? " now" : "") + '"><div class="head-row"><div><h3>' + esc(e.school) + '</h3><div class="sub">' + esc(e.degree) + "</div></div><div class=\"right\">" + sample(e) +
        (e.status ? '<span class="badge' + (isNow(e.status) ? " now" : "") + '">' + esc(e.status) + "</span>" : "") + "</div></div>" +
        meta([["location_on", e.location], ["calendar_month", e.period], ["grade", e.grade]]) +
        (e.description ? "<p>" + esc(e.description) + "</p>" : "") +
        (has(e.courses) ? tags(e.courses) : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Experience ---------- */
  if (has(D.experience)) add("experience", "Experience", head("Experience", "Hands-on so far") +
    '<div class="tl">' + D.experience.map(function (e) {
      return '<div class="card' + (isNow(e.status) ? " now" : "") + '"><div class="head-row"><div><h3>' + esc(e.role) + '</h3><div class="sub">' + esc(e.org) + '</div></div><div class="right">' + sample(e) +
        (e.status ? '<span class="badge' + (isNow(e.status) ? " now" : "") + '">' + esc(e.status) + "</span>" : "") + "</div></div>" +
        meta([["location_on", e.location], ["calendar_month", e.period]]) +
        (e.description ? "<p>" + esc(e.description) + "</p>" : "") +
        (has(e.points) ? "<ul>" + e.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Projects ---------- */
  if (has(D.projects)) add("projects", "Projects", head("Projects", "Things I've built", "A few projects. Click through to see the code.") +
    '<div class="grid">' + D.projects.map(function (p) {
      return '<article class="card proj"><div class="proj-top">' + icon(p.icon || "deployed_code") + "<div class=\"right\">" + sample(p) +
        (p.type ? '<span class="badge">' + esc(p.type) + "</span>" : "") + '</div></div><div class="proj-body"><h3>' + esc(p.title) + "</h3>" +
        (p.year ? '<div class="meta"><span>' + icon("calendar_month") + esc(p.year) + "</span></div>" : "") +
        "<p>" + esc(p.description) + "</p>" + tags(p.tech) +
        (p.url ? '<a class="link-inline" href="' + esc(safe(p.url)) + '"' + ext(p.url) + ">" + esc(p.linkLabel || "View project") + " " + icon("arrow_outward") + "</a>" : "") + "</div></article>";
    }).join("") + "</div>");

  /* ---------- Skills ---------- */
  if (has(D.skills)) add("skills", "Skills", head("Skills", "Toolbox") +
    '<div class="skill-groups">' + D.skills.map(function (s) {
      return '<div class="card"><div class="head-row"><h3>' + icon(s.icon || "star") + esc(s.group) + "</h3>" + sample(s) + "</div>" + tags(s.items) + "</div>";
    }).join("") + "</div>");

  /* ---------- Coding profiles ---------- */
  if (has(D.coding)) add("coding", "Coding", head("Competitive programming", "Problem solving", "Where I practice and compete.") +
    '<div class="grid">' + D.coding.map(function (c) {
      return '<div class="card code-card"><div class="head-row"><span class="badge">' + esc(c.platform) + "</span>" + sample(c) + '</div><div class="handle">' + esc(c.handle) + "</div>" +
        (c.note ? '<div class="sub">' + esc(c.note) + "</div>" : "") +
        (c.url ? '<a class="link-inline" href="' + esc(safe(c.url)) + '"' + ext(c.url) + ">View profile " + icon("arrow_outward") + "</a>" : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Research ---------- */
  if (has(D.research)) add("research", "Research", head("Research", "Ideas I'm exploring") +
    '<div class="grid">' + D.research.map(function (r) {
      return '<div class="card"><div class="head-row"><h3>' + esc(r.title) + "</h3>" + sample(r) + "</div>" +
        (r.status ? '<div class="meta"><span class="badge">' + esc(r.status) + "</span></div>" : "") + "<p>" + esc(r.description) + "</p>" +
        (r.url ? '<a class="link-inline" href="' + esc(safe(r.url)) + '"' + ext(r.url) + ">Read more " + icon("arrow_outward") + "</a>" : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Achievements ---------- */
  if (has(D.achievements)) add("achievements", "Achievements", head("Achievements", "Milestones") +
    '<div class="grid">' + D.achievements.map(function (a, i) {
      return '<div class="card achv"><div class="ico' + (i % 2 ? " pop" : "") + '">' + icon(a.icon || "emoji_events") + '</div><div><div class="head-row"><h3>' + esc(a.title) + "</h3>" + sample(a) + "</div><p>" + esc(a.description) + "</p></div></div>";
    }).join("") + "</div>");

  /* ---------- Certifications ---------- */
  if (has(D.certifications)) add("certifications", "Certificates", head("Certifications", "Always learning") +
    '<div class="grid">' + D.certifications.map(function (c) {
      return '<div class="card"><div class="head-row"><div class="ico">' + icon("workspace_premium") + "</div>" + sample(c) + "</div><h3 style=\"margin-top:14px\">" + esc(c.title) + '</h3><div class="sub">' + esc(c.issuer) + "</div>" +
        (c.year ? '<div class="meta"><span>' + icon("calendar_month") + esc(c.year) + "</span></div>" : "") +
        (c.url ? '<a class="link-inline" href="' + esc(safe(c.url)) + '"' + ext(c.url) + ">View certificate " + icon("arrow_outward") + "</a>" : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Activities ---------- */
  if (has(D.activities)) add("activities", "Activities", head("Beyond the classroom", "Co-curricular activities") +
    '<div class="list-clean">' + D.activities.map(function (a) {
      var o = typeof a === "string" ? { text: a } : a;
      return '<div class="row"><div class="ico pop">' + icon(o.icon || "groups") + '</div><div class="t">' + esc(o.text) + "</div>" + sample(o) + "</div>";
    }).join("") + "</div>");

  /* ---------- Family Gallery ---------- */
  var familyPhotos = Array.isArray(D.familyGallery) ? D.familyGallery : [];
  add("family", "Family", head("Family moments", "A little piece of home", "The people and moments that make every memory special.") +
    (has(familyPhotos)
      ? '<div class="family-gallery">' + familyPhotos.map(function (f) {
          return '<a class="family-photo" href="' + esc(safe(f.image)) + '"' + ext(f.image) + ' aria-label="Open ' + esc(f.alt || f.caption || "family photo") + '">' +
            '<img src="' + esc(safe(f.image)) + '" alt="' + esc(f.alt || f.caption || "Family memory") + '" loading="lazy">' +
            '<span class="family-photo-caption">' + (f.date ? '<small>' + esc(f.date) + '</small>' : '') +
            (f.caption ? '<strong>' + esc(f.caption) + '</strong>' : '') + '</span></a>';
        }).join("") + '</div>'
      : '<div class="family-empty card"><div class="family-empty-icon">' + icon("photo_library") + '</div><div><h3>Your family memories belong here.</h3><p>Add your favourite family photos to the <code>family/</code> folder in this repository, then list their paths and captions in <code>data.js</code> under <code>familyGallery</code>.</p></div></div>'));

  /* ---------- Hobbies ---------- */
  if (has(D.hobbies)) add("hobbies", "Hobbies", head("Off the keyboard", "Hobbies") +
    '<div class="grid">' + D.hobbies.map(function (h) {
      return '<div class="card hobby"><div class="head-row"><h3>' + icon(h.icon || "favorite") + esc(h.title) + "</h3>" + sample(h) + "</div><p>" + esc(h.description) + "</p>" + tags(h.genres) +
        (has(h.links) ? '<div class="btn-row">' + h.links.map(function (l) {
          return '<a class="mini-link" style="background:' + esc(l.color || "#1b2f5b") + '" href="' + esc(safe(l.url)) + '"' + ext(l.url) + ">" + esc(l.label) + "</a>";
        }).join("") + "</div>" : "") + "</div>";
    }).join("") + "</div>");

  /* ---------- Contact ---------- */
  add("contact", "Contact",
    '<div class="wrap"><div class="contact-card"><span class="eyebrow" style="color:#fff">Contact</span><h2>' + esc(P.contactHeadline || "Let's build something together.") + "</h2><p>" +
    esc(P.contactText || "Have a question, an idea or an opportunity? My inbox is open.") + '</p><div class="mail-row">' +
    (P.email ? '<span class="mail-box" id="mailText">' + esc(P.email) + '</span><button class="btn" id="copyBtn" type="button">' + icon("content_copy") + '<span id="copyLabel">Copy email</span></button>' : "") + "</div>" +
    (has(D.socials) ? '<div class="socials">' + D.socials.filter(function (s) { return !/^mailto:/i.test(s.url); }).map(function (s) {
      return '<a class="social" href="' + esc(safe(s.url)) + '"' + ext(s.url) + ">" + icon(s.icon || "link") + esc(s.label) + "</a>";
    }).join("") + "</div>" : "") + "</div></div>", "contact");

  /* ---------- Assemble ---------- */
  var root = document.getElementById("app");
  var logoText = esc(words[0].replace(/\.$/, "")) + "<i>.</i>";
  var navItems = S.filter(function (s) { return s.nav; });
  root.innerHTML =
    '<header class="topbar"><nav class="pill" aria-label="Main"><a class="logo" href="#top">' + logoText + '</a><div class="links" id="links">' +
    navItems.filter(function (s) { return s.id !== "top"; }).map(function (s) { return '<a href="#' + s.id + '" data-id="' + s.id + '">' + esc(s.nav) + "</a>"; }).join("") +
    '</div><button class="icon-btn" id="themeBtn" type="button" aria-label="Toggle dark mode">' + icon("dark_mode") + "</button></nav></header><main>" +
    S.map(function (s) {
      if (s.cls === "hero-sec") return '<div id="' + s.id + '">' + s.html + "</div>";
      if (s.cls === "plain") return s.html;
      if (s.cls === "contact") return '<section class="contact" id="' + s.id + '">' + s.html + "</section>";
      return '<section id="' + s.id + '"><div class="wrap">' + s.html + "</div></section>";
    }).join("") + '</main><footer><div class="wrap"><span>© ' + new Date().getFullYear() + " " + esc(P.name) + '</span><a href="#top">Back to top ↑</a></div></footer>';

  document.title = P.name ? P.name + (P.title ? " | " + P.title : "") : "Portfolio";
  var md = document.querySelector('meta[name="description"]');
  if (md && P.tagline) md.setAttribute("content", P.tagline);

  /* ---------- Active link on scroll ---------- */
  var linkMap = {};
  [].forEach.call(document.querySelectorAll("#links a"), function (a) { linkMap[a.getAttribute("data-id")] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          Object.keys(linkMap).forEach(function (k) { linkMap[k].classList.remove("active"); });
          var a = linkMap[e.target.id];
          if (a) { a.classList.add("active"); if (a.scrollIntoView) { try { a.parentNode.scrollTo({ left: a.offsetLeft - 40, behavior: "smooth" }); } catch (x) {} } }
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    [].forEach.call(document.querySelectorAll("main section"), function (s) { io.observe(s); });
  }

  /* ---------- Copy email ---------- */
  var cb = document.getElementById("copyBtn");
  if (cb) cb.addEventListener("click", function () {
    var lab = document.getElementById("copyLabel");
    function done(ok) { lab.textContent = ok ? "Copied!" : "Select and copy"; setTimeout(function () { lab.textContent = "Copy email"; }, 1800); }
    function fallback() {
      try {
        var r = document.createRange(); r.selectNodeContents(document.getElementById("mailText"));
        var sel = window.getSelection(); sel.removeAllRanges(); sel.addRange(r); done(false);
      } catch (e) { done(false); }
    }
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(P.email).then(function () { done(true); }, fallback);
      else fallback();
    } catch (e) { fallback(); }
  });

  /* ---------- Theme ---------- */
  var html = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  var prefersDark = window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches;
  function setTheme(t) {
    html.setAttribute("data-theme", t);
    var ic = document.querySelector("#themeBtn .material-symbols-outlined");
    if (ic) ic.textContent = t === "dark" ? "light_mode" : "dark_mode";
    try { localStorage.setItem("theme", t); } catch (e) {}
  }
  setTheme(saved || (prefersDark ? "dark" : "light"));
  document.getElementById("themeBtn").addEventListener("click", function () {
    setTheme(html.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });
})();
