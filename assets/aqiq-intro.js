/* AQIQ opening intro (preview): logo animation -> offerings + short reviews -> showroom renders/video -> home hero.
   PREVIEW APPROVAL MODE: shows on EVERY page load (seen flag cleared, never set) with a visible
   Replay Intro button, until Faraz approves it. Flip PREVIEW_ALWAYS to false to restore
   once-per-session + the dashboard on/off toggle. Skippable. Editable in Dashboard -> Home Media -> Opening Intro.
   Config: localStorage "aqiq-intro-v1" (same browser-local model as the rest of the dashboard). */
(function () {
  "use strict";
  var KEY = "aqiq-intro-v1", SEEN = "aqiq-intro-seen-v1";
  var PREVIEW_ALWAYS = false; // live: once per visitor session
  function clearSeen() { try { sessionStorage.removeItem(SEEN); } catch (e) {} try { localStorage.removeItem(SEEN); } catch (e) {} }
  var DEFAULT_REVIEWS = [
    { id: "review-aisha-al-malki", name: "Aisha Al-Malki — Riyadh", rating: 0, text: "Aqiq Furniture transformed my living room into a luxurious and comfortable space. The quality and design are exceptional.", textAr: "حوّلت عقيق للأثاث غرفة معيشتي إلى مساحة فاخرة ومريحة. الجودة والتصميم استثنائيان.", status: "published" },
    { id: "review-omar-al-faisal", name: "Omar Al-Faisal — Jeddah", rating: 0, text: "I am very satisfied with the bedroom set. The delivery was fast, and the team was professional.", textAr: "أنا راضٍ جداً عن طقم غرفة النوم. كان التوصيل سريعاً والفريق محترفاً.", status: "published" },
    { id: "review-layla-al-rashid", name: "Layla Al-Rashid — Dammam", rating: 0, text: "The office furniture is both stylish and functional. It has greatly improved my workspace.", textAr: "أثاث المكتب أنيق وعملي في آن واحد، وقد حسّن مساحة عملي كثيراً.", status: "published" }
  ];
  /* Clear HD renders (2048px, with a 1280px variant for phones). Original AQIQ
     renders in the style of high-end interior visualisation — no third-party
     renders are copied. Uploads in the dashboard still replace these. */
  function hd(file, name, nameAr) {
    var E = window.__AQIQ_INTRO_HD || {}, key = file.replace("render-", "");
    if (E[key]) return { type: "image", src: E[key],
      srcset: (E[key + "1280"] ? E[key + "1280"] + " 1280w, " : "") + E[key] + " 2048w",
      name: name, nameAr: nameAr };
    return { type: "image", src: "assets/intro/" + file + ".webp",
      srcset: "assets/intro/" + file + "-1280.webp 1280w, assets/intro/" + file + ".webp 2048w",
      name: name, nameAr: nameAr };
  }
  var HD_MEDIA = [
    hd("render-living", "Double-height living — marble, brass & palm garden", "معيشة بارتفاع مزدوج — رخام ونحاس وحديقة نخيل"),
    hd("render-majlis", "Majlis & hotel lounge — arches and mashrabiya gold", "مجلس وصالة فندقية — أقواس ومشربية ذهبية"),
    hd("render-dining", "Dining & kitchen — marble island at dusk", "طعام ومطبخ — جزيرة رخامية عند الغروب"),
    hd("render-bedroom", "Master suite — walnut, brass & morning light", "جناح رئيسي — جوز ونحاس وضوء الصباح")
  ];
  var CLASSIC_MEDIA = (function () {
    var L = window.AQIQ_LAGO || {};
    return [
      { type: "image", src: L.hero1440 || L.hero || "", name: "AQIQ interior render", nameAr: "تصميم داخلي من عقيق" },
      { type: "image", src: L.tailored || "", name: "Tailored AQIQ interior", nameAr: "تصميم عقيق حسب الطلب" },
      { type: "image", src: L.why1 || "", name: "AQIQ dining space", nameAr: "مساحة طعام من عقيق" }
    ].filter(function (m) { return !!m.src; });
  })();
  var DEFAULT_MEDIA = HD_MEDIA;

  /* ---- 20 curated layout styles: distinct structure + colour theme each ---- */
  var THEMES = [
    { name: "Royal Gold", accent: "#c9a45c", accent2: "#e8cf8f", bg: "#100e0b", text: "#f5ecda" },
    { name: "Midnight Onyx", accent: "#d7d9de", accent2: "#ffffff", bg: "#07080a", text: "#f2f3f5" },
    { name: "Emerald Majlis", accent: "#2fae8a", accent2: "#a7e8d2", bg: "#071410", text: "#eaf7f1" },
    { name: "Sapphire Night", accent: "#6ea8e0", accent2: "#c4def8", bg: "#060d18", text: "#eaf2fc" },
    { name: "Rose Quartz", accent: "#d99a8c", accent2: "#f6d3c8", bg: "#170d0b", text: "#fbf0ea" },
    { name: "Desert Sand", accent: "#d9b77c", accent2: "#f3e2ba", bg: "#171208", text: "#faf3df" },
    { name: "Burgundy Velvet", accent: "#c96a7d", accent2: "#f0bcc6", bg: "#160709", text: "#faeef0" },
    { name: "Pearl Ivory", accent: "#b08d57", accent2: "#8a6a3b", bg: "#f4ecdc", text: "#241c10", light: true },
    { name: "Bronze Copper", accent: "#c07a45", accent2: "#edb98a", bg: "#140b06", text: "#f8ecdf" },
    { name: "Charcoal Champagne", accent: "#e3cd00", accent2: "#fff3a6", bg: "#121212", text: "#f7f4e8" }
  ];
  /* align: center|left|right · frame: none|inset|arch|split|strip ·
     cards: glass|solid|outline|pill · details: row|row2|side|bar ·
     logo: xl|l|m · head: large|serif|compact */
  var STRUCTURES = [
    ["Cinematic Center", "center", "none", "glass", "row", "xl", "large"],
    ["Editorial Left", "left", "none", "glass", "row2", "l", "serif"],
    ["Editorial Right", "right", "none", "glass", "row2", "l", "serif"],
    ["Golden Frame", "center", "inset", "glass", "row", "l", "serif"],
    ["Arch Gallery", "center", "arch", "glass", "row", "m", "serif"],
    ["Split Showcase", "left", "split", "solid", "side", "l", "large"],
    ["Split Mirror", "right", "split", "solid", "side", "l", "large"],
    ["Top Banner Strip", "center", "strip", "glass", "row", "l", "serif"],
    ["Minimal Full-Bleed", "center", "none", "outline", "bar", "xl", "compact"],
    ["Pill Details", "center", "none", "pill", "row", "l", "serif"],
    ["Solid Slate Cards", "center", "inset", "solid", "row", "l", "large"],
    ["Outline Linework", "left", "inset", "outline", "row2", "m", "compact"],
    ["Side Column Left", "left", "none", "glass", "side", "xl", "serif"],
    ["Side Column Right", "right", "none", "glass", "side", "xl", "serif"],
    ["Bottom Information Bar", "center", "none", "glass", "bar", "l", "large"],
    ["Arch Editorial", "left", "arch", "outline", "row2", "l", "serif"],
    ["Arch Mirror", "right", "arch", "outline", "row2", "l", "serif"],
    ["Strip Editorial", "left", "strip", "solid", "row", "m", "compact"],
    ["Strip Mirror", "right", "strip", "solid", "row", "m", "compact"],
    ["Grand Logo Stage", "center", "inset", "pill", "bar", "xl", "large"],
    ["Compact Signature", "center", "none", "glass", "row2", "m", "compact"],
    ["Gallery Split Arch", "left", "split", "glass", "side", "m", "serif"],
    ["Gallery Split Mirror", "right", "split", "glass", "side", "m", "serif"],
    ["Framed Editorial", "left", "inset", "solid", "row2", "l", "large"],
    ["Framed Mirror", "right", "inset", "solid", "row2", "l", "large"],
    ["Pill Editorial", "left", "none", "pill", "side", "l", "serif"],
    ["Pill Mirror", "right", "none", "pill", "side", "l", "serif"],
    ["Bar Editorial", "left", "strip", "outline", "bar", "xl", "compact"],
    ["Bar Mirror", "right", "strip", "outline", "bar", "xl", "compact"]
  ].map(function (a) { return { name: a[0], align: a[1], frame: a[2], cards: a[3], details: a[4], logo: a[5], head: a[6] }; });
  /* [structureIndex, themeIndex] — 20 genuinely different designs */
  var LAYOUT_DEFS = [
    [0, 0], [1, 5], [2, 7], [3, 9], [4, 2], [5, 0], [6, 3], [7, 4], [8, 1], [9, 8],
    [10, 6], [11, 7], [12, 2], [13, 0], [14, 1], [15, 5], [17, 3], [19, 0], [20, 4], [21, 8]
  ];
  var LAYOUT_COUNT = LAYOUT_DEFS.length; // 20
  function layoutInfo(id) {
    id = Math.min(LAYOUT_COUNT, Math.max(1, Math.round(Number(id) || 1)));
    var def = LAYOUT_DEFS[id - 1], st = def[0], t = def[1];
    return { id: id, theme: THEMES[t], themeIndex: t, structure: STRUCTURES[st], structureIndex: st,
      name: STRUCTURES[st].name + " · " + THEMES[t].name };
  }
  function applyLayout(el, cfg) {
    var info = layoutInfo(cfg.layout), th = info.theme, st = info.structure;
    el.dataset.ilAlign = st.align; el.dataset.ilFrame = st.frame;
    el.dataset.ilCards = st.cards; el.dataset.ilDetails = st.details;
    el.dataset.ilLogo = st.logo; el.dataset.ilHead = st.head;
    el.dataset.ilTheme = info.themeIndex; el.dataset.ilLayout = info.id;
    el.classList.toggle("il-light", !!th.light);
    el.style.setProperty("--il-accent", th.accent);
    el.style.setProperty("--il-accent2", th.accent2);
    el.style.setProperty("--il-bg", th.bg);
    el.style.setProperty("--il-text", th.text);
    el.style.setProperty("--il-shade", String(Math.min(90, Math.max(15, Number(cfg.shade) || 55)) / 100));
    el.style.setProperty("--il-logo-scale", String(Math.min(130, Math.max(60, Number(cfg.logoScale) || 100)) / 100));
    return info;
  }
  var DEFAULTS = {
    enabled: true, showReviews: true, duration: 12, language: "both",
    headline: "Make room for living.", headlineAr: "اجعل للعيش مكاناً.",
    sub: "Luxury furniture and complete interior design — from the first sketch to the final cushion.",
    subAr: "أثاث فاخر وتصميم داخلي متكامل — من أول رسمة إلى آخر وسادة.",
    offerings: ["Interior Design — Indoor & Outdoor", "Bespoke Furniture Design", "Electrical & Mechanical Design", "Residential · Commercial · Hotels"],
    offeringsAr: ["التصميم الداخلي — داخلي وخارجي", "تصميم أثاث حسب الطلب", "التصميم الكهربائي والميكانيكي", "سكني · تجاري · فنادق"],
    caption: "Step inside AQIQ — our interiors, showroom and craft.",
    captionAr: "ادخل إلى عقيق — تصاميمنا ومعرضنا وحرفتنا.",
    reviewIds: [], media: [],
    layout: 1, animation: "cinematic", shade: 55, logoScale: 100,
    renderSet: "auto", showDetails: true, favLayouts: []
  };
  function load() {
    var cfg = JSON.parse(JSON.stringify(DEFAULTS));
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (raw && typeof raw === "object") Object.assign(cfg, raw);
    } catch (e) {}
    if (!Array.isArray(cfg.media)) cfg.media = [];
    if (!Array.isArray(cfg.reviewIds)) cfg.reviewIds = [];
    if (!Array.isArray(cfg.offerings) || !cfg.offerings.length) cfg.offerings = DEFAULTS.offerings.slice();
    if (!Array.isArray(cfg.offeringsAr)) cfg.offeringsAr = [];
    cfg.duration = Math.min(20, Math.max(6, Number(cfg.duration) || 10));
    if (["both", "auto", "en", "ar"].indexOf(cfg.language) < 0) cfg.language = "both";
    cfg.layout = layoutInfo(cfg.layout).id;
    if (["cinematic", "pan", "fade", "rise", "curtain", "still"].indexOf(cfg.animation) < 0) cfg.animation = "cinematic";
    if (["auto", "hd", "classic", "mixed", "custom"].indexOf(cfg.renderSet) < 0) cfg.renderSet = "auto";
    cfg.shade = Math.min(90, Math.max(15, Number(cfg.shade) || 55));
    cfg.logoScale = Math.min(130, Math.max(60, Number(cfg.logoScale) || 100));
    if (!Array.isArray(cfg.favLayouts)) cfg.favLayouts = [];
    return cfg;
  }
  function save(cfg) { localStorage.setItem(KEY, JSON.stringify(cfg)); }
  function reviews() {
    var list = DEFAULT_REVIEWS;
    try {
      var raw = JSON.parse(localStorage.getItem("aqiq-reviews-v1") || "null");
      if (Array.isArray(raw) && raw.length) list = raw.filter(function (r) { return r && r.id && r.name && r.text; });
    } catch (e) {}
    return list.filter(function (r) { return !r.status || r.status === "published"; });
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function isAr() { return document.documentElement.lang === "ar"; }
  function embeddedLogo() { return (window.__AQIQ_LOGO && window.__AQIQ_LOGO.dark) || ""; }
  function logoSrc() { return embeddedLogo(); } // only the exact updated AQIQ logo, embedded SVG: always loads, never an old stored logo or broken white bar
  function contact() {
    var c = { phone: "+966 51 143 5450", email: "info@aqiqdesigns.com", address: "Building No: 7348, Al Najah Street, Al Munisiyah Dist, 4380", city: "Riyadh, Saudi Arabia", hours: "Saturday – Thursday: 9:00 AM – 9:00 PM · Friday: 4:00 PM – 9:00 PM" };
    try { var raw = JSON.parse(localStorage.getItem("aqiq-contact-v1") || "null"); if (raw) Object.keys(c).forEach(function (k) { if (raw[k]) c[k] = raw[k]; }); } catch (e) {}
    return c;
  }

  /* ---------------- Opening intro (website) ---------------- */
  function runIntro(replay, opts) { opts = opts || {};
    if (document.getElementById("dashMediaPanel")) return; // dashboard page
    if (document.getElementById("aqiqIntro")) return; // already playing
    var params = new URLSearchParams(location.search);
    if (!replay && params.get("intro") === "0") { document.documentElement.classList.remove("aqiq-intro-pending"); return; }
    var force = replay || params.get("intro") === "1" || PREVIEW_ALWAYS;
    var hash = (location.hash || "").replace("#", "").toLowerCase();
    if (PREVIEW_ALWAYS) clearSeen();
    if (!force && hash && hash !== "home" && hash !== "top") return; // deep link to a tab: don't block
    var cfg = load();
    if (!cfg.enabled && !force) return;
    if (!force) { try { if (sessionStorage.getItem(SEEN)) return; } catch (e) {} }
    var returnY = replay ? (window.scrollY || window.pageYOffset || 0) : null;

    var ar = opts.lang ? opts.lang === "ar" : (cfg.language === "ar" ? true : cfg.language === "en" ? false : isAr());
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var total = (reduced ? Math.min(cfg.duration, 6) : cfg.duration) * 1000;
    var t1 = total * 0.42, t2 = total * 0.72; // full-page logo + details holds first, for a while
    var offerings = (ar && cfg.offeringsAr.length ? cfg.offeringsAr : cfg.offerings).slice(0, 6);
    var all = reviews();
    var picked = cfg.reviewIds.length ? all.filter(function (r) { return cfg.reviewIds.indexOf(r.id) > -1; }) : all;
    picked = picked.slice(0, 3);
    var media = cfg.renderSet === "hd" ? HD_MEDIA
      : cfg.renderSet === "classic" ? CLASSIC_MEDIA
      : cfg.renderSet === "mixed" ? HD_MEDIA.concat(CLASSIC_MEDIA)
      : cfg.media.length ? cfg.media : HD_MEDIA;

    var offerHtml = offerings.map(function (o, i) { return '<li style="--i:' + i + '">' + esc(o) + "</li>"; }).join("");
    var reviewHtml = "";
    if (cfg.showReviews && picked.length) {
      reviewHtml = '<div class="intro-reviews">' + picked.map(function (r, i) {
        var stars = r.rating > 0 ? '<div class="intro-stars" aria-label="' + r.rating + ' / 5">' + "★★★★★".slice(0, r.rating) + "</div>" : "";
        return '<figure class="intro-review" style="--i:' + i + '">' + stars + "<blockquote>“" + esc(ar && r.textAr ? r.textAr : r.text) + '”</blockquote><figcaption>' + esc(r.name) + "</figcaption></figure>";
      }).join("") + "</div>";
    }
    var mediaHtml = media.map(function (m, i) {
      var cls = i === 0 ? ' class="on"' : "";
      return m.type === "video"
        ? '<video data-intro-media' + cls + ' muted loop playsinline preload="auto" src="' + esc(m.src) + '" aria-label="' + esc(m.name || "AQIQ showroom video") + '"></video>'
        : '<img data-intro-media' + cls + ' src="' + esc(m.src) + '"' + (m.srcset ? ' srcset="' + esc(m.srcset) + '" sizes="100vw"' : "") + ' alt="' + esc((ar && m.nameAr) || m.name || "AQIQ interior") + '" loading="eager" decoding="async"' + (i === 0 ? ' fetchpriority="high"' : "") + ">";
    }).join("");
    var L = ar
      ? { skip: "تخطي", enter: "دخول الموقع", kicker: "ماذا نقدم", offer: "كل ما يحتاجه مكانك", dots: ["الشعار", "خدماتنا", "داخل عقيق"] }
      : { skip: "Skip", enter: "Enter Website", kicker: "What we offer", offer: "Everything your space needs", dots: ["Logo", "Offerings", "Inside AQIQ"] };
    var ct = contact();
    var detailCards = ar ? [
      { t: "المعرض", b: ct.city + " — " + ct.address, s: "السبت – الخميس: 9 صباحاً – 9 مساءً · الجمعة: 4 – 9 مساءً", ltr: true },
      { t: "خدماتنا", b: "تصميم داخلي وخارجي · أثاث حسب الطلب", s: "تصميم كهربائي وميكانيكي متكامل" },
      { t: "نصمم لـ", b: "المنازل والفلل · المكاتب والتجاري", s: "الفنادق وقطاع الضيافة" },
      { t: "تواصل معنا", b: ct.phone, s: ct.email, ltr: true }
    ] : [
      { t: "The Showroom", b: ct.city + " — " + ct.address, s: ct.hours, ltr: true },
      { t: "Our Services", b: "Interior design, indoor & outdoor · Bespoke furniture design", s: "Electrical & mechanical design" },
      { t: "We Design For", b: "Homes & villas · Offices & commercial spaces", s: "Hotels & hospitality" },
      { t: "Get in Touch", b: ct.phone, s: ct.email, ltr: true }
    ];
    var detailHtml = detailCards.map(function (d, i) {
      return '<div class="intro-detail" style="--i:' + i + '"><h3>' + esc(d.t) + "</h3><p" + (d.ltr ? ' dir="ltr"' : "") + ">" + esc(d.b) + "</p><span" + (d.ltr ? ' dir="ltr"' : "") + ">" + esc(d.s) + "</span></div>";
    }).join("");

    var el = document.createElement("div");
    el.className = "aqiq-intro"; el.id = "aqiqIntro";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", ar ? "مقدمة عقيق للأثاث والتصاميم" : "AQIQ Furniture & Designs introduction");
    var bgImgs = media.filter(function (m) { return m.type === "image"; });
    if (!bgImgs.length) bgImgs = HD_MEDIA;
    var bgHtml = bgImgs.map(function (m, i) {
      return '<img data-intro-bg' + (i === 0 ? ' class="on"' : "") + ' src="' + esc(m.src) + '"' +
        (m.srcset ? ' srcset="' + esc(m.srcset) + '" sizes="100vw"' : "") + ' alt="" decoding="async"' +
        (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ">";
    }).join("");
    el.innerHTML =
      '<div class="intro-frame" aria-hidden="true"></div>' +
      (cfg.language === "both" ? '<button type="button" class="intro-lang" id="introLang" aria-label="' + (ar ? "Switch intro to English" : "تبديل المقدمة إلى العربية") + '">' +
        '<span' + (ar ? "" : ' class="on"') + '>EN</span><i>|</i><span' + (ar ? ' class="on"' : "") + '>عربي</span></button>' : "") +
      '<button type="button" class="intro-skip" id="introSkip">' + L.skip + " ✕</button>" +
      '<div class="intro-persistent-logo" aria-hidden="true"><img src="' + logoSrc() + '" alt=""></div>' +
      '<section class="intro-scene intro-scene-logo on" data-scene="0">' +
        '<div class="intro-bg" aria-hidden="true">' + bgHtml + '<div class="intro-bg-shade"></div><div class="intro-shine"></div></div>' +
        '<div class="intro-logo-wrap"><img class="intro-logo" src="' + logoSrc() + '" alt="AQIQ Furniture & Designs">' +
        '<img class="intro-logo-reflect" src="' + logoSrc() + '" alt="" aria-hidden="true"><div class="intro-goldline"></div></div>' +
        '<h1 class="intro-headline">' + esc(ar && cfg.headlineAr ? cfg.headlineAr : cfg.headline) + "</h1>" +
        '<p class="intro-sub">' + esc(ar && cfg.subAr ? cfg.subAr : cfg.sub) + "</p>" +
        '<div class="intro-details"' + (cfg.showDetails === false ? ' hidden' : "") + '>' + detailHtml + "</div></section>" +
      '<section class="intro-scene intro-scene-offer" data-scene="1" hidden>' +
        '<div class="intro-bg intro-bg-soft" aria-hidden="true">' + bgHtml + '<div class="intro-bg-shade"></div></div>' +
        '<p class="intro-kicker">' + L.kicker + '</p>' +
        '<h2 class="intro-offer-title">' + L.offer + '</h2><ul class="intro-offerings">' + offerHtml + "</ul>" + reviewHtml + "</section>" +
      '<section class="intro-scene intro-scene-media" data-scene="2" hidden><div class="intro-media">' + mediaHtml + '<div class="intro-media-shade"></div></div>' +
        '<div class="intro-caption"><img src="' + logoSrc() + '" alt=""><h2>' + esc(ar && cfg.captionAr ? cfg.captionAr : cfg.caption) + "</h2>" +
        '<p class="intro-render-name" id="introRenderName"></p>' +
        '<button type="button" class="intro-enter" id="introEnter">' + L.enter + " →</button></div>" +
        '<div class="intro-counter" id="introCounter" aria-hidden="true"></div></section>' +
      '<nav class="intro-dots" aria-label="Intro">' + L.dots.map(function (d, i) {
        return '<button type="button" class="intro-dot' + (i === 0 ? " on" : "") + '" data-goto="' + i + '"><i></i><span>' + d + "</span></button>";
      }).join("") + '</nav><div class="intro-progress"><span id="introBar"></span></div>';

    el.classList.add("il-anim-" + cfg.animation); el.dataset.scene = "0";
    applyLayout(el, cfg);
    document.body.appendChild(el);
    document.documentElement.classList.remove("aqiq-intro-pending");
    document.body.classList.add("aqiq-intro-lock");
    // If the dashboard logo has a solid dark background, key it out so the
    // exact logo sits seamlessly on the glossy intro (no visible box).
    (function keyOutLogoBg() {
      var imgs = el.querySelectorAll(".intro-logo,.intro-logo-reflect,.intro-caption img");
      if (!imgs.length) return;
      var probe = new Image();
      probe.onload = function () {
        try {
          var w = Math.min(probe.naturalWidth, 1600), h = Math.round(probe.naturalHeight * w / probe.naturalWidth);
          if (!w || !h) return;
          var c = document.createElement("canvas"); c.width = w; c.height = h;
          var ctx = c.getContext("2d"); ctx.drawImage(probe, 0, 0, w, h);
          var d = ctx.getImageData(0, 0, w, h), px = d.data;
          var dark = 0, totalPx = w * h;
          for (var j = 0; j < px.length; j += 16) { // sample every 4th pixel
            if (px[j + 3] > 200 && Math.max(px[j], px[j + 1], px[j + 2]) < 110) dark++;
          }
          // Solid dark background (not just dark strokes on light): key it out.
          if (dark / (totalPx / 4) < 0.3) return;
          for (var i = 0; i < px.length; i += 4) {
            var m = Math.max(px[i], px[i + 1], px[i + 2]);
            px[i + 3] = Math.max(0, Math.min(255, Math.round((m - 54) * 255 / 158)));
          }
          ctx.putImageData(d, 0, 0);
          var url = c.toDataURL("image/png");
          imgs.forEach(function (im) { im.src = url; });
        } catch (e) {}
      };
      probe.src = logoSrc();
    })();
    var scenes = el.querySelectorAll(".intro-scene"), dots = el.querySelectorAll(".intro-dot");
    var bgEls = el.querySelectorAll("[data-intro-bg]"), bgIdx = 0, bgTimer = 0;
    if (bgEls.length > 2 && !reduced) {
      bgTimer = setInterval(function () {
        bgIdx = (bgIdx + 1) % (bgEls.length / 2);
        bgEls.forEach(function (b, j) { b.classList.toggle("on", j % (bgEls.length / 2) === bgIdx); });
      }, Math.max(2600, total / 4));
    }
    function setCaption(i) {
      var m = media[i] || {}, nm = el.querySelector("#introRenderName"), ct2 = el.querySelector("#introCounter");
      if (nm) nm.textContent = (ar && m.nameAr) || m.name || "";
      if (ct2) ct2.textContent = ("0" + (i + 1)).slice(-2) + " / " + ("0" + media.length).slice(-2);
    }
    setCaption(0);
    var bar = el.querySelector("#introBar"), mediaEls = el.querySelectorAll("[data-intro-media]");
    var timers = [], start = Date.now(), raf = 0, done = false, scene = 0, mediaTimer = 0;

    function showScene(n) {
      scene = n; el.dataset.scene = String(n);
      if (bgEls.length) { bgIdx = n % (bgEls.length / 2); bgEls.forEach(function (b, j) { b.classList.toggle("on", j % (bgEls.length / 2) === bgIdx); }); }
      scenes.forEach(function (s, i) {
        if (i === n) { s.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add("on"); }); }); }
        else if (!s.hidden) { // crossfade: outgoing stays fully visible under the incoming scene, never a black gap
          s.classList.remove("on"); s.classList.add("under");
          setTimeout(function () { if (scene !== i) { s.hidden = true; s.classList.remove("under"); } }, 980);
        }
      });
      dots.forEach(function (d, i) { d.classList.toggle("on", i === n); });
      if (n === 2) startMedia();
    }
    function startMedia() {
      if (!mediaEls.length || mediaTimer) { if (mediaEls[0] && mediaEls[0].tagName === 'VIDEO') { var p0 = mediaEls[0].play(); if (p0 && p0.catch) p0.catch(function () {}); } return; }
      var idx = 0;
      function activate(i) {
        setCaption(i);
        mediaEls.forEach(function (m, j) {
          m.classList.toggle("on", j === i);
          if (m.tagName === "VIDEO") { if (j === i) { var p = m.play(); if (p && p.catch) p.catch(function () {}); } else m.pause(); }
        });
      }
      activate(0);
      if (mediaEls.length > 1) {
        var step = Math.max(1400, (total - t2) / mediaEls.length);
        mediaTimer = setInterval(function () { idx = (idx + 1) % mediaEls.length; activate(idx); }, step);
      }
    }
    function finish() {
      if (done) return; done = true;
      timers.forEach(clearTimeout); clearInterval(mediaTimer); clearInterval(bgTimer); cancelAnimationFrame(raf);
      if (PREVIEW_ALWAYS) clearSeen(); // never mark seen during preview: next load shows it again
      else { try { sessionStorage.setItem(SEEN, "1"); } catch (e) {} }
      el.classList.add("intro-leaving");
      document.body.classList.remove("aqiq-intro-lock");
      setTimeout(function () { el.remove(); }, reduced ? 60 : 720);
      if (returnY !== null) { window.scrollTo(0, returnY); return; }
      var target = (hash && hash !== "home" && hash !== "top") ? document.getElementById(hash) : null;
      var hero = target || document.querySelector(".lago-hero, #home, main");
      if (hero) hero.scrollIntoView({ block: "start" });
    }
    function tick() {
      var p = Math.min(1, (Date.now() - start) / total);
      if (bar) bar.style.width = (p * 100) + "%";
      if (p < 1 && !done) raf = requestAnimationFrame(tick);
    }
    timers.push(setTimeout(function () { showScene(1); }, t1));
    timers.push(setTimeout(function () { showScene(2); }, t2));
    timers.push(setTimeout(finish, total));
    timers.push(setTimeout(finish, total + 4000)); // failsafe: never trap the visitor
    raf = requestAnimationFrame(tick);
    var langBtn = el.querySelector("#introLang"); if (langBtn) langBtn.addEventListener("click", function () {
      var next = ar ? "en" : "ar";
      document.documentElement.lang = next;
      document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
      try { localStorage.setItem("aqiq-lang", next); } catch (e) {}
      done = true; timers.forEach(clearTimeout); clearInterval(mediaTimer); clearInterval(bgTimer); cancelAnimationFrame(raf);
      el.remove(); document.body.classList.remove("aqiq-intro-lock");
      runIntro(true, { lang: next });
    });
    el.querySelector("#introSkip").addEventListener("click", finish);
    el.querySelector("#introEnter").addEventListener("click", finish);
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        var n = Number(d.dataset.goto);
        if (n <= scene) { showScene(n); return; }
        showScene(n);
        if (n === 2) { timers.push(setTimeout(finish, Math.max(2600, total - t2))); }
      });
    });
    document.addEventListener("keydown", function onKey(e) {
      if (e.key === "Escape") { finish(); document.removeEventListener("keydown", onKey); }
    });
  }

  /* ---------------- Dashboard editor ---------------- */
  function initAdmin() {
    var root = document.getElementById("introAdmin");
    if (!root) return;
    var $ = function (id) { return document.getElementById(id); };
    var cfg = load();
    function fill() {
      $("introEnabled").checked = !!cfg.enabled;
      $("introShowReviews").checked = !!cfg.showReviews;
      if ($("introShowDetails")) $("introShowDetails").checked = cfg.showDetails !== false;
      if ($("introLanguage")) $("introLanguage").value = cfg.language || "both";
      if ($("introRenderSet")) $("introRenderSet").value = cfg.renderSet;
      if ($("introAnimation")) $("introAnimation").value = cfg.animation;
      if ($("introShade")) { $("introShade").value = cfg.shade; $("introShadeOut").textContent = cfg.shade + "%"; }
      if ($("introLogoScale")) { $("introLogoScale").value = cfg.logoScale; $("introLogoScaleOut").textContent = cfg.logoScale + "%"; }
      $("introDuration").value = cfg.duration;
      $("introHeadline").value = cfg.headline || ""; $("introHeadlineAr").value = cfg.headlineAr || "";
      $("introSub").value = cfg.sub || ""; $("introSubAr").value = cfg.subAr || "";
      $("introOfferings").value = (cfg.offerings || []).join("\n");
      $("introOfferingsAr").value = (cfg.offeringsAr || []).join("\n");
      $("introCaption").value = cfg.caption || ""; $("introCaptionAr").value = cfg.captionAr || "";
      renderMedia(); renderReviewPicks(); renderLayoutLibrary();
    }
    function renderMedia() {
      var box = $("introMediaList");
      if (!cfg.media.length) { box.innerHTML = '<p class="dash-sec-sub">Using the new clear HD renders (living, majlis, dining, master suite). Upload photos or a showroom video to replace them, or choose a render set above.</p>'; return; }
      box.innerHTML = cfg.media.map(function (m, i) {
        var thumb = m.type === "video" ? '<video muted playsinline preload="metadata" src="' + esc(m.src) + '"></video>' : '<img src="' + esc(m.src) + '" alt="">';
        return '<div class="intro-media-item">' + thumb + "<div><span>" + esc((m.name || m.type).slice(0, 22)) + '</span><button type="button" class="link-btn" data-intro-del="' + i + '">Delete</button></div></div>';
      }).join("");
      box.querySelectorAll("[data-intro-del]").forEach(function (b) {
        b.addEventListener("click", function () { cfg.media.splice(Number(b.dataset.introDel), 1); persist("Media removed."); renderMedia(); });
      });
    }
    function renderReviewPicks() {
      var box = $("introReviewPicks"), all = reviews();
      box.innerHTML = all.map(function (r) {
        var checked = !cfg.reviewIds.length || cfg.reviewIds.indexOf(r.id) > -1;
        return '<label><input type="checkbox" data-intro-review="' + esc(r.id) + '"' + (checked ? " checked" : "") + "><span><strong>" + esc(r.name) + "</strong> — " + esc(r.text.slice(0, 110)) + "</span></label>";
      }).join("") || '<p class="dash-sec-sub">No published reviews yet — add them in Dashboard → Reviews.</p>';
    }
    function collect() {
      cfg.enabled = $("introEnabled").checked;
      cfg.showReviews = $("introShowReviews").checked;
      if ($("introShowDetails")) cfg.showDetails = $("introShowDetails").checked;
      cfg.language = $("introLanguage") ? $("introLanguage").value : "both";
      if ($("introRenderSet")) cfg.renderSet = $("introRenderSet").value;
      if ($("introAnimation")) cfg.animation = $("introAnimation").value;
      if ($("introShade")) cfg.shade = Number($("introShade").value) || 55;
      if ($("introLogoScale")) cfg.logoScale = Number($("introLogoScale").value) || 100;
      cfg.duration = Math.min(20, Math.max(6, Number($("introDuration").value) || 10));
      cfg.headline = $("introHeadline").value.trim(); cfg.headlineAr = $("introHeadlineAr").value.trim();
      cfg.sub = $("introSub").value.trim(); cfg.subAr = $("introSubAr").value.trim();
      cfg.offerings = $("introOfferings").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 6);
      cfg.offeringsAr = $("introOfferingsAr").value.split("\n").map(function (s) { return s.trim(); }).filter(Boolean).slice(0, 6);
      cfg.caption = $("introCaption").value.trim(); cfg.captionAr = $("introCaptionAr").value.trim();
      var picked = Array.prototype.slice.call(root.querySelectorAll("[data-intro-review]:checked")).map(function (c) { return c.dataset.introReview; });
      cfg.reviewIds = picked.slice(0, 3);
      return picked.length;
    }
    function status(msg, err) { var s = $("introAdminStatus"); s.textContent = msg; s.style.color = err ? "#c0392b" : ""; }
    function persist(msg) {
      try { save(cfg); status(msg || "Opening intro saved. It shows once per visitor session; use Preview intro to watch it now."); return true; }
      catch (e) { status("Storage full — use smaller photos/video, then save again.", true); return false; }
    }
    $("introSaveBtn").addEventListener("click", function () {
      var n = collect();
      if (persist(n > 3 ? "Saved — the first 3 ticked reviews show in the intro." : undefined)) renderReviewPicks();
    });
    $("introPreviewBtn").addEventListener("click", function () {
      collect(); if (persist("Saved. Opening preview…")) window.open("index.html?intro=1", "_blank");
    });
    $("introResetBtn").addEventListener("click", function () {
      cfg = JSON.parse(JSON.stringify(DEFAULTS));
      try { localStorage.removeItem(KEY); } catch (e) {}
      fill(); status("Opening intro restored to the original logo, offerings, reviews and renders.");
    });
    $("introMediaResetBtn").addEventListener("click", function () { cfg.media = []; persist("New clear HD renders restored."); renderMedia(); });
    $("introMediaFile").addEventListener("change", function (ev) {
      var files = Array.prototype.slice.call(ev.target.files || []);
      ev.target.value = "";
      if (!files.length) return;
      status("Uploading " + files.length + " file(s)…");
      var pending = files.length;
      files.forEach(function (file) {
        var isVideo = /^video\//.test(file.type);
        if (isVideo && file.size > 12 * 1024 * 1024) { status("Video too large for browser storage (max 12 MB): " + file.name, true); if (--pending === 0) renderMedia(); return; }
        var reader = new FileReader();
        reader.onload = function () {
          var doneOne = function (src) {
            cfg.media.push({ type: isVideo ? "video" : "image", src: src, name: file.name });
            if (--pending === 0) { persist("Intro media updated — preview it to see the showroom scene."); renderMedia(); }
          };
          if (isVideo) { doneOne(reader.result); return; }
          var img = new Image();
          img.onload = function () {
            var scale = Math.min(1, 1600 / Math.max(img.width, img.height));
            if (scale >= 1 && file.size < 900 * 1024) { doneOne(reader.result); return; }
            var c = document.createElement("canvas");
            c.width = Math.round(img.width * scale); c.height = Math.round(img.height * scale);
            c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
            doneOne(c.toDataURL("image/jpeg", 0.82));
          };
          img.onerror = function () { status("Could not read " + file.name, true); if (--pending === 0) renderMedia(); };
          img.src = reader.result;
        };
        reader.onerror = function () { status("Could not read " + file.name, true); if (--pending === 0) renderMedia(); };
        reader.readAsDataURL(file);
      });
    });

    /* ---- 20-layout library: search, favourite, preview, persist ---- */
    function layoutCard(info) {
      var th = info.theme, st = info.structure;
      var fav = cfg.favLayouts.indexOf(info.id) > -1;
      return '<div class="il-card' + (cfg.layout === info.id ? " selected" : "") + '" role="option" tabindex="0" aria-selected="' + (cfg.layout === info.id) + '" data-il-pick="' + info.id + '" title="Layout ' + info.id + " — " + esc(info.name) + '">' +
        '<div class="il-mock" data-il-align="' + st.align + '" data-il-frame="' + st.frame + '" data-il-cards="' + st.cards + '" data-il-details="' + st.details + '" style="--il-accent:' + th.accent + ";--il-accent2:" + th.accent2 + ";--il-bg:" + th.bg + ";--il-text:" + th.text + '">' +
          '<span class="il-mock-bg"></span><span class="il-mock-logo"></span><span class="il-mock-line"></span>' +
          '<span class="il-mock-cards"><i></i><i></i><i></i><i></i></span></div>' +
        '<div class="il-card-meta"><strong>' + info.id + "</strong><span>" + esc(st.name) + "<br>" + esc(th.name) + "</span>" +
        '<button type="button" class="il-fav' + (fav ? " on" : "") + '" data-il-fav="' + info.id + '" aria-label="Favourite layout ' + info.id + '">' + (fav ? "♥" : "♡") + "</button></div></div>";
    }
    function renderLayoutPreview() {
      var box = $("introLayoutPreview"); if (!box) return;
      var info = layoutInfo(cfg.layout);
      box.innerHTML =
        '<div class="il-preview-stage aqiq-intro" id="ilPreviewStage">' +
          '<div class="intro-bg" aria-hidden="true"><img class="on" src="' + ((window.__AQIQ_INTRO_HD || {}).living1280 || "assets/intro/render-living-1280.webp") + '" alt=""><div class="intro-bg-shade"></div></div>' +
          '<div class="intro-frame" aria-hidden="true"></div>' +
          '<div class="il-preview-content">' +
            '<img class="il-preview-logo" src="' + logoSrc() + '" alt="AQIQ Furniture & Designs">' +
            '<div class="intro-goldline"></div>' +
            '<p class="il-preview-head">' + esc(cfg.headline || "Make room for living.") + "</p>" +
            (cfg.showDetails === false ? "" :
            '<div class="intro-details il-preview-details">' +
              ["The Showroom", "Our Services", "We Design For", "Get in Touch"].map(function (t) {
                return '<div class="intro-detail"><h3>' + t + "</h3></div>";
              }).join("") + "</div>") +
          "</div></div>" +
        '<p class="il-preview-name"><strong>Layout ' + info.id + " / " + LAYOUT_COUNT + "</strong> — " + esc(info.name) +
        "<br><span>" + esc(info.structure.align) + " · " + esc(info.structure.frame) + " frame · " + esc(info.structure.cards) +
        " cards · " + esc(info.structure.details) + " details · " + esc(cfg.animation) + " animation</span></p>";
      var stage = $("ilPreviewStage");
      stage.classList.add("il-anim-" + cfg.animation);
      applyLayout(stage, cfg);
    }
    function renderLayoutLibrary() {
      var grid = $("introLayoutGrid"); if (!grid) return;
      var q = ($("introLayoutSearch").value || "").trim().toLowerCase();
      var favsOnly = $("introLayoutFavs").checked;
      var html = "", shown = 0;
      for (var id = 1; id <= LAYOUT_COUNT; id++) {
        var info = layoutInfo(id);
        if (favsOnly && cfg.favLayouts.indexOf(id) < 0) continue;
        if (q && (String(id) + " " + info.name + " " + info.structure.align + " " + info.structure.frame + " " + info.structure.cards).toLowerCase().indexOf(q) < 0) continue;
        html += layoutCard(info); shown++;
      }
      grid.innerHTML = html || '<p class="dash-sec-sub">No layouts match — clear the search or filters.</p>';
      $("introLayoutShowing").textContent = "Showing " + shown + " of " + LAYOUT_COUNT + " layout styles · selected: Layout " + cfg.layout + " — " + layoutInfo(cfg.layout).name;
      renderLayoutPreview();
    }
    function pickLayout(id) {
      cfg.layout = layoutInfo(id).id;
      collect();
      if (persist("Layout " + cfg.layout + " selected and saved — " + layoutInfo(cfg.layout).name + ". Preview the intro to see it full-screen."))
        renderLayoutLibrary();
    }
    (function initLibrary() {
      var grid = $("introLayoutGrid"); if (!grid) return;
      $("introLayoutCount").textContent = LAYOUT_COUNT;
      ["introLayoutSearch", "introLayoutFavs"].forEach(function (id) {
        $(id).addEventListener("input", renderLayoutLibrary);
        $(id).addEventListener("change", renderLayoutLibrary);
      });
      grid.addEventListener("click", function (ev) {
        var fav = ev.target.closest("[data-il-fav]");
        if (fav) {
          var fid = Number(fav.dataset.ilFav), at = cfg.favLayouts.indexOf(fid);
          if (at > -1) cfg.favLayouts.splice(at, 1); else cfg.favLayouts.push(fid);
          persist(at > -1 ? "Removed from favourites." : "Layout " + fid + " added to favourites ♥");
          renderLayoutLibrary(); return;
        }
        var card = ev.target.closest("[data-il-pick]");
        if (card) pickLayout(Number(card.dataset.ilPick));
      });
      grid.addEventListener("keydown", function (ev) {
        var card = ev.target.closest && ev.target.closest("[data-il-pick]");
        if (card && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); pickLayout(Number(card.dataset.ilPick)); }
      });
      $("introLayoutRandom").addEventListener("click", function () {
        pickLayout(1 + Math.floor(Math.random() * LAYOUT_COUNT));
      });
      ["introRenderSet", "introAnimation", "introShowDetails"].forEach(function (id) {
        if ($(id)) $(id).addEventListener("change", function () { collect(); persist("Intro customization saved."); renderLayoutPreview(); });
      });
      [["introShade", "introShadeOut"], ["introLogoScale", "introLogoScaleOut"]].forEach(function (pair) {
        if (!$(pair[0])) return;
        $(pair[0]).addEventListener("input", function () {
          $(pair[1]).textContent = $(pair[0]).value + "%"; collect(); renderLayoutPreview();
        });
        $(pair[0]).addEventListener("change", function () { collect(); persist("Intro customization saved."); });
      });
    })();
    document.querySelectorAll("[data-intro-jump]").forEach(function (b) {
      b.addEventListener("click", function () {
        setTimeout(function () { root.scrollIntoView({ behavior: "smooth", block: "start" }); }, 350);
      });
    });
    fill();
  }

  /* Visible replay control so the intro can be re-watched any time (preview approval). */
  function ensureReplay() {
    if (document.getElementById("dashMediaPanel")) return; // dashboard page
    if (document.getElementById("introReplay")) return;
    var b = document.createElement("button");
    b.type = "button"; b.id = "introReplay"; b.className = "intro-replay";
    function label() {
      var ar = isAr();
      b.innerHTML = '<span aria-hidden="true">\u25B6</span> ' + (ar ? "\u0625\u0639\u0627\u062f\u0629 \u0627\u0644\u0645\u0642\u062f\u0645\u0629" : "Replay Intro");
      b.setAttribute("aria-label", ar ? "\u0625\u0639\u0627\u062f\u0629 \u0645\u0642\u062f\u0645\u0629 \u0639\u0642\u064a\u0642" : "Replay the AQIQ opening intro");
    }
    label();
    b.addEventListener("click", function () { clearSeen(); try { runIntro(true); } catch (e) {} });
    document.body.appendChild(b);
    try { new MutationObserver(label).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch (e) {}
  }

  function boot() {
    if (PREVIEW_ALWAYS) clearSeen();
    try { ensureReplay(); } catch (e) {}
    try { runIntro(false); } catch (e) { document.documentElement.classList.remove("aqiq-intro-pending"); }
    try { initAdmin(); } catch (e) {}
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
