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
  function defaultMedia() {
    var L = window.AQIQ_LAGO || {};
    return [
      { type: "image", src: L.hero1440 || L.hero || "", name: "AQIQ interior render" }
    ].filter(function (m) { return !!m.src; });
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
    reviewIds: [], media: []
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
  function runIntro(replay, opts) {
    opts = opts || {};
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
    var returnY = replay ? (opts.returnY != null ? opts.returnY : (window.scrollY || window.pageYOffset || 0)) : null;

    var ar = opts.lang ? opts.lang === "ar" : (cfg.language === "ar" ? true : cfg.language === "en" ? false : isAr());
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var total = (reduced ? Math.min(cfg.duration, 6) : cfg.duration) * 1000;
    var t1 = total * 0.42, t2 = total * 0.72; // full-page logo + details holds first, for a while
    var offerings = (ar && cfg.offeringsAr.length ? cfg.offeringsAr : cfg.offerings).slice(0, 6);
    var all = reviews();
    var picked = cfg.reviewIds.length ? all.filter(function (r) { return cfg.reviewIds.indexOf(r.id) > -1; }) : all;
    picked = picked.slice(0, 3);
    var media = (cfg.media.length ? cfg.media : defaultMedia()).filter(function (m) { return m && m.src; });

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
        : '<img data-intro-media' + cls + ' src="' + esc(m.src) + '" alt="' + esc(m.name || "AQIQ interior") + '" loading="eager" decoding="async"' + (i === 0 ? ' fetchpriority="high"' : "") + ">";
    }).join("");
    var L = ar
      ? { skip: "تخطي", enter: "دخول الموقع", kicker: "ماذا نقدم", offer: "كل ما يحتاجه مكانك", dots: ["الشعار", "خدماتنا", "داخل عقيق"] }
      : { skip: "Skip", enter: "Enter Website", kicker: "What we offer", offer: "Everything your space needs", dots: ["Logo", "Offerings", "Inside AQIQ"] };
    var ct = contact();
    var detailCards = ar ? [
      { t: "المعرض", b: ct.city + " — " + ct.address, s: "السبت – الخميس: 9 صباحاً – 9 مساءً · الجمعة: 4 – 9 مساءً", ltr: true },
      { t: "خدماتنا", b: offerings.slice(0, 2).join(" · "), s: offerings[2] || "" },
      { t: "نصمم لـ", b: offerings[3] || "المنازل والفلل · المكاتب والتجاري", s: "الفنادق وقطاع الضيافة" },
      { t: "تواصل معنا", b: ct.phone, s: ct.email, ltr: true }
    ] : [
      { t: "The Showroom", b: ct.city + " — " + ct.address, s: ct.hours, ltr: true },
      { t: "Our Services", b: offerings.slice(0, 2).join(" · "), s: offerings[2] || "" },
      { t: "We Design For", b: offerings[3] || "Homes & villas · Offices & commercial spaces", s: "Hotels & hospitality" },
      { t: "Get in Touch", b: ct.phone, s: ct.email, ltr: true }
    ];
    var detailHtml = detailCards.map(function (d, i) {
      return '<div class="intro-detail" style="--i:' + i + '"><h3>' + esc(d.t) + "</h3><p" + (d.ltr ? ' dir="ltr"' : "") + ">" + esc(d.b) + "</p><span" + (d.ltr ? ' dir="ltr"' : "") + ">" + esc(d.s) + "</span></div>";
    }).join("");

    var el = document.createElement("div");
    el.className = "aqiq-intro"; el.id = "aqiqIntro";
    el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true");
    el.lang = ar ? "ar" : "en"; el.dir = ar ? "rtl" : "ltr";
    el.setAttribute("aria-label", ar ? "مقدمة عقيق للأثاث والتصاميم" : "AQIQ Furniture & Designs introduction");
    el.innerHTML =
      '<button type="button" class="intro-skip" id="introSkip">' + L.skip + " ✕</button>" +
      (cfg.language === "both" ? '<div class="intro-lang" role="group" aria-label="Intro language / لغة المقدمة"><button type="button" data-intro-lang="en" class="' + (!ar ? "on" : "") + '" aria-pressed="' + (!ar) + '">EN</button><button type="button" data-intro-lang="ar" class="' + (ar ? "on" : "") + '" aria-pressed="' + ar + '">عربي</button></div>' : "") +
      '<section class="intro-scene intro-scene-logo on" data-scene="0">' +
        '<div class="intro-bg" aria-hidden="true"><img src="' + esc((media[0] && media[0].type === "image" ? media[0].src : ((window.AQIQ_LAGO||{}).hero1440 || (window.AQIQ_LAGO||{}).hero || ""))) + '" alt=""><div class="intro-bg-shade"></div><div class="intro-shine"></div></div>' +
        '<div class="intro-logo-wrap"><img class="intro-logo" src="' + logoSrc() + '" alt="AQIQ Furniture & Designs">' +
        '<img class="intro-logo-reflect" src="' + logoSrc() + '" alt="" aria-hidden="true"><div class="intro-goldline"></div></div>' +
        '<h1 class="intro-headline">' + esc(ar && cfg.headlineAr ? cfg.headlineAr : cfg.headline) + "</h1>" +
        '<p class="intro-sub">' + esc(ar && cfg.subAr ? cfg.subAr : cfg.sub) + "</p>" +
        '<div class="intro-details">' + detailHtml + "</div></section>" +
      '<section class="intro-scene" data-scene="1" hidden><div class="intro-bg intro-bg-soft" aria-hidden="true"><img src="' + esc((media[1] && media[1].type === "image" ? media[1].src : (media[0] && media[0].src) || "")) + '" alt=""><div class="intro-bg-shade"></div></div><img class="intro-mini-logo" src="' + logoSrc() + '" alt=""><p class="intro-kicker">' + L.kicker + '</p>' +
        '<h2 class="intro-offer-title">' + L.offer + '</h2><ul class="intro-offerings">' + offerHtml + "</ul>" + reviewHtml + "</section>" +
      '<section class="intro-scene intro-scene-media" data-scene="2" hidden><div class="intro-media">' + mediaHtml + '<div class="intro-media-shade"></div></div>' +
        '<div class="intro-caption"><img src="' + logoSrc() + '" alt=""><h2>' + esc(ar && cfg.captionAr ? cfg.captionAr : cfg.caption) + "</h2>" +
        '<button type="button" class="intro-enter" id="introEnter">' + L.enter + " →</button></div></section>" +
      '<nav class="intro-dots" aria-label="Intro">' + L.dots.map(function (d, i) {
        return '<button type="button" class="intro-dot' + (i === 0 ? " on" : "") + '" data-goto="' + i + '"><i></i><span>' + d + "</span></button>";
      }).join("") + '</nav><div class="intro-progress"><span id="introBar"></span></div>';

    document.body.appendChild(el);
    document.documentElement.classList.remove("aqiq-intro-pending");
    document.body.classList.add("aqiq-intro-lock");
    // If the dashboard logo has a solid dark background, key it out so the
    // exact logo sits seamlessly on the glossy intro (no visible box).
    (function keyOutLogoBg() {
      var imgs = el.querySelectorAll(".intro-logo,.intro-logo-reflect,.intro-caption img");
      imgs.forEach(function (im) { im.addEventListener("error", function () { if (im.src !== embeddedLogo()) im.src = embeddedLogo(); }); });
      if (!imgs.length || logoSrc() === embeddedLogo()) return; // embedded exact logo needs no keying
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
    var bar = el.querySelector("#introBar"), mediaEls = el.querySelectorAll("[data-intro-media]");
    var timers = [], sceneTimers = [], elapsed0 = Math.min(total - 500, Math.max(0, opts.elapsed || 0)), start = Date.now() - elapsed0, raf = 0, done = false, scene = 0, mediaTimer = 0;

    function showScene(n) {
      scene = n;
      scenes.forEach(function (s, i) {
        if (i === n) { s.hidden = false; requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add("on"); }); }); }
        else if (!s.hidden) { // crossfade: outgoing stays fully visible under the incoming scene, never a black gap
          s.classList.remove("on"); s.classList.add("under");
          setTimeout(function () { if (scene !== i) { s.hidden = true; s.classList.remove("under"); } }, 560);
        }
      });
      dots.forEach(function (d, i) { d.classList.toggle("on", i === n); });
      if (n === 2) startMedia();
    }
    function startMedia() {
      if (!mediaEls.length || mediaTimer) { if (mediaEls[0] && mediaEls[0].tagName === 'VIDEO') { var p0 = mediaEls[0].play(); if (p0 && p0.catch) p0.catch(function () {}); } return; }
      var idx = 0;
      function activate(i) {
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
      timers.forEach(clearTimeout); sceneTimers.forEach(clearTimeout); clearInterval(mediaTimer); cancelAnimationFrame(raf);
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
    if (opts.scene) showScene(opts.scene);
    if (elapsed0 < t1) sceneTimers.push(setTimeout(function () { showScene(1); }, t1 - elapsed0));
    if (elapsed0 < t2) sceneTimers.push(setTimeout(function () { showScene(2); }, t2 - elapsed0));
    timers.push(setTimeout(finish, total - elapsed0));
    timers.push(setTimeout(finish, total - elapsed0 + 4000)); // failsafe: never trap the visitor
    raf = requestAnimationFrame(tick);
    el.querySelectorAll("[data-intro-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        var lang = b.dataset.introLang;
        if ((lang === "ar") === ar) return;
        var at = Date.now() - start, sc = scene;
        done = true; timers.forEach(clearTimeout); sceneTimers.forEach(clearTimeout); clearInterval(mediaTimer); cancelAnimationFrame(raf); el.remove();
        try { if (typeof window.applyLang === "function") window.applyLang(lang, true); else { document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"; localStorage.setItem("aqiq-lang", lang); } } catch (e) {}
        runIntro(true, { lang: lang, scene: sc, elapsed: at, returnY: returnY });
      });
    });
    el.querySelector("#introSkip").addEventListener("click", finish);
    el.querySelector("#introEnter").addEventListener("click", finish);
    dots.forEach(function (d) {
      d.addEventListener("click", function () {
        var n = Number(d.dataset.goto);
        sceneTimers.forEach(clearTimeout); sceneTimers = [];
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
      $("introDuration").value = cfg.duration;
      if ($("introLanguage")) $("introLanguage").value = cfg.language || "both";
      $("introHeadline").value = cfg.headline || ""; $("introHeadlineAr").value = cfg.headlineAr || "";
      $("introSub").value = cfg.sub || ""; $("introSubAr").value = cfg.subAr || "";
      $("introOfferings").value = (cfg.offerings || []).join("\n");
      $("introOfferingsAr").value = (cfg.offeringsAr || []).join("\n");
      $("introCaption").value = cfg.caption || ""; $("introCaptionAr").value = cfg.captionAr || "";
      renderMedia(); renderReviewPicks();
    }
    function renderMedia() {
      var box = $("introMediaList");
      if (!cfg.media.length) { box.innerHTML = '<p class="dash-sec-sub">Using the default AQIQ renders. Upload photos or a showroom video to replace them.</p>'; return; }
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
      cfg.duration = Math.min(20, Math.max(6, Number($("introDuration").value) || 10));
      cfg.language = $("introLanguage") ? $("introLanguage").value : "both";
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
      try { save(cfg); status(msg || "Opening intro saved. It shows once per visitor session, with a Replay Intro button."); return true; }
      catch (e) { status("Storage full — use smaller photos/video, then save again.", true); return false; }
    }
    $("introSaveBtn").addEventListener("click", async function () {
      var n = collect();
      // English-only entry: auto-fill empty Arabic fields (same translator as the rest of the dashboard)
      if (typeof window.translateEnAr === "function") {
        var pairs = [["headline", "headlineAr"], ["sub", "subAr"], ["caption", "captionAr"]];
        var need = pairs.filter(function (pr) { return cfg[pr[0]] && !cfg[pr[1]]; });
        var offerNeed = cfg.offerings.length && cfg.offeringsAr.length < cfg.offerings.length;
        if (need.length || offerNeed) {
          status("Translating to Arabic…");
          for (var i = 0; i < need.length; i++) { try { cfg[need[i][1]] = await window.translateEnAr(cfg[need[i][0]]); } catch (e) {} }
          if (offerNeed) { cfg.offeringsAr = []; for (var j = 0; j < cfg.offerings.length; j++) { try { cfg.offeringsAr.push(await window.translateEnAr(cfg.offerings[j])); } catch (e) { cfg.offeringsAr.push(cfg.offerings[j]); } } }
          fill();
        }
      }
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
    $("introMediaResetBtn").addEventListener("click", function () { cfg.media = []; persist("Default AQIQ renders restored."); renderMedia(); });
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
