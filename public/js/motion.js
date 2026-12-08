/* Bolster AI: motion layer
   - Scroll reveals ([data-reveal], [data-stagger]) via IntersectionObserver
   - Header state + scroll progress indicator
   - Gentle cursor parallax on the hero visual (fine pointers only)
   - Pauses ambient animations while their section is off screen
   Everything is skipped when the visitor prefers reduced motion. */
(function () {
  "use strict";

  var root = document.documentElement;
  if (window.__motionFallback) window.clearTimeout(window.__motionFallback);

  var reduceQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  var motionOn = root.classList.contains("motion") && !(reduceQuery && reduceQuery.matches);
  var hasIO = "IntersectionObserver" in window;

  /* ---------- Scroll reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal], [data-stagger]"));

  revealEls.forEach(function (el) {
    var delay = el.getAttribute("data-delay");
    if (delay) el.style.setProperty("--delay", parseInt(delay, 10) + "ms");
    if (el.hasAttribute("data-stagger")) {
      Array.prototype.forEach.call(el.children, function (child, i) {
        child.style.setProperty("--i", String(i));
      });
    }
  });

  function revealAll() {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var pending = [];
  var revealObserver = null;

  function reveal(el) {
    el.classList.add("is-visible");
    if (revealObserver) revealObserver.unobserve(el);
    var i = pending.indexOf(el);
    if (i > -1) pending.splice(i, 1);
  }

  if (!motionOn || !hasIO) {
    revealAll();
  } else {
    pending = revealEls.slice();
    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) reveal(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  }

  /* Fast scrolls or anchor jumps can carry elements past the viewport
     between observer checks; reveal anything already above the fold. */
  function sweepSkipped() {
    var limit = window.innerHeight;
    pending.slice().forEach(function (el) {
      if (el.getBoundingClientRect().top < limit) reveal(el);
    });
    if (typeof pendingVisuals !== "undefined") {
      pendingVisuals.slice().forEach(function (v) {
        if (v.getBoundingClientRect().bottom < 0) playVisual(v);
      });
    }
  }

  /* ---------- Product visuals: play when visible, count numbers up ---------- */
  var visuals = Array.prototype.slice.call(document.querySelectorAll("[data-vz]"));
  var pendingVisuals = [];
  var counterTimers = [];

  function finalText(el) {
    return Number(el.getAttribute("data-count-to")).toLocaleString("en-US");
  }

  function startCounters(scope) {
    scope.querySelectorAll("[data-count-to]").forEach(function (el) {
      var to = Number(el.getAttribute("data-count-to"));
      var delay = parseInt(el.getAttribute("data-count-delay") || "0", 10);
      var ms = parseInt(el.getAttribute("data-count-ms") || "900", 10);
      counterTimers.push(window.setTimeout(function () {
        var start = null;
        function tick(ts) {
          if (!root.classList.contains("motion")) { el.textContent = finalText(el); return; }
          if (start === null) start = ts;
          var p = Math.min(1, (ts - start) / ms);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))).toLocaleString("en-US");
          if (p < 1) window.requestAnimationFrame(tick);
        }
        window.requestAnimationFrame(tick);
      }, delay));
    });
  }

  function playVisual(v) {
    var i = pendingVisuals.indexOf(v);
    if (i > -1) pendingVisuals.splice(i, 1);
    if (v.getAttribute("data-vz-started")) return;
    v.setAttribute("data-vz-started", "1");
    v.classList.add("is-playing");
    if (motionOn) startCounters(v);
  }

  function settleVisuals() {
    counterTimers.forEach(function (t) { window.clearTimeout(t); });
    visuals.forEach(function (v) {
      v.classList.add("is-playing");
      v.querySelectorAll("[data-count-to]").forEach(function (el) { el.textContent = finalText(el); });
    });
    pendingVisuals = [];
  }

  if (!motionOn) {
    settleVisuals();
  } else {
    // Counters start from zero; the finished numbers are in the HTML for no-JS / reduced motion.
    visuals.forEach(function (v) {
      v.querySelectorAll("[data-count-to]").forEach(function (el) { el.textContent = "0"; });
    });
    visuals.forEach(function (v) {
      if (v.classList.contains("is-playing")) playVisual(v); // hero: plays on load
      else pendingVisuals.push(v);
    });
    if (hasIO) {
      var visualObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            playVisual(entry.target);
            visualObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.3 });
      pendingVisuals.forEach(function (v) { visualObserver.observe(v); });
    } else {
      pendingVisuals.slice().forEach(playVisual);
    }
  }

  // If the visitor switches on reduced motion mid-visit, settle everything.
  if (reduceQuery && reduceQuery.addEventListener) {
    reduceQuery.addEventListener("change", function (e) {
      if (e.matches) {
        root.classList.remove("motion");
        revealAll();
        settleVisuals();
        resetParallax();
      }
    });
  }

  /* ---------- Header state + scroll progress ---------- */
  var progress = document.querySelector(".scroll-progress");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      root.classList.toggle("is-scrolled", y > 8);
      if (progress) progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0).toFixed(4) + ")";
      sweepSkipped();
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();

  /* ---------- Hero cursor parallax ---------- */
  var hero = document.querySelector(".hero");
  var layer = document.querySelector(".case-parallax");
  var finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  var target = { x: 0, y: 0 };
  var current = { x: 0, y: 0 };
  var raf = null;
  var heroVisible = true;

  function resetParallax() {
    target.x = target.y = current.x = current.y = 0;
    if (layer) layer.style.transform = "";
  }

  function step() {
    current.x += (target.x - current.x) * 0.075;
    current.y += (target.y - current.y) * 0.075;

    if (layer) {
      layer.style.transform =
        "translate3d(" + (current.x * -14).toFixed(2) + "px," + (current.y * -10).toFixed(2) + "px,0) " +
        "rotateX(" + (current.y * 3).toFixed(3) + "deg) rotateY(" + (current.x * -4).toFixed(3) + "deg)";
    }

    var settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
    raf = settled ? null : window.requestAnimationFrame(step);
  }

  function kick() {
    if (!raf) raf = window.requestAnimationFrame(step);
  }

  if (motionOn && finePointer && hero && layer) {
    hero.addEventListener("pointermove", function (e) {
      if (!heroVisible || window.innerWidth < 1081 || !root.classList.contains("motion")) return;
      var r = hero.getBoundingClientRect();
      target.x = Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5));
      target.y = Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5));
      kick();
    });
    hero.addEventListener("pointerleave", function () {
      target.x = 0;
      target.y = 0;
      kick();
    });
    if (hasIO) {
      new IntersectionObserver(function (entries) {
        heroVisible = entries[0].isIntersecting;
      }).observe(hero);
    }
  }
})();
