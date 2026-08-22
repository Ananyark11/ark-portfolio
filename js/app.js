/* ============================================================
   Ananya Raj Khatiwada / portfolio v2 - "The Canvas"
   Everything here exists to make the page feel like a design file
   somebody else is also inside of.
   ============================================================ */
(function () {
  "use strict";

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };

  /* ============================ DATA ============================ */
  var PROJECTS = [
    { slug: "tournaop", name: "TournaOP", cv: "cv-tournaop", glyph: "controller",
      tags: ["Mobile app + admin", "Gaming & Esports", "Product Designer & PM"],
      desc: "A competitive gaming platform for Free Fire, PUBG and Mobile Legends: match rooms, wallets, screenshot verification and a top-up store." },
    { slug: "supchar", name: "Supchar", cv: "cv-supchar", glyph: "health",
      tags: ["Multi-surface", "Digital Healthcare", "Product Designer"],
      desc: "A connected healthcare ecosystem for Nepal: patient app, doctor app and web, pharmacy panel and super admin, plus a prescription bidding marketplace." },
    { slug: "quickzy", name: "Quickzy", cv: "cv-quickzy", glyph: "panel",
      tags: ["Desktop SaaS", "Business Software", "UI/UX Designer & PM"],
      desc: "A business management platform: inventory, sales, purchasing, accounts, projects and an online store in one desktop web application." },
    { slug: "zedfo", name: "Zedfo", cv: "cv-zedfo", glyph: "cart",
      tags: ["Three mobile apps", "On-demand Delivery", "Product Designer & PM"],
      desc: "All-in-one ordering for food, groceries, products and medicine, with a vendor app and a rider app behind it. Launched with 5,000+ downloads." },
    { slug: "astro", name: "Astro App", cv: "cv-astro", glyph: "star",
      tags: ["Mobile App", "Astrology / Lifestyle", "UI/UX Designer & PM"],
      desc: "A trusted, all-in-one astrology platform: verified experts, live sessions, and guided remedies, ancient guidance in a modern orbit." }
  ];

  var COVERS = {
    "cv-tournaop": "linear-gradient(135deg,#1A1038 0%,#004AAD 52%,#E11D48 100%)",
    "cv-supchar": "linear-gradient(135deg,#131A46 0%,#0E7490 46%,#2CB7DF 100%)",
    "cv-quickzy": "linear-gradient(135deg,#101C3A 0%,#0575E6 56%,#7FB9F5 100%)",
    "cv-zedfo": "linear-gradient(135deg,#2A0F0C 0%,#CB0000 52%,#F56900 100%)",
    "cv-astro": "linear-gradient(135deg,#160F33 0%,#3A2A86 50%,#A259FF 100%)"
  };

  var GLYPHS = {
    controller: '<path d="M7 12h4M9 10v4M15.5 11.5h.01M18 13.5h.01" stroke="#fff" stroke-width="2" stroke-linecap="round"/><rect x="3" y="7" width="18" height="10" rx="5" stroke="#fff" stroke-width="1.6"/>',
    health: '<path d="M12 20s-7-4.3-7-9.2A4 4 0 0 1 12 8a4 4 0 0 1 7 2.8C19 15.7 12 20 12 20z" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 11v4M10 13h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>',
    panel: '<rect x="3" y="5" width="18" height="14" rx="2.4" stroke="#fff" stroke-width="1.6"/><path d="M3 9.5h18M9 9.5V19" stroke="#fff" stroke-width="1.6"/>',
    cart: '<path d="M3 5h2.2l2.3 9.5h9.2L19 8H7" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="18.5" r="1.5" stroke="#fff" stroke-width="1.6"/><circle cx="16.5" cy="18.5" r="1.5" stroke="#fff" stroke-width="1.6"/>',
    star: '<path d="M12 3.5l2.4 5.3 5.6.6-4.2 3.9 1.2 5.7L12 16.2 6.9 19l1.2-5.7L4 9.4l5.6-.6L12 3.5z" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/>'
  };

  var SKILLS = [
    { n: "01", t: "UX Design", d: "Flows, IA, interaction design and usability testing that make products obvious to use.", w: "w3" },
    { n: "02", t: "Product Design", d: "End-to-end UI for web and mobile, from first wireframe to a screen a developer can build.", w: "w3" },
    { n: "03", t: "Product Management", d: "Strategy, discovery, roadmaps and prioritization through to delivery.", w: "w2" },
    { n: "04", t: "AI Fluent Design", d: "Building AI into the design and research workflow so teams ship faster.", w: "w2" },
    { n: "05", t: "Research", d: "Interviews, competitive analysis and journey mapping that ground every decision.", w: "w2" },
    { n: "06", t: "Strategy & Leadership", d: "Aligning business goals, stakeholders and a small design team toward one outcome.", w: "w3" },
    { n: "07", t: "Design Systems", d: "Tokens, components and the rules that hold them, so a product still looks like itself on its fiftieth screen.", w: "w3" }
  ];

  var SEEDED_PINS = [
    { sel: "#hero .portrait", dx: -30, dy: 130, who: "Client", c: "var(--f-blue)",
      text: "This is the version we signed off. Ship it.", t: "2 days ago" },
    { sel: "#work .deck-head", dx: 250, dy: 40, who: "Ananya", c: "var(--f-purple)",
      text: "Keep scrolling here, the five cases shuffle through the stack.", t: "1 day ago" },
    { sel: "#skills .h2", dx: 320, dy: 4, who: "Dev", c: "var(--f-orange)",
      text: "Bento is gapless at every breakpoint, checked it down to 360.", t: "4 hours ago" }
  ];

  /* ============================ BUILD: BENTO ============================ */
  var bento = $("#bento");
  if (bento) {
    bento.innerHTML = SKILLS.map(function (s, i) {
      return '<article class="bx sel rv ' + s.w + ' d' + (i % 4) + '" data-sel data-cursor>' +
        '<span class="glow"></span>' +
        '<svg class="cdot2" viewBox="0 0 24 24" fill="var(--f-purple)"><path d="M12 2l3.2 3.2L12 8.4 8.8 5.2 12 2zM5.2 8.8L8.4 12l-3.2 3.2L2 12l3.2-3.2zM18.8 8.8L22 12l-3.2 3.2L15.6 12l3.2-3.2zM12 15.6l3.2 3.2L12 22l-3.2-3.2 3.2-3.2z"/></svg>' +
        '<div class="num">' + s.n + '</div><h3>' + s.t + '</h3><p>' + s.d + '</p></article>';
    }).join("");
    /* pointer-tracked glow, one listener per card, transform-free so it stays cheap */
    $$(".bx", bento).forEach(function (bx) {
      bx.addEventListener("mousemove", function (e) {
        var r = bx.getBoundingClientRect();
        bx.style.setProperty("--bx", (e.clientX - r.left) + "px");
        bx.style.setProperty("--by", (e.clientY - r.top) + "px");
      });
    });
  }

  /* ============================ BUILD: DECK ============================ */
  var stage = $("#deckStage");
  var TOTAL = (PROJECTS.length < 10 ? "0" : "") + PROJECTS.length;
  if (stage) {
    stage.innerHTML = PROJECTS.map(function (p, i) {
      var num = (i + 1 < 10 ? "0" : "") + (i + 1);
      return '<a class="panel" href="projects/' + p.slug + '.html" data-cursor style="background:' + COVERS[p.cv] + '">' +
        '<span class="p-idx">' + num + ' / ' + TOTAL + '</span>' +
        '<svg class="p-glyph" viewBox="0 0 24 24" fill="none">' + (GLYPHS[p.glyph] || "") + '</svg>' +
        '<span class="p-wm">' + p.name + '</span>' +
        '<div class="p-info">' +
          '<div class="p-tags">' + p.tags.map(function (t) { return "<span>" + t + "</span>"; }).join("") + '</div>' +
          '<div class="p-name">' + p.name + '</div>' +
          '<p class="p-desc">' + p.desc + '</p>' +
          '<span class="p-open">Open case study<span class="ic"><svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg></span></span>' +
        '</div></a>';
    }).join("");
  }

  /* ============================ SELECTION BOXES ============================
     Every card gets Figma selection chrome on hover: four handles and a live
     dimension badge read off the real element, not a hardcoded string. */
  $$("[data-sel]").forEach(function (el) {
    var box = document.createElement("div");
    box.className = "selbox";
    box.innerHTML = '<i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i><span class="dim"></span>';
    el.appendChild(box);
    var dim = $(".dim", box);
    el.addEventListener("mouseenter", function () {
      var r = el.getBoundingClientRect();
      dim.textContent = Math.round(r.width) + " × " + Math.round(r.height);
    });
  });

  /* ============================ LAYERS PANEL ============================ */
  var frames = $$("[data-layer]");
  var lpList = $("#lpList");
  if (lpList) {
    lpList.innerHTML = frames.map(function (f, i) {
      var kids = f.querySelectorAll(".bx, .panel, .tl, .stat, .clink").length;
      return '<button class="lp-i' + (i === 0 ? " on" : "") + '" data-go="#' + f.id + '">' +
        '<svg viewBox="0 0 24 24"><path d="M4 8h16M4 16h16M8 4v16M16 4v16"/></svg>' +
        f.dataset.layer + (kids ? '<span class="cnt">' + kids + '</span>' : '') + '</button>';
    }).join("");
  }

  var layers = $("#layers"), lpTab = $("#lpTab");
  /* the panel is fixed, so the canvas is inset by its width rather than
     letting it cover the headline. Below 1400 the panel is hidden by CSS,
     so the inset has to go back to zero or the page looks lopsided. */
  function syncPad() {
    var open = innerWidth > 1400 && !layers.classList.contains("hide");
    document.documentElement.style.setProperty("--lpad", open ? "236px" : "0px");
  }
  $("#lpClose").addEventListener("click", function () {
    layers.classList.add("hide"); lpTab.classList.add("show"); syncPad();
  });
  lpTab.addEventListener("click", function () {
    layers.classList.remove("hide"); lpTab.classList.remove("show"); syncPad();
  });
  syncPad();
  /* only now is animating the inset safe */
  /* rAF is throttled in a hidden tab, so a timer backs it up: without this the
     panel-collapse animation would simply never switch on for that visitor */
  requestAnimationFrame(function () { document.documentElement.classList.add("padready"); });
  setTimeout(function () { document.documentElement.classList.add("padready"); }, 300);

  /* ============================ LENIS + SMOOTH SCROLL ============================ */
  var lenis = null;
  if (window.Lenis && !reduced) {
    lenis = new window.Lenis({ duration: 1.05, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
    lenis.on("scroll", function () { if (window.ScrollTrigger) window.ScrollTrigger.update(); onScroll(); });
    if (window.gsap) {
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    }
    /* exposed so the smooth-scroll position can be driven from outside the
       rAF loop, which is throttled whenever the tab or pane is not visible */
    window.__lenis = lenis;
  } else {
    addEventListener("scroll", onScroll, { passive: true });
  }
  function goTo(target) {
    var el = typeof target === "string" ? $(target) : target;
    if (!el) return;
    if (lenis) lenis.scrollTo(el, { offset: -70, duration: 1.15 });
    else el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  }
  document.addEventListener("click", function (e) {
    var go = e.target.closest("[data-go]");
    if (go) { e.preventDefault(); goTo(go.dataset.go); return; }
    var a = e.target.closest('a[href^="#"]');
    if (a && a.getAttribute("href").length > 1) { e.preventDefault(); goTo(a.getAttribute("href")); }
  });

  /* ============================ CURSOR + RULERS + SPOTLIGHT ============================ */
  var mycur = $('#mycur'), rmx = $('#rmx'), rmy = $('#rmy');
  var mx = innerWidth / 2, my = innerHeight / 2;

  if (fine) {
    /* hide the native pointer from JS rather than CSS: if this script never
       runs, the visitor still has a working cursor */
    document.body.classList.add('curhide');

    addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      /* no easing on the arrow itself, a cursor that trails feels broken */
      mycur.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
      rmx.style.left = mx + 'px';
      rmy.style.top = my + 'px';
      document.documentElement.style.setProperty('--mx', mx + 'px');
      document.documentElement.style.setProperty('--my', my + 'px');
    }, { passive: true });

    document.addEventListener('mouseover', function (e) {
      mycur.classList.toggle('hot', !!e.target.closest('[data-cursor], a, button'));
      /* a text field earns the native caret back */
      document.body.classList.toggle('nativecur', !!e.target.closest('input, textarea'));
    });

    /* leaving the window should take the cursor with it */
    document.addEventListener('mouseleave', function () { mycur.style.opacity = '0'; });
    document.addEventListener('mouseenter', function () { mycur.style.opacity = ''; });
  }

  /* magnetic buttons: pull toward the pointer, spring back on leave */
  if (fine && window.gsap) {
    $$("[data-magnetic]").forEach(function (el) {
      var xTo = window.gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
      var yTo = window.gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * 0.32);
        yTo((e.clientY - (r.top + r.height / 2)) * 0.42);
      });
      el.addEventListener("mouseleave", function () { xTo(0); yTo(0); });
    });
  }

  /* ============================ MULTIPLAYER CURSORS ============================
     Three collaborators drifting the canvas. Purely decorative, so they get
     spring-ish easing rather than instant motion, and they are the first
     thing dropped when motion is turned off. */
  var MATES = [
    { n: "Ananya", c: "#A259FF" },
    { n: "Client", c: "#1ABCFE" },
    { n: "Dev", c: "#FF7262" }
  ];
  var mates = [];
  if (fine && !reduced) {
    MATES.forEach(function (m, i) {
      var el = document.createElement("div");
      el.className = "mp";
      el.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5.5 2.5l13 7.2-5.9 1.6-2.6 5.6-4.5-14.4z" fill="' + m.c + '" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></svg>' +
        '<span style="background:' + m.c + '">' + m.n + '</span>';
      document.body.appendChild(el);
      mates.push({
        el: el,
        x: Math.random() * innerWidth, y: Math.random() * innerHeight,
        tx: Math.random() * innerWidth, ty: Math.random() * innerHeight,
        sp: 0.012 + i * 0.005, wait: 0
      });
    });
    (function mateLoop() {
      for (var i = 0; i < mates.length; i++) {
        var m = mates[i];
        if (m.wait > 0) { m.wait--; }
        else if (Math.abs(m.x - m.tx) < 26 && Math.abs(m.y - m.ty) < 26) {
          m.tx = 90 + Math.random() * (innerWidth - 260);
          m.ty = 120 + Math.random() * (innerHeight - 260);
          m.wait = 40 + Math.random() * 130;
        }
        m.x = lerp(m.x, m.tx, m.sp);
        m.y = lerp(m.y, m.ty, m.sp);
        m.el.style.transform = "translate3d(" + m.x + "px," + m.y + "px,0)";
      }
      requestAnimationFrame(mateLoop);
    })();
  }

  /* ============================ TOOLBAR ============================ */
  var commenting = false;
  function setTool(name, btn) {
    if (name === "move" || name === "comment") {
      $$('.tool[data-tool="move"],.tool[data-tool="comment"]').forEach(function (b) { b.classList.remove("on"); });
      btn.classList.add("on");
      commenting = (name === "comment");
      document.body.classList.toggle("commenting", commenting);
    }
    if (name === "grid") {
      document.body.classList.toggle("nogrid");
      btn.classList.toggle("on", !document.body.classList.contains("nogrid"));
    }
    if (name === "motion") {
      document.body.classList.toggle("stillness");
      btn.classList.toggle("on", !document.body.classList.contains("stillness"));
    }
  }
  $$(".tool").forEach(function (btn) {
    btn.addEventListener("click", function () { setTool(btn.dataset.tool, btn); });
  });
  addEventListener("keydown", function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(input|textarea)$/i.test(e.target.tagName)) return;
    var map = { v: "move", c: "comment", g: "grid", m: "motion" };
    var t = map[e.key.toLowerCase()];
    if (t) { var b = $('.tool[data-tool="' + t + '"]'); if (b) setTool(t, b); }
    if (e.key === "Escape" && commenting) { var mv = $('.tool[data-tool="move"]'); setTool("move", mv); }
  });

  /* ============================ COMMENT PINS ============================ */
  var pinsEl = $("#pins");
  var pinN = 0;
  function sizePins() { pinsEl.style.height = document.documentElement.scrollHeight + "px"; }
  function addPin(px, py, who, colour, text, when) {
    pinN++;
    var p = document.createElement("div");
    p.className = "pin";
    p.style.left = px + "px";
    p.style.top = py + "px";
    p.innerHTML = '<div class="bub" style="background:' + colour + '">' + pinN + '</div>' +
      '<div class="card"><div class="who"><i style="background:' + colour + '"></i>' + who + '</div>' +
      '<p>' + text + '</p><div class="t">' + when + '</div></div>';
    pinsEl.appendChild(p);
    return p;
  }
  pinsEl.style.pointerEvents = "none";
  document.addEventListener("click", function (e) {
    if (!commenting) return;
    if (e.target.closest(".toolbar, .appbar, .layers, .zoom, .pin")) return;
    e.preventDefault();
    addPin(e.pageX, e.pageY, "You", "var(--cta)", "Your note. Press Escape to go back to the move tool.", "just now");
    sizePins();
  });

  /* ============================ REVEALS ============================ */
  if (reduced || !("IntersectionObserver" in window)) {
    $$(".rv").forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    $$(".rv").forEach(function (el) { io.observe(el); });
  }

  /* ============================ COUNT UPS ============================ */
  function runCount(el) {
    if (el.dataset.ran) return;
    el.dataset.ran = "1";
    var to = +el.dataset.to;
    if (reduced) { el.textContent = to; return; }
    var t0 = performance.now(), dur = 1100;
    (function step(now) {
      var p = Math.min(1, (now - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  }
  $$(".ct").forEach(function (el) {
    var ob = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      ob.disconnect(); runCount(el);
    }, { threshold: 0.5 });
    ob.observe(el);
  });

  /* ============================ GSAP: SCRUB, TIMELINE, DECK ============================ */
  if (window.gsap && window.ScrollTrigger) {
    var gsap = window.gsap, ST = window.ScrollTrigger;
    gsap.registerPlugin(ST);

    /* words in the about lead resolve from faint to solid as you scroll past */
    var scrubLine = $("#scrubLine");
    if (scrubLine && !reduced) {
      var words = scrubLine.textContent.trim().split(/\s+/);
      scrubLine.innerHTML = words.map(function (w) { return '<span class="w">' + w + "</span>"; }).join(" ");
      var ws = $$(".w", scrubLine);
      ST.create({
        trigger: scrubLine, start: "top 82%", end: "bottom 52%", scrub: 0.6,
        onUpdate: function (self) {
          var lit = self.progress * ws.length;
          ws.forEach(function (w, i) { w.style.opacity = i < lit ? 1 : 0.16; });
        }
      });
    }

    /* the timeline rail draws itself down the page */
    var tline = $("#timeline");
    if (tline && !reduced) {
      ST.create({
        trigger: tline, start: "top 72%", end: "bottom 78%", scrub: 0.5,
        onUpdate: function (self) { tline.style.setProperty("--tlp", (self.progress * 100) + "%"); }
      });
    }

    /* pinned deck: shrink the current card to the top right, slide the next in.
       Built lazily rather than once at parse time: the window can start below
       the breakpoint (a narrow preview pane does exactly this) and widen later,
       and a one-shot return would leave the deck flat forever. */
    var deckBuilt = false;
    function initDeck() {
      if (deckBuilt || !stage) return;
      var panels = gsap.utils.toArray(stage.querySelectorAll(".panel"));
      var N = panels.length; if (!N) return;
      if (innerWidth <= 980) return;
      deckBuilt = true;
      stage.classList.add("deck-on");
      var S = 0.3, m = 14;
      function sw() { return stage.clientWidth; } function sh() { return stage.clientHeight; }
      function pw() { return panels[0].offsetWidth; } function ph() { return panels[0].offsetHeight; }
      function parkX(i) { return (sw() / 2) - m - (pw() * S) / 2 - i * 12; }
      function parkY(i) { return -(sh() / 2) + m + (ph() * S) / 2 + i * 14; }
      panels.forEach(function (p, i) {
        p.style.zIndex = i + 1;
        if (i === 0) gsap.set(p, { x: 0, y: 0, scale: 1, autoAlpha: 1, rotate: 0 });
        else gsap.set(p, { x: 0, y: sh() * 0.5, scale: 0.92, autoAlpha: 0, rotate: 0 });
      });
      var dc = $("#deckCount");
      var dtl = gsap.timeline({ scrollTrigger: {
        trigger: ".deck-pin", start: "top top",
        end: function () { return "+=" + ((N - 1) * Math.round(innerHeight * 0.85)); },
        pin: ".deck-pin", scrub: 0.7, invalidateOnRefresh: true, anticipatePin: 1,
        onUpdate: function (self) {
          if (!dc) return;
          var idx = Math.min(N - 1, Math.round(self.progress * (N - 1)));
          dc.textContent = ((idx + 1 < 10 ? "0" : "") + (idx + 1)) + " / " + TOTAL;
        }
      }});
      for (var i = 0; i < N - 1; i++) {
        (function (i) {
          dtl.to(panels[i], { x: function () { return parkX(i); }, y: function () { return parkY(i); }, scale: S, rotate: 2 + i * 0.3, ease: "power2.inOut", duration: 1 }, i)
             .to(panels[i + 1], { x: 0, y: 0, scale: 1, autoAlpha: 1, rotate: 0, ease: "power2.inOut", duration: 1 }, i);
        })(i);
      }
    }
    initDeck();
    var dkT;
    addEventListener("resize", function () { clearTimeout(dkT); dkT = setTimeout(initDeck, 220); }, { passive: true });
  }

  /* ============================ SCROLL STATE ============================ */
  var prog = $("#prog"), nav = $("#nav"), abLinks = $$(".nav-links a[href^='#']"), lpItems = $$(".lp-i");
  /* IntersectionObserver only delivers on a rendered frame. A backgrounded
     tab, a hidden pane or an aggressive mobile browser can starve it, and the
     failure mode is the worst one available: content stuck at opacity 0
     forever. This sweep runs off the scroll event as a floor under the
     observer, and empties itself as elements resolve so it stays cheap. */
  var pendingRv = $$(".rv"), pendingCt = $$(".ct");
  function sweep() {
    var h = innerHeight * 0.94;
    if (pendingRv.length) {
      pendingRv = pendingRv.filter(function (el) {
        if (el.classList.contains("in")) return false;
        if (el.getBoundingClientRect().top < h) { el.classList.add("in"); return false; }
        return true;
      });
    }
    if (pendingCt.length) {
      pendingCt = pendingCt.filter(function (el) {
        if (el.dataset.ran) return false;
        if (el.getBoundingClientRect().top < h) { runCount(el); return false; }
        return true;
      });
    }
  }

  function onScroll() {
    sweep();
    var y = scrollY || document.documentElement.scrollTop;
    var h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    nav.classList.toggle("stuck", y > 12);

    /* dot grid drifts a little slower than the page, so the canvas has depth */
    var dots = $("#dots");
    if (dots) dots.style.backgroundPosition = "0 " + (-y * 0.12) + "px";

    var active = 0;
    frames.forEach(function (f, i) {
      if (f.getBoundingClientRect().top <= 160) active = i;
    });
    frames.forEach(function (f, i) { f.classList.toggle("active", i === active); });
    lpItems.forEach(function (b, i) { b.classList.toggle("on", i === active); });
    var id = "#" + frames[active].id;
    abLinks.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === id); });
  }
  addEventListener("scroll", onScroll, { passive: true });

  /* ============================ VIEWPORT CHIP ============================ */
  var vp = $("#vpSize"), dimHero = $("#dimHero");
  function sizeChip() {
    if (vp) vp.textContent = innerWidth + " × " + innerHeight;
    if (dimHero) dimHero.textContent = innerWidth + " × " + innerHeight;
  }
  addEventListener("resize", function () {
    sizeChip(); sizePins(); syncPad();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }, { passive: true });
  sizeChip();

  /* ============================ CONTACT FORM ============================ */
  var form = $("#contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = $("#cf-name").value.trim(), em = $("#cf-email").value.trim(), ms = $("#cf-msg").value.trim();
      var subject = encodeURIComponent("Project enquiry from " + (n || "your site"));
      var body = encodeURIComponent(ms + "\n\n" + n + "\n" + em);
      $("#formNote").textContent = "Opening your email app...";
      location.href = "mailto:Ananyark.khatiwada@gmail.com?subject=" + subject + "&body=" + body;
    });
  }

  /* ============================ LOADER + FIRST PAINT ============================ */
  var loader = $("#loader"), lbar = $("#lbar"), lnum = $("#lnum");
  var pct = 0;
  var tick = setInterval(function () {
    pct = Math.min(100, pct + 6 + Math.random() * 14);
    lbar.style.width = pct + "%";
    lnum.textContent = Math.round(pct) + "%";
    if (pct >= 100) {
      clearInterval(tick);
      setTimeout(function () {
        loader.classList.add("done");
        document.querySelector(".hero").classList.add("lit");
        if (window.gsap && !reduced) {
          window.gsap.from(".hero h1 .hw", { yPercent: 108, duration: 1.05, ease: "power4.out", stagger: 0.075 });
        }
        seedPins();
        onScroll();
      }, 180);
    }
  }, 90);

  function seedPins() {
    sizePins();
    SEEDED_PINS.forEach(function (p) {
      var anchor = $(p.sel);
      if (!anchor) return;
      var r = anchor.getBoundingClientRect();
      addPin(r.left + scrollX + p.dx, r.top + scrollY + p.dy, p.who, p.c, p.text, p.t);
    });
    pinsEl.style.pointerEvents = "none";
    $$(".pin").forEach(function (p) { p.style.pointerEvents = "auto"; });
  }

  addEventListener("load", function () {
    sizePins();
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  });
  onScroll();
})();
