/* Bolster AI: section behaviour that mirrors bolsterlegal.ai
   - Hero headline cycles through its three lines
   - "Bolster Intelligence" steps light up one after another
   - Top Features: pinned tabs follow the chapter in view; Overview / Key Features jump within it
   - Confidentiality card: "View as" role switch
   Motion pieces only run when html.motion is set (not for reduced motion). */
(function () {
  "use strict";

  var root = document.documentElement;
  var motionOn = function () { return root.classList.contains("motion"); };

  /* Ring value comes from the content file (CSP blocks inline style attributes; CSSOM is fine) */
  document.querySelectorAll("[data-ring]").forEach(function (el) {
    el.style.setProperty("--p", el.getAttribute("data-ring"));
  });
  /* Records-request progress bar: share of records received */
  document.querySelectorAll("[data-rfr-fill]").forEach(function (el) {
    el.style.setProperty("--fill", el.getAttribute("data-rfr-fill") / 100);
  });

  /* ---------- Big opening line: words rise in one after another ---------- */
  document.querySelectorAll("[data-word-rise]").forEach(function (el) {
    el.querySelectorAll(".sw").forEach(function (w, i) { w.style.setProperty("--n", String(i)); });
    // two frames so the hidden start state paints before the transition runs
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { el.classList.add("is-in"); });
    });
  });

  /* ---------- Hero background: paper-plane emails ----------
     Paper planes (like emails being sent) glide across on gentle waves with
     dashed trails. Runs only while the hero is on screen; visitors who prefer
     reduced motion get a single still frame. */
  (function heroPlanes() {
    var hero = document.querySelector(".hero");
    var canvas = document.querySelector("[data-hero-planes]");
    if (!hero || !canvas || !canvas.getContext) return;
    var ctx = canvas.getContext("2d");
    var RED = "202, 20, 46";
    // lane (share of hero height), speed, wave height, start offset
    var LANES = [
      { y: 0.14, s: 0.055, amp: 14, o: 0.00 },
      { y: 0.34, s: 0.045, amp: 18, o: 0.55 },
      { y: 0.56, s: 0.060, amp: 12, o: 0.25 },
      { y: 0.74, s: 0.050, amp: 20, o: 0.80 },
      { y: 0.90, s: 0.040, amp: 16, o: 0.40 }
    ];
    var w = 0, h = 0, planes = LANES, running = false, visible = true, t0 = 0, keepOut = [];

    // Areas with text or the card: planes fade out there so they never cross words.
    function collectKeepOut() {
      var hr = hero.getBoundingClientRect(), pad = 18;
      keepOut = Array.prototype.map.call(
        hero.querySelectorAll(".sw, .hero-copy > *, .hero-more > *, .intel"),
        function (el) {
          var r = el.getBoundingClientRect();
          return { l: r.left - hr.left - pad, t: r.top - hr.top - pad, r: r.right - hr.left + pad, b: r.bottom - hr.top + pad };
        }).filter(function (r) { return r.r > r.l && r.b > r.t; });
    }
    function fadeAt(x, y) {
      var near = 1;
      keepOut.forEach(function (r) {
        var dx = Math.max(r.l - x, 0, x - r.r), dy = Math.max(r.t - y, 0, y - r.b);
        var d = Math.sqrt(dx * dx + dy * dy);
        near = Math.min(near, d === 0 ? 0 : Math.min(1, d / 50));
      });
      return near;
    }

    function size() {
      var r = hero.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * d); canvas.height = Math.round(h * d);
      ctx.setTransform(d, 0, 0, d, 0, 0);
      planes = w < 640 ? LANES.filter(function (_, i) { return i % 2 === 0; }) : LANES; // fewer on phones
      collectKeepOut();
    }

    function pathY(p, q, i) { return h * p.y + Math.sin(q * Math.PI * 2 + i) * p.amp; }
    function pathX(q) { return -40 + q * (w + 80); }

    function drawPlane(x, y, ang) {
      ctx.save();
      ctx.translate(x, y); ctx.rotate(ang); ctx.scale(1.3, 1.3);
      ctx.globalAlpha *= 0.9;
      ctx.fillStyle = "#fff";
      ctx.strokeStyle = "rgba(" + RED + ", 0.65)";
      ctx.lineWidth = 1.4; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-14, -10); ctx.lineTo(-7, 0); ctx.lineTo(-14, 10); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(-7, 0); ctx.stroke();
      ctx.restore();
    }

    function draw(time) {
      ctx.clearRect(0, 0, w, h);
      planes.forEach(function (p, i) {
        var q = (time * p.s + p.o) % 1;
        // dashed trail behind the plane, drawn in short pieces that fade near text
        ctx.setLineDash([4, 7]); ctx.lineWidth = 1.4;
        var tail = Math.min(q, 0.2), prevX = null, prevY = null;
        for (var k = 0; k <= 30; k++) {
          var qq = q - tail + (k / 30) * tail;
          var xx = pathX(qq), yy = pathY(p, qq, i);
          if (prevX !== null) {
            var a = 0.22 * fadeAt(xx, yy);
            if (a > 0.01) {
              ctx.strokeStyle = "rgba(" + RED + ", " + a.toFixed(3) + ")";
              ctx.beginPath(); ctx.moveTo(prevX, prevY); ctx.lineTo(xx, yy); ctx.stroke();
            }
          }
          prevX = xx; prevY = yy;
        }
        ctx.setLineDash([]);
        var px = pathX(q), py = pathY(p, q, i), f = fadeAt(px, py);
        if (f > 0.02) {
          var slope = Math.cos(q * Math.PI * 2 + i) * p.amp * Math.PI * 2 / (w + 80);
          ctx.save(); ctx.globalAlpha = f; drawPlane(px, py, Math.atan(slope)); ctx.restore();
        }
      });
    }

    function frame(now) {
      if (!running) return;
      draw((now - t0) / 1000);
      window.requestAnimationFrame(frame);
    }
    function start() {
      if (running || !visible || document.hidden) return;
      running = true; window.requestAnimationFrame(frame);
    }
    function stop() { running = false; }

    size();
    // keep the canvas matched to the hero (fonts loading or a window resize change its height)
    var onResize = function () { size(); if (!motionOn()) draw(6); };
    if ("ResizeObserver" in window) new ResizeObserver(onResize).observe(hero);
    else window.addEventListener("resize", onResize, { passive: true });

    if (!motionOn()) { draw(6); return; }
    t0 = performance.now();
    // the hero's own entrance moves the text for ~2 s; measure again once it has settled
    window.setTimeout(collectKeepOut, 2600);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start(); else stop();
      }).observe(hero);
    }
    document.addEventListener("visibilitychange", function () { if (document.hidden) stop(); else start(); });
    start();
  })();

  /* ---------- Hero headline ---------- */
  var lines = Array.prototype.slice.call(document.querySelectorAll(".hero-line"));
  if (lines.length > 1 && motionOn()) {
    var li = 0;
    window.setInterval(function () {
      if (!motionOn() || document.hidden) return;
      var current = lines[li];
      li = (li + 1) % lines.length;
      current.classList.remove("is-active");
      current.classList.add("is-leaving");
      window.setTimeout(function () { current.classList.remove("is-leaving"); }, 650);
      lines[li].classList.add("is-active");
    }, 3200);
  }

  /* ---------- Hero "Read more" ---------- */
  document.querySelectorAll("[data-more-btn]").forEach(function (btn) {
    var box = document.getElementById(btn.getAttribute("aria-controls"));
    if (!box) return;
    function set(open) {
      box.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Show less" : "Read more";
    }
    btn.hidden = false;   // the button only appears when JavaScript runs
    box.classList.add("is-collapsible");
    set(false);
    btn.addEventListener("click", function () { set(!box.classList.contains("is-open")); });
  });

  /* ---------- Bolster Intelligence: one step at a time ---------- */
  (function intelOne() {
    var card = document.querySelector("[data-intel-one]");
    if (!card) return;
    var items = Array.prototype.slice.call(card.querySelectorAll(".intel-steps li"));
    var dots = Array.prototype.slice.call(card.querySelectorAll("[data-intel-dot]"));
    var num = card.querySelector("[data-intel-n]");
    var bar = card.querySelector("[data-intel-bar]");
    var STEP_MS = 2400, i = 0, timer = null, paused = false;
    if (!items.length || !motionOn()) return;   // reduced motion: CSS shows the full list
    card.classList.add("is-live");

    function show(n) {
      i = n;
      items.forEach(function (li, k) { li.classList.toggle("is-current", k === i); });
      dots.forEach(function (d, k) {
        d.classList.toggle("is-on", k === i);
        if (k === i) d.setAttribute("aria-current", "true"); else d.removeAttribute("aria-current");
      });
      num.textContent = String(i + 1).padStart(2, "0");
      // restart the progress bar for this step
      bar.style.transition = "none";
      bar.style.width = "0%";
      void bar.offsetWidth;
      bar.style.transition = "width " + STEP_MS + "ms linear";
      bar.style.width = paused ? "0%" : "100%";
    }
    function schedule() {
      window.clearTimeout(timer);
      if (paused || document.hidden) return;
      timer = window.setTimeout(function () { show((i + 1) % items.length); schedule(); }, STEP_MS);
    }
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); schedule(); }); });
    // pause while the visitor is reading the card
    card.addEventListener("mouseenter", function () {
      paused = true; window.clearTimeout(timer);
      var w = window.getComputedStyle(bar).width;   // freeze the bar where it is
      bar.style.transition = "none"; bar.style.width = w;
    });
    card.addEventListener("mouseleave", function () { paused = false; show(i); schedule(); });
    document.addEventListener("visibilitychange", function () { if (!document.hidden) { show(i); schedule(); } });
    show(0);
    schedule();
  })();

  /* ---------- Top Features: pinned tabs + view switch ---------- */
  var bar = document.querySelector("[data-tfe-bar]");
  var chapters = Array.prototype.slice.call(document.querySelectorAll("[data-tfe-chapter]"));
  if (bar && chapters.length) {
    var tabs = Array.prototype.slice.call(bar.querySelectorAll("[data-tfe-tab]"));
    var viewBtns = Array.prototype.slice.call(bar.querySelectorAll("[data-tfe-dest]"));
    var tabList = bar.querySelector(".tfe-tabs");
    var activeId = chapters[0].id;

    var setTab = function (id) {
      if (id === activeId && tabs.some(function (t) { return t.classList.contains("is-active"); })) return;
      activeId = id;
      tabs.forEach(function (t) {
        var on = t.getAttribute("data-tfe-tab") === id;
        t.classList.toggle("is-active", on);
        if (on) {
          t.setAttribute("aria-current", "true");
          // keep the active tab visible when the tab row scrolls sideways (small screens)
          if (tabList.scrollWidth > tabList.clientWidth) {
            tabList.scrollTo({ left: t.offsetLeft - 8, behavior: motionOn() ? "smooth" : "auto" });
          }
        } else {
          t.removeAttribute("aria-current");
        }
      });
    };

    var setView = function (dest) {
      viewBtns.forEach(function (b) {
        var on = b.getAttribute("data-tfe-dest") === dest;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
    };

    /* Phones and tablets: bottom dock (number, title, previous / next) */
    var dock = document.querySelector("[data-tfe-dock]");
    var section = bar.closest("section");
    var dockId = null;
    var titleOf = function (ch) {
      var h = ch.querySelector("h3");
      return h ? h.textContent.trim() : "";
    };
    var updateDock = function (current) {
      if (!dock) return;
      var r = section.getBoundingClientRect();
      var vh = window.innerHeight;
      dock.classList.toggle("is-shown", !vertical.matches && r.top < vh * 0.55 && r.bottom > vh * 0.6);
      if (current.id === dockId) return;
      dockId = current.id;
      var i = chapters.indexOf(current);
      dock.querySelector("[data-dock-n]").textContent = (i < 9 ? "0" : "") + (i + 1);
      var t = dock.querySelector("[data-dock-title]");
      t.textContent = titleOf(current);
      t.setAttribute("href", "#" + current.id);
      t.classList.remove("is-swap");
      if (motionOn()) { void t.offsetWidth; t.classList.add("is-swap"); }
      dock.querySelectorAll("[data-dock-step]").forEach(function (b) {
        var j = i + Number(b.getAttribute("data-dock-step"));
        b.setAttribute("aria-disabled", j < 0 || j >= chapters.length ? "true" : "false");
      });
    };
    if (dock) {
      dock.querySelectorAll("[data-dock-step]").forEach(function (b) {
        b.addEventListener("click", function () {
          var j = chapters.indexOf(document.getElementById(dockId)) + Number(b.getAttribute("data-dock-step"));
          if (j < 0 || j >= chapters.length) return;
          chapters[j].scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "start" });
        });
      });
    }

    var ticking = false;
    var vertical = window.matchMedia("(min-width: 1081px)");   // desktop: the menu is a side column
    var headerBar = document.querySelector(".site-header .header-inner");
    var update = function () {
      ticking = false;
      // where a chapter counts as "current": below the pinned bar (horizontal) or a third down the screen (side menu)
      // side menu (desktop) or dock (phones/tablets, top bar hidden): a third down the screen below the header
      var probe = (vertical.matches || !bar.offsetParent)
        ? (headerBar ? headerBar.getBoundingClientRect().bottom : 0) + window.innerHeight * 0.3
        : (bar.getBoundingClientRect().bottom || 0) + window.innerHeight * 0.2;
      var current = chapters[0];
      chapters.forEach(function (ch) {
        if (ch.getBoundingClientRect().top <= probe) current = ch;
      });
      setTab(current.id);
      updateDock(current);
      var feats = document.getElementById(current.id + "-features");
      setView(feats && feats.getBoundingClientRect().top <= probe ? "features" : "overview");
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();

    viewBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var target = document.getElementById(activeId + "-" + b.getAttribute("data-tfe-dest"));
        if (target) target.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "start" });
      });
    });
  }

  /* ---------- Header menu: highlight the section in view ----------
     The active item is the last menu section whose top has passed a line just
     below the sticky header (at least 40% down the screen, so a section takes
     over once it fills most of the view). Sections between menu items (e.g.
     Confidentiality after Features) keep the previous item lit. Exactly one item
     is active at a time. After an in-page click to a menu section, that item is
     lit at once and held until the scroll settles, so items passed on the way
     do not flash; then it follows the scroll position again. */
  (function () {
    var links = [].slice.call(document.querySelectorAll('.header-nav a[href^="#"], .mobile-menu a[href^="#"]'));
    var ids = [];
    links.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      if (id && ids.indexOf(id) < 0 && document.getElementById(id)) ids.push(id);
    });
    if (!ids.length) return;
    var sections = ids.map(function (id) { return document.getElementById(id); });
    var current = null, held = false, moved = false, holdTimer = 0, maxTimer = 0, ticking = false;
    var heldSection = null;

    function setActive(id) {
      if (id === current) return;
      current = id;
      links.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        if (a.closest(".header-nav")) a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    }
    function update() {
      ticking = false;
      if (held) return;
      var pad = parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0; // sticky header + gap
      var line = Math.max(pad + 2, window.innerHeight * 0.4);
      var id = ids[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= line) id = ids[i];
      }
      setActive(id);
    }
    function schedule() { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } }
    function release() {
      if (!held) return;
      held = false;
      window.clearTimeout(holdTimer); window.clearTimeout(maxTimer);
      update();
    }
    // The page has scrolled as far as it will towards the held section.
    function arrived() {
      if (!heldSection) return true;
      var pad = parseFloat(window.getComputedStyle(root).scrollPaddingTop) || 0;
      var top = heldSection.getBoundingClientRect().top;
      var maxY = document.documentElement.scrollHeight - window.innerHeight;
      return Math.abs(top - pad) < 4 || (top > pad && window.scrollY >= maxY - 2) || (top < pad && window.scrollY <= 0);
    }
    // A pause in scrolling only ends the hold once the page has arrived; else wait again.
    function hold(ms) {
      window.clearTimeout(holdTimer);
      holdTimer = window.setTimeout(function () { if (arrived()) release(); else hold(ms); }, ms);
    }

    window.addEventListener("scroll", function () {
      if (held) { moved = true; hold(400); } // fallback for browsers without scrollend
      schedule();
    }, { passive: true });
    // The click's scroll has finished (ignore a late scrollend from a scroll before the click).
    window.addEventListener("scrollend", function () { if (moved && arrived()) release(); });
    // The user takes over the scroll: follow the position again straight away.
    ["wheel", "touchstart", "keydown"].forEach(function (t) {
      window.addEventListener(t, release, { passive: true });
    });
    window.addEventListener("resize", schedule, { passive: true });
    window.addEventListener("load", schedule);
    window.addEventListener("hashchange", schedule);

    // Any same-page link to a menu section: header menu, footer Quick Links, logos ("#id" or "/#id").
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var href = a.getAttribute("href"), k = href.indexOf("#");
      if (k < 0 || (k > 0 && href.slice(0, k) !== window.location.pathname)) return;
      var id = href.slice(k + 1);
      if (ids.indexOf(id) < 0) return;
      setActive(id);
      held = true;
      moved = false;
      heldSection = sections[ids.indexOf(id)];
      hold(600); // if the page does not need to scroll at all
      window.clearTimeout(maxTimer);
      maxTimer = window.setTimeout(release, 5000); // never hold longer than this (long scrolls can take ~3s)
    });

    update();
  })();

  /* ---------- Footer Quick Links and both logos ("/#section") ----------
     From another page they open the Home page at the section. On the Home page
     itself, scroll in place instead of reloading, so a query string (e.g. UTM
     tags) is kept. scroll-padding-top keeps the heading clear of the header. */
  document.querySelectorAll('.site-footer a[href^="/#"], .site-header a.brand[href^="/#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (window.location.pathname !== "/" || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var id = a.getAttribute("href").slice(2);
      var target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      if (window.location.hash !== "#" + id) window.history.pushState(null, "", "#" + id);
      target.scrollIntoView({ behavior: motionOn() ? "smooth" : "auto", block: "start" });
    });
  });

  /* ---------- Phones and tablets: menu button ---------- */
  (function () {
    var btn = document.querySelector("[data-menu-btn]");
    var panel = document.querySelector("[data-menu]");
    if (!btn || !panel) return;
    function setOpen(open) {
      root.classList.toggle("is-menu-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    btn.addEventListener("click", function () { setOpen(btn.getAttribute("aria-expanded") !== "true"); });
    panel.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && root.classList.contains("is-menu-open")) { setOpen(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (root.classList.contains("is-menu-open") && !e.target.closest("[data-menu], [data-menu-btn]")) setOpen(false);
    });
    window.matchMedia("(min-width: 1081px)").addEventListener("change", function (mq) { if (mq.matches) setOpen(false); });
    // Close the open menu once the page scrolls (e.g. after tapping a link).
    window.addEventListener("scroll", function () {
      if (window.scrollY > 8 && root.classList.contains("is-menu-open")) setOpen(false);
    }, { passive: true });
  })();

  /* ---------- Confidentiality card: View as ---------- */
  document.querySelectorAll("[data-role-card]").forEach(function (card) {
    var btns = Array.prototype.slice.call(card.querySelectorAll("[data-role-btn]"));
    var touched = false;
    function setRole(id) {
      card.setAttribute("data-role", id);
      btns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-role-btn") === id ? "true" : "false"); });
    }
    btns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        touched = true;
        setRole(btn.getAttribute("data-role-btn"));
      });
    });

    /* Animated review: once the section starts playing, show the Staff view (restricted
       rows lock) and switch back. A visitor's own click always wins. */
    var stage = card.closest("[data-sec-play]");
    if (!stage || btns.length < 3) return;
    var first = btns[0].getAttribute("data-role-btn");
    var staff = btns[btns.length - 1].getAttribute("data-role-btn");
    function run() {
      if (!motionOn()) return;
      window.setTimeout(function () { if (!touched) setRole(staff); }, 2300);
      window.setTimeout(function () { if (!touched) setRole(first); }, 3800);
    }
    if (stage.classList.contains("is-playing")) { run(); return; }
    var mo = new MutationObserver(function () {
      if (stage.classList.contains("is-playing")) { mo.disconnect(); run(); }
    });
    mo.observe(stage, { attributes: true, attributeFilter: ["class"] });
  });
})();
